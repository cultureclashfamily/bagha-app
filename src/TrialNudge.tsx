import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Hero } from './Hero';
import { paymentsOn, usePro, useProKnown } from './purchases';
import { registerPush } from './push';
import { useApp } from './state';
import { C, F } from './theme';
import { Btn } from './ui';

// On the browser test link there are no payments, so it only shows when the link ends in ?nudge (to preview it).
// (The flag is set in _layout at start, before the app's navigation changes the address.)
const preview = () => Platform.OS === 'web' && !!(globalThis as { baghaNudgePreview?: boolean }).baghaNudgePreview;

// Shown on the home screen, at most once a day, to people who have tried Bagha but haven't started
// the free trial or a plan. Never shown to anyone on a trial or a paid plan, or before the store
// has told us which they are. Also lets the server know this phone can get a notification later.
export function TrialNudge() {
  const app = useApp();
  const { me, all, today } = app;
  const pro = usePro(), known = useProKnown();
  const { width } = useWindowDimensions();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!me || !known) return;
    registerPush(pro, today, all.pushDay, d => app.updateMe(me, { pushDay: d }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [known, pro, today]);

  useEffect(() => {
    if (!me || (!preview() && (!known || pro || !paymentsOn()))) return;
    if (!me.done.length || (all.nudgeDay === today && !preview())) return;
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [known, pro, today, me?.id]);

  if (!me) return null;
  const close = (go: boolean) => {
    setOpen(false);
    app.updateMe(me, { nudgeDay: today });
    if (go) router.push({ pathname: '/paywall', params: { from: 'nudge' } });
  };
  const w = Math.min(width - 36, 380);
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => close(false)}>
      <View style={{ flex: 1, backgroundColor: 'rgba(12,30,22,0.55)', alignItems: 'center', justifyContent: 'center', padding: 18 }}>
        <View accessibilityViewIsModal style={{ width: w, backgroundColor: C.bg, borderRadius: 28, overflow: 'hidden' }}>
          <Hero clip="rainbow" label="Bagha smiling as a rainbow comes out" height={w * 0.72} focus={0.3} />
          <View style={{ paddingHorizontal: 20, paddingBottom: 18, marginTop: -8, gap: 6 }}>
            <Text style={{ fontFamily: F.head, fontSize: 27, lineHeight: 32, color: C.ink, textAlign: 'center' }}>
              Bagha misses you, <Text style={{ color: C.green }}>{me.name}</Text>!
            </Text>
            <Text style={{ fontFamily: F.bold, fontSize: 16, lineHeight: 22, color: C.mute, textAlign: 'center' }}>
              Start your 7 days free and keep learning Sylheti together.
            </Text>
            <Btn kind="yellow" title="Start my 7 days free" onPress={() => close(true)} style={{ marginTop: 10, minHeight: 58 }} />
            <Pressable accessibilityRole="button" onPress={() => close(false)} hitSlop={8} style={{ alignSelf: 'center', paddingVertical: 10 }}>
              <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.mute }}>Not now</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
