// Subscriptions through RevenueCat (App Store now, Google Play later).
// The public SDK keys come from Expo environment variables, so they aren't written in the code.
// On the web preview, or an older app build without the payments module, everything here quietly does nothing.
import { useSyncExternalStore } from 'react';
import { NativeModules, Platform } from 'react-native';

export const ENTITLEMENT = 'bagha_pro';
/** The first week (one lesson a day) is free on every path. */
export const FREE_LESSONS = 7;
export type PlanId = 'year' | 'month';

const KEY = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_RC_APPLE_KEY : Platform.OS === 'android' ? process.env.EXPO_PUBLIC_RC_GOOGLE_KEY : undefined;

type RC = typeof import('react-native-purchases').default;
let rc: RC | null = null;
let ready = false;
let pro = false;
const listeners = new Set<() => void>();

function lib(): RC | null {
  if (rc) return rc;
  if (Platform.OS === 'web' || !KEY || !NativeModules.RNPurchases) return null;
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- loaded only when the native module exists
  try { rc = require('react-native-purchases').default as RC; } catch { rc = null; }
  return rc;
}

function setPro(v: boolean) {
  if (v === pro) return;
  pro = v;
  listeners.forEach(f => f());
}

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

export type StorePrices = { year?: string; month?: string; trial?: boolean };

/** Prices as the store shows them in the person's own currency. */
export async function loadPrices(): Promise<StorePrices> {
  const P = lib();
  if (!P) return {};
  try {
    const o = (await P.getOfferings()).current;
    return { year: o?.annual?.product.priceString, month: o?.monthly?.product.priceString, trial: !!o?.annual?.product.introPrice };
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
