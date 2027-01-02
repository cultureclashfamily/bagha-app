// Subscriptions through RevenueCat (App Store now, Google Play later).
// The public SDK keys come from Expo environment variables, so they aren't written in the code.
// On the web preview, or an older app build without the payments module, everything here quietly does nothing.
import { useSyncExternalStore } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules, Platform } from 'react-native';

export const ENTITLEMENT = 'bagha_pro';
/** Only the first (taster) lesson is free: after it, the 7-day free trial or a plan is needed to keep going. */
export const FREE_LESSONS = 1;
export type PlanId = 'year' | 'month';

const KEY = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_RC_APPLE_KEY : Platform.OS === 'android' ? process.env.EXPO_PUBLIC_RC_GOOGLE_KEY : undefined;

type RC = typeof import('react-native-purchases').default;
let rc: RC | null = null;
let ready = false;
let pro = false;
/** True once the store has told us whether this phone has a plan (so we never nudge someone who's on a trial). */
let known = false;
const listeners = new Set<() => void>();

function lib(): RC | null {
  if (rc) return rc;
  if (Platform.OS === 'web' || !KEY || !NativeModules.RNPurchases) return null;
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- loaded only when the native module exists
  try { rc = require('react-native-purchases').default as RC; } catch { rc = null; }
  return rc;
}

// A private code for app store reviewers, who can't pay. It opens every lesson on that one phone.
// Only a hash is kept here, so the code itself isn't in the app.
const REVIEW_HASH = 0x5add50cb;
const REVIEW_KEY = 'bagha.review';
let reviewer = false;
const fnv = (t: string) => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(t)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h; };

function setPro(v: boolean) {
  v = v || reviewer;
  const first = !known; known = true;
  if (v === pro && !first) return;
  pro = v;
  listeners.forEach(f => f());
}

/** Checks a reviewer code. If it's right, every lesson opens on this phone. */
export function tryReviewCode(code: string): boolean {
  if (fnv(code.trim().toUpperCase()) !== REVIEW_HASH) return false;
  reviewer = true;
  AsyncStorage.setItem(REVIEW_KEY, '1').catch(() => {});
  setPro(true);
  return true;
}
AsyncStorage.getItem(REVIEW_KEY).then(v => { if (v === '1') { reviewer = true; setPro(true); } }).catch(() => {});

/**
 * One plan for the whole family: every phone in a family signs in to RevenueCat with the family's id,
 * so a plan bought on any of them (iPhone or Android) unlocks all of them. A purchase made before the
 * family existed moves across to the family when this runs.
 */
let linked: string | null = null;
export function linkFamily(fam?: string | null) {
  const P = lib();
  if (!P || !ready || !fam || fam === linked) return;
  linked = fam;
  P.logIn(fam)
    .then(({ customerInfo }) => setPro(!!customerInfo.entitlements.active[ENTITLEMENT]))
    .catch(() => { linked = null; });
}

/** Whether this phone has an active plan right now. */
export const isPro = () => pro;

/** True once payments can work in this build (store keys set, native module present). */
export const paymentsOn = () => !!lib();

export function initPurchases() {
  const P = lib();
  if (!P || ready) return;
  ready = true;
  try {
    P.configure({ apiKey: KEY! });
    P.addCustomerInfoUpdateListener(info => setPro(!!info.entitlements.active[ENTITLEMENT]));
    P.getCustomerInfo().then(info => setPro(!!info.entitlements.active[ENTITLEMENT])).catch(() => {});
  } catch { ready = false; }
}

/** Whether this phone has an active Bagha plan. */
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export function usePro() {
  return useSyncExternalStore(subscribe, () => pro, () => false);
}
/** Whether the plan status has been checked yet. */
export function useProKnown() {
  return useSyncExternalStore(subscribe, () => known, () => false);
}

export type StorePrices = { year?: string; month?: string; trial?: boolean; yearPerMonth?: string; save?: number };

/** Prices as the store shows them in the person's own currency. */
export async function loadPrices(): Promise<StorePrices> {
  const P = lib();
  if (!P) return {};
  try {
    const o = (await P.getOfferings()).current;
    const y = o?.annual?.product, m = o?.monthly?.product;
    let yearPerMonth: string | undefined, save: number | undefined;
    try {
      if (y?.price && y.currencyCode) yearPerMonth = new Intl.NumberFormat(undefined, { style: 'currency', currency: y.currencyCode }).format(Math.floor((y.price / 12) * 100) / 100);
      if (y?.price && m?.price) save = Math.round((1 - y.price / (m.price * 12)) * 100);
    } catch {}
    return { year: y?.priceString, month: m?.priceString, trial: !!y?.introPrice, yearPerMonth, save };
  } catch { return {}; }
}

export type BuyResult = 'bought' | 'cancelled' | 'off' | { error: string };

export async function buy(plan: PlanId): Promise<BuyResult> {
  const P = lib();
  if (!P) return 'off';
  try {
    const o = (await P.getOfferings()).current;
    const pkg = plan === 'year' ? o?.annual : o?.monthly;
    if (!pkg) return { error: 'This plan isn’t available right now. Please try again later.' };
    const { customerInfo } = await P.purchasePackage(pkg);
    const ok = !!customerInfo.entitlements.active[ENTITLEMENT];
    setPro(ok);
    return ok ? 'bought' : { error: 'The payment went through but the plan didn’t switch on. Tap Restore purchases.' };
  } catch (e: unknown) {
    const err = e as { userCancelled?: boolean; message?: string };
    if (err?.userCancelled) return 'cancelled';
    return { error: err?.message || 'Something went wrong. Please try again.' };
  }
}

export async function restore(): Promise<'found' | 'none' | 'off' | { error: string }> {
  const P = lib();
  if (!P) return 'off';
  try {
    const info = await P.restorePurchases();
    const ok = !!info.entitlements.active[ENTITLEMENT];
    setPro(ok);
    return ok ? 'found' : 'none';
  } catch (e: unknown) {
    return { error: (e as { message?: string })?.message || 'Couldn’t check purchases. Please try again.' };
  }
}
