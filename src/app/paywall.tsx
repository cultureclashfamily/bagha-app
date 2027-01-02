import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, Image, Linking, Modal, Platform, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LESSONS } from '../content';
import { Hero } from '../Hero';
import { IMAGES } from '../images';
import { PCOL } from '../onboarding';
import { buy, isPro, loadPrices, paymentsOn, PlanId, restore, StorePrices, tryReviewCode } from '../purchases';
import { useApp } from '../state';
import type { Gender } from '../store';
import { C, F, LEARNER_COLORS } from '../theme';
import { Btn, IconBtn, T, s } from '../ui';

const sum = () => ({ a: 3 + Math.floor(Math.random() * 6), b: 4 + Math.floor(Math.random() * 5) });

// The paywall at the end of onboarding, while Bagha is celebrating lesson 1.
// Payments go through RevenueCat; prices show in the person's own currency once the store answers.
export default function Paywall() {
  const { me, result, all } = useApp();
  const { gate: gateParam, from } = useLocalSearchParams<{ gate?: string; from?: string }>();
  const [plan, setPlan] = useState<PlanId>('year');
  const [gate, setGate] = useState<null | { a: number; b: number; entry: boolean }>(gateParam === 'entry' ? { ...sum(), entry: true } : null);
  const [ans, setAns] = useState('');
  const [prices, setPrices] = useState<StorePrices>({});
  const [busy, setBusy] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [code, setCode] = useState('');
  useEffect(() => { loadPrices().then(setPrices); }, []);
  // After the free lesson there's no way round the paywall: no swipe back, and Android's back button does nothing.
  const locked = paymentsOn() && !isPro();
  useEffect(() => {
    if (!locked) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, [locked]);
  const short = useWindowDimensions().height < 760; // small phones: skip the lesson strip so Bagha's face shows
  if (!me) return null;
  const ls = LESSONS[me.track], yr = plan === 'year';
  const home = () => router.replace('/(tabs)');
  // Family named on "Who else is learning?": set them up once the trial has started.
  const fam = all.pending || [];
  const after = () => (fam.length ? router.replace('/setup') : home());
  // Coming back after the free lesson (from a lesson tap): name the family already on this phone, if any.
  const week = from === 'week';
  const others = all.profiles.filter(p => p.id !== me.id).map(p => p.name);
  const names = week && others.length ? [me.name, ...others] : [me.name, ...fam.map(f => f.n)];
  const pron = me.gender === 'man' || me.gender === 'boy' ? 'his' : me.gender === 'woman' || me.gender === 'girl' ? 'her' : 'their';
  const namesTxt = names.length > 1 ? names.slice(0, -1).join(', ') + ' & ' + names[names.length - 1] : names[0];
  const each = (price: string) => {
    const m = price.match(/[\d.,]+/); if (!m || names.length < 2) return undefined;
    const v = parseFloat(m[0].replace(',', '.')); if (!isFinite(v)) return undefined;
    return 'About ' + price.replace(m[0], (Math.round((v / names.length) * 100) / 100).toFixed(2)) + ' each';
  };

  const gateOk = () => {
    if (!gate) return;
    if (Number(ans) !== gate.a * gate.b) { Alert.alert('Not quite', 'Ask a grown-up to help.'); return; }
    const entry = gate.entry; setGate(null); setAns('');
    if (!entry) purchase();
  };
  const purchase = async () => {
    if (!paymentsOn()) { if (Platform.OS === 'web') { after(); return; } Alert.alert('Coming soon', 'Subscriptions aren’t switched on in this version yet. Everything is free while we test.', [{ text: 'OK', onPress: after }]); return; }
    setBusy(true);
    const r = await buy(plan);
    setBusy(false);
    if (r === 'bought') Alert.alert('Welcome to the family plan!', 'Bagha is over the moon. Every lesson is now open for your whole family.', [{ text: 'Let’s go', onPress: after }]);
    else if (typeof r === 'object') Alert.alert('Payment didn’t go through', r.error);
  };
  const doRestore = async () => {
    setBusy(true);
    const r = await restore();
    setBusy(false);
    if (r === 'found') Alert.alert('Plan restored', 'Your family plan is back on.', [{ text: 'OK', onPress: after }]);
    else if (r === 'none') Alert.alert('Nothing to restore', 'We couldn’t find a Bagha plan on this Apple or Google account.');
    else if (r === 'off') Alert.alert('Coming soon', 'Subscriptions aren’t switched on in this version yet.');
    else Alert.alert('Couldn’t restore', r.error);
  };
  const useCode = () => {
    if (!tryReviewCode(code)) { Alert.alert('Code not recognised', 'Please check the code and try again.'); return; }
    setCodeOpen(false); setCode('');
    Alert.alert('Code accepted', 'Every lesson is now open on this phone.', [{ text: 'Let’s go', onPress: after }]);
  };
  const yearPrice = prices.year || '£39.99', monthPrice = prices.month || '£7.99';
  // Saving shown as a badge and a per-month line; the billed yearly price stays the biggest (Apple rule). UK prices until the store answers.
  const yearPerMonth = prices.year ? prices.yearPerMonth : '£3.33', save = prices.year ? prices.save : 58;
  const planCard = (id: PlanId, title: string, price: string, sub: string, badge?: string, per?: string, eachTxt?: string) => {
    const on = plan === id;
    return (
      <Pressable key={id} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => setPlan(id)}
        style={{ flex: 1, backgroundColor: on ? C.mint : '#fff', borderWidth: 3, borderColor: on ? C.green : C.line, borderRadius: 20, padding: 12, gap: 1 }}>
        {badge && <View style={{ position: 'absolute', top: -11, right: 8, backgroundColor: C.orange, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
          <Text style={{ color: '#fff', fontFamily: F.black, fontSize: 11, letterSpacing: 0.5 }}>{badge}</Text></View>}
        <Text style={{ fontFamily: F.head, fontSize: 24, color: C.ink }}>{price}{per ? <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.mute }}>{per}</Text> : null}</Text>
        <Text style={{ fontFamily: F.black, fontSize: 16, color: C.ink }}>{title}</Text>
        <Text style={{ fontFamily: F.body, fontSize: 12.5, color: C.mute, lineHeight: 16 }}>{sub}</Text>
        {eachTxt ? <Text style={{ fontFamily: F.black, fontSize: 12.5, color: C.green, marginTop: 2 }}>{eachTxt}</Text> : null}
      </Pressable>
    );
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ gestureEnabled: !locked }} />
      <Hero clip="adventure" focus={0.55} label="Bagha waving, then the view opens up over the jungle valley" style={{ marginBottom: short ? -10 : -24, maxHeight: 500 }} />
      <SafeAreaView edges={['top']} style={{ position: 'absolute', top: 0, right: 14 }}>
        {/* No close button: after lesson 1 the free trial (or a plan) is needed to carry on. */}
        {((!paymentsOn() && Platform.OS !== 'web') || isPro()) && <View style={{ backgroundColor: 'rgba(255,255,255,.85)', borderRadius: 22, marginTop: 6 }}><IconBtn label="Close" glyph="✕" onPress={home} /></View>}
      </SafeAreaView>
      <View style={{ paddingHorizontal: 18, gap: short ? 5 : 7 }}>
        <View style={s.center}>
          {from === 'family' && <T kind="label" style={{ color: C.green, textAlign: 'center' }}>LEARN TOGETHER AS A FAMILY</T>}
          <T kind="h1" style={{ fontSize: short ? 23 : 26, lineHeight: short ? 27 : 30, textAlign: 'center' }}>{week ? (names.length > 1
            ? <>Are <Text style={{ color: C.green }}>{namesTxt}</Text> ready to carry on their Sylheti adventure?</>
            : <>Is <Text style={{ color: C.green }}>{me.name}</Text> ready to carry on {pron} Sylheti adventure?</>) : names.length > 1 ? <>Are <Text style={{ color: C.green }}>{namesTxt}</Text> ready to join Bagha on their Sylheti adventure?</> : 'Join Bagha on a Sylheti adventure!'}</T>
          {week && <Text style={{ fontFamily: F.bold, fontSize: 14, lineHeight: 19, color: C.mute, textAlign: 'center', marginTop: 2 }}>Your free lesson is done. Start your 7 days free to keep going.</Text>}
        </View>
        {!short && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
          {ls.slice(0, 6).map((l, i) => (
            <View key={i} style={{ width: 80, alignItems: 'center', gap: 4 }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff',
                backgroundColor: i === 0 ? C.green : i === 1 ? C.yellow : '#E9EEEA', opacity: i > 1 ? 0.8 : 1 }}>
                {i === 0 ? <Text style={{ color: '#fff', fontFamily: F.black, fontSize: 18 }}>✓</Text>
                  : i === 1 ? <Image resizeMode="contain" source={IMAGES.face} style={{ width: 30, height: 30 }} /> : <Text style={{ fontSize: 15 }}>🔒</Text>}
              </View>
              {!short && <Text numberOfLines={2} style={{ fontFamily: F.bold, fontSize: 11.5, lineHeight: 14, textAlign: 'center', color: i === 1 ? C.ink : C.mute }}>{l.t}</Text>}
            </View>
          ))}
        </ScrollView>}
        <View style={[s.row, { justifyContent: 'center', gap: 10 }]}>
          <View style={{ flexDirection: 'row' }}>
            {(['self', 'woman', 'man', 'girl', 'boy', 'woman'] as const).map((g, i) => {
              const who = names.length > 1 ? names[i] : undefined;
              return (
              <View key={i} style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 3, borderColor: '#fff', marginLeft: i ? -8 : 0, overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
                backgroundColor: who ? LEARNER_COLORS[i % LEARNER_COLORS.length] : g === 'self' ? PCOL[me.gender || 'boy'] : PCOL[g as Gender] }}>
                {who ? <Text style={{ fontFamily: F.black, fontSize: 13, color: '#fff' }}>{who[0]?.toUpperCase()}</Text>
                  : g === 'self' ? <Image resizeMode="contain" source={IMAGES.face} style={{ width: 26, height: 26 }} /> : <Text style={{ fontFamily: F.black, color: C.mute }}>+</Text>}
              </View>
            ); })}
          </View>
          {week && names.length > 1
            ? <Text style={{ fontFamily: F.body, fontSize: 13.5, color: C.ink, flexShrink: 1 }}><Text style={{ fontFamily: F.black }}>{names.length - 1} family member{names.length > 2 ? 's' : ''} included</Text>{'\n'}all on one plan.</Text>
            : week
            ? <Pressable accessibilityRole="link" onPress={() => router.push({ pathname: '/whoelse' })} hitSlop={6} style={{ flexShrink: 1 }}>
                <Text style={{ fontFamily: F.black, fontSize: 13.5, color: C.green }}>+ Add family, it’s free</Text>
                <Text style={{ fontFamily: F.body, fontSize: 13.5, color: C.ink }}>Up to 6 of you on one plan.</Text>
              </Pressable>
            : fam.length
            ? <Text style={{ fontFamily: F.body, fontSize: 13.5, color: C.ink, flexShrink: 1 }}><Text style={{ fontFamily: F.black }}>{fam.length} family member{fam.length > 1 ? 's' : ''} added</Text>{'\n'}{5 - fam.length > 0 ? `room for ${5 - fam.length} more on one plan.` : 'all on one plan.'}</Text>
            : <Text style={{ fontFamily: F.body, fontSize: 13.5, color: C.ink, flexShrink: 1 }}><Text style={{ fontFamily: F.black }}>Add up to 5 family</Text>{'\n'}<Text style={{ fontFamily: F.black }}>members</Text>, all on one plan.</Text>}
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
          {yearPerMonth
            ? planCard('year', 'Yearly', yearPerMonth, `${yearPrice} billed yearly\n7 days free`, save && save > 0 ? `SAVE ${save}%` : 'BEST VALUE', ' /month', each(yearPerMonth))
            : planCard('year', 'Yearly', yearPrice, '7 days free, then billed yearly', 'BEST VALUE')}
          {planCard('month', 'Monthly', monthPrice, 'No free trial', undefined, ' /month', each(monthPrice))}
        </View>
      </View>
      <View style={[s.footer, { gap: 8 }]}>
        {busy ? <View style={{ minHeight: 60, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator size="large" color={C.green} /></View>
          : <Btn kind="yellow" title={yr ? 'Start 7-day free trial' : `Subscribe for ${monthPrice} a month`} style={{ minHeight: 60 }} onPress={() => setGate({ ...sum(), entry: false })} />}
        <T kind="mute" style={{ fontSize: 12, textAlign: 'center', lineHeight: 16 }}>
          {yr ? `Free for 7 days, then ${yearPrice} a year.` : `${monthPrice} a month.`} Renews automatically until you cancel. Cancel any time in your phone’s subscription settings.
        </T>
        <View style={[s.row, { justifyContent: 'center', gap: 18 }]}>
          {([['Restore purchases', doRestore], ['Terms', () => Linking.openURL('https://www.apple.com/legal/internet-services/itunes/dev/stdeula/')], ['Privacy', () => Linking.openURL('https://meetbagha.com/privacy/')], ['Have a code?', () => setCodeOpen(true)]] as const).map(([t, go]) => (
            <Pressable key={t} accessibilityRole="link" disabled={busy} onPress={go}><Text style={{ fontFamily: F.bold, fontSize: 13, color: C.mute, textDecorationLine: 'underline' }}>{t}</Text></Pressable>
          ))}
        </View>
      </View>
      <Modal visible={!!gate} transparent animationType="fade" onRequestClose={() => { if (gate?.entry) router.back(); else setGate(null); }}>
        <View style={{ flex: 1, backgroundColor: 'rgba(20,40,30,.55)', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 12, width: '100%', maxWidth: 360 }}>
            <T kind="label" style={{ color: C.green }}>GROWN-UPS ONLY</T>
            <T kind="h2" style={{ fontSize: 26 }}>What is {gate?.a} × {gate?.b}?</T>
            <T kind="mute" style={{ fontSize: 14 }}>{gate?.entry ? 'A quick check that you’re a grown-up before we talk about plans.' : 'So children can’t start a subscription by themselves.'}</T>
            <TextInput value={ans} onChangeText={setAns} keyboardType="number-pad" autoFocus accessibilityLabel="Answer" onSubmitEditing={gateOk}
              style={{ fontFamily: F.head, fontSize: 24, textAlign: 'center', padding: 12, borderRadius: 16, borderWidth: 3, borderColor: C.line, color: C.ink }} />
            <Btn kind="yellow" title="Continue" onPress={gateOk} />
            <Btn kind="ghost" title="Cancel" onPress={() => { setAns(''); if (gate?.entry) { setGate(null); router.back(); } else setGate(null); }} />
          </View>
        </View>
      </Modal>
      <Modal visible={codeOpen} transparent animationType="fade" onRequestClose={() => setCodeOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(20,40,30,.55)', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 12, width: '100%', maxWidth: 360 }}>
            <T kind="h2" style={{ fontSize: 24 }}>Enter your code</T>
            <TextInput value={code} onChangeText={setCode} autoCapitalize="characters" autoCorrect={false} autoFocus accessibilityLabel="Code" onSubmitEditing={useCode}
              style={{ fontFamily: F.head, fontSize: 22, textAlign: 'center', padding: 12, borderRadius: 16, borderWidth: 3, borderColor: C.line, color: C.ink }} />
            <Btn kind="yellow" title="Use code" onPress={useCode} />
            <Btn kind="ghost" title="Cancel" onPress={() => { setCode(''); setCodeOpen(false); }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
