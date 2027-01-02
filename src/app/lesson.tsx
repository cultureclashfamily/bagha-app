import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { hasAudio, playPhrase } from '../audio';
import { PH } from '../content';
import { IMAGES } from '../images';
import { useApp } from '../state';
import { complete, enOf, pick, sayOf } from '../store';
import { C, F } from '../theme';
import { lessonOpen } from '../updates';
import { Bar, Btn, Card, IconBtn, Screen, T, s } from '../ui';

function HearBtn({ id, label = 'Play', slow, ghost }: { id: string; label?: string; slow?: boolean; ghost?: boolean }) {
  if (!hasAudio(id)) return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}: hear Bagha say it`} onPress={() => playPhrase(id, slow)}
      style={({ pressed }) => [s.row, { flex: 1, justifyContent: 'center', minHeight: 54, borderRadius: 18, backgroundColor: ghost ? '#fff' : C.green, borderWidth: ghost ? 3 : 0, borderColor: C.green, opacity: pressed ? 0.85 : 1 }]}>
      <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}><Image resizeMode="contain" source={IMAGES.face} style={{ width: 29, height: 29 }} /></View>
      <Text style={{ fontFamily: F.black, fontSize: 17, color: ghost ? C.green : '#fff' }}>🔊 {label}</Text>
    </Pressable>
  );
}


function Opt({ o, rom, answer, picked, name, onPick }: { o: string; rom?: boolean; answer: string; picked: string | null; name: string; onPick: (o: string) => void }) {
  const state = !picked ? 'idle' : o === answer ? 'right' : o === picked ? 'wrong' : 'idle';
  return (
    <Pressable accessibilityRole="button" onPress={() => onPick(o)} disabled={!!picked}
      style={{ minHeight: 58, borderRadius: 18, borderWidth: 3, borderColor: state === 'right' ? C.green : state === 'wrong' ? C.red : C.line, backgroundColor: state === 'right' ? C.mint : state === 'wrong' ? C.redSoft : '#fff', justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 10 }}>
      <Text style={{ fontFamily: rom ? F.head : F.black, fontSize: rom ? 21 : 17, color: rom ? C.green : C.ink }}>{rom ? sayOf(o, name) : enOf(o, name)}</Text>
    </Pressable>
  );
}

function Msg({ id, them, who, name }: { id: string; them: boolean; who: string; name: string }) {
  return (
    <View style={{ alignSelf: them ? 'flex-start' : 'flex-end', maxWidth: '88%', flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: them ? '#fff' : C.green, borderRadius: 20, padding: 12 }}>
      {them && <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#7A4FD0', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontFamily: F.head, fontSize: 15 }}>{who.charAt(0)}</Text></View>}
      <View style={{ flexShrink: 1 }}>
        <Text style={{ fontFamily: F.head, fontSize: 21, color: them ? C.green : '#fff' }}>{sayOf(id, name)}</Text>
        <Text style={{ fontFamily: F.body, fontSize: 13, color: them ? C.mute : '#E3F4EC' }}>{enOf(id, name)}</Text>
      </View>
      {them && hasAudio(id) && <Pressable accessibilityLabel="Play" onPress={() => playPhrase(id)} hitSlop={8}><Text style={{ fontSize: 22 }}>🔊</Text></Pressable>}
    </View>
  );
}

const PRAISE = ['Yes! Bagha is proud of you.', 'Brilliant!', 'Bagha is doing a happy dance!', 'Spot on!'];

export default function Lesson() {
  const app = useApp();
  const { me, session, today } = app;
  const [i, setI] = useState(0);
  const [taps, setTaps] = useState(0);
  const [pickd, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const st = session?.steps[i];
  // New phrases play automatically when they appear.
  const autoId = st && (st.k === 'listen' || (st.k === 'chat' && st.who === 'them')) ? st.id : null;
  useEffect(() => { lessonOpen.v = true; return () => { lessonOpen.v = false; }; }, []);
  useEffect(() => { if (autoId) playPhrase(autoId); }, [i, autoId]);
  if (!me || !session || !st) return null;

  const last = i === session.steps.length - 1;
  const next = () => {
    if (!last) { setI(i + 1); setTaps(0); setPick(null); return; }
    const { learner, result } = complete(me, today, session.lesson.t, score, session.qs, session.practice, session.ahead);
    app.setResult({ ...result, score, qs: session.qs, title: session.lesson.t });
    if (!session.practice && !app.all.pwSeen) {
      // Their first lesson (the sign-up taster, or lesson 1 if they closed the app part way and came back):
      // a child hands the phone back first; then "Who else is learning?" and the paywall while Bagha celebrates.
      app.updateMe(learner, { pwSeen: true });
      router.replace(session.handed ? '/handback' : '/whoelse');
      return;
    }
    app.updateMe(learner);
    router.replace('/done');
  };
  const choose = (o: string) => { if (pickd) return; setPick(o); if (o === st.id) setScore(score + 1); };
  const name = me.name;
  const top = (
    <View style={s.row}>
      <IconBtn label="Leave lesson" glyph="✕" onPress={() => router.back()} />
      <View style={{ flex: 1 }}><Bar pct={i / session.steps.length * 100} /></View>
    </View>
  );
  const nextBtn = (on: boolean) => <Btn kind="yellow" title={last ? 'Finish' : 'Next'} disabled={!on} onPress={next} />;
  const right = pickd === st.id;
  const feedback = pickd ? (
    <Card style={{ backgroundColor: right ? C.mint : C.redSoft }}>
      <T kind="bold" style={{ color: right ? C.greenD : '#8A2318' }}>{right ? PRAISE[(i + score) % PRAISE.length] : st.k === 'chat' ? `Not quite. It’s “${sayOf(st.id, name)}”.` : `Not quite. It means “${enOf(st.id, name)}”.`}</T>
    </Card>
  ) : null;
  if (st.k === 'listen') {
    const p = PH[st.id];
    return (
      <Screen footer={nextBtn(true)}>
        {top}
        <T kind="label" style={{ color: C.green }}>LISTEN</T>
        <Card style={s.center}>
          <Image resizeMode="contain" source={IMAGES[pick('talk', i)]} style={{ width: 140, height: 140 }} />
          <T kind="rom">{sayOf(st.id, name)}</T>
          <T kind="bold" style={{ fontSize: 18, textAlign: 'center' }}>{enOf(st.id, name)}</T>
          <T kind="mute" style={{ fontSize: 14 }}>{p.when}</T>
        </Card>
        <View style={s.row}><HearBtn id={st.id} /><HearBtn id={st.id} label="Slowly" slow ghost /></View>
      </Screen>
    );
  }
  if (st.k === 'say') return (
    <Screen footer={nextBtn(taps > 0)}>
      {top}
      <T kind="label" style={{ color: C.green }}>SAY IT</T>
      <T kind="h2">{['Say it 3 times', 'Say it again', 'One last time', 'Great! You said it 3 times'][taps]}</T>
      <Card style={s.center}><T kind="rom">{sayOf(st.id, name)}</T><T kind="mute">{enOf(st.id, name)}</T></Card>
      <View style={s.row}><HearBtn id={st.id} label="Hear Bagha say it" ghost /></View>
      <View style={[s.row, { justifyContent: 'center' }]}>{[0, 1, 2].map(n => <View key={n} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: n < taps ? C.green : C.line }} />)}</View>
      <Btn title={taps >= 3 ? 'Great! Said it 3 times' : 'I said it'} onPress={() => setTaps(Math.min(3, taps + 1))} />
    </Screen>
  );
  if (st.k === 'match') return (
    <Screen footer={nextBtn(!!pickd)}>
      {top}
      <T kind="label" style={{ color: C.green }}>WHAT DOES IT MEAN?</T>
      <T kind="h2">{hasAudio(st.id) ? 'Listen, then pick what it means' : 'What does this mean?'}</T>
      {hasAudio(st.id) ? <View style={s.row}><HearBtn id={st.id} label="Hear Bagha" ghost /></View> : <Card><T kind="rom">{sayOf(st.id, name)}</T></Card>}
      <View style={{ gap: 10 }}>{st.opts.map(o => <Opt key={o} o={o} answer={st.id} picked={pickd} name={name} onPick={choose} />)}</View>
      {feedback}
    </Screen>
  );

  // Conversation step
  const who = session.lesson.who || 'Nani';
  const past = session.steps.slice(0, i).filter(x => x.k === 'chat');
  const log = past.map((x, n) => <Msg key={n} id={x.id} them={x.k === 'chat' && x.who === 'them'} who={who} name={name} />);
  if (st.k === 'chat' && st.who === 'them') return (
    <Screen footer={nextBtn(true)}>
      {top}
      <T kind="label" style={{ color: C.green }}>CONVERSATION WITH {who.toUpperCase()}</T>
      <View style={{ gap: 10 }}>{log}<Msg id={st.id} them who={who} name={name} /></View>
      <T kind="mute" style={{ textAlign: 'center', fontSize: 14 }}>{who} says this. Tap 🔊 to hear it again.</T>
    </Screen>
  );
  return (
    <Screen footer={nextBtn(!!pickd)}>
      {top}
      <T kind="label" style={{ color: C.green }}>CONVERSATION WITH {who.toUpperCase()}</T>
      <View style={{ gap: 10 }}>{log}{right && <Msg id={st.id} them={false} who={who} name={name} />}</View>
      {!right && (
        <>
          <Card style={{ backgroundColor: C.yellowSoft }}><T kind="label" style={{ color: '#6B4200' }}>YOUR TURN · SAY</T><T kind="bold" style={{ fontSize: 19 }}>“{enOf(st.id, name)}”</T></Card>
          <View style={{ gap: 10 }}>{(st.k === 'chat' && st.opts || []).map(o => <Opt key={o} o={o} rom answer={st.id} picked={pickd} name={name} onPick={choose} />)}</View>
        </>
      )}
      {pickd && !right ? feedback : null}
    </Screen>
  );
}
