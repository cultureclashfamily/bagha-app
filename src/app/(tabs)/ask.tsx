// Ask Bagha: "What does X mean?" or "How do I say X?", typed or spoken with the keyboard's microphone.
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { ask, AskAnswer, AskError, FREE_ASKS_PER_DAY, reportAnswer } from '../../ask';
import { hasAudio, playPhrase } from '../../audio';
import { BaghaVideo } from '../../BaghaVideo';
import { useApp } from '../../state';
import type { Pool } from '../../store';
import { C, F } from '../../theme';
import { Btn, Bubble, Card, Pill, Screen, T, s } from '../../ui';

const EXAMPLES = ['What does kita khobor mean?', 'How do I say water?', 'How do I say I love you, mum and dad?'];
const ERRORS: Record<AskError, string> = {
  not_set_up: 'Ask Bagha isn’t switched on yet.',
  offline: 'Bagha can’t hear you. Check your internet and try again.',
  busy: 'Bagha is busy. Try again in a moment.',
};
const BADGE: Record<string, { t: string; bg: string; color: string } | undefined> = {
  checked: { t: '✓ Checked by the family', bg: C.mint, color: C.greenD },
  draft: { t: 'New word · not checked yet', bg: C.yellowSoft, color: '#5A3A10' },
  guess: { t: 'Bagha’s best guess · not checked yet', bg: C.yellowSoft, color: '#5A3A10' },
};

export default function Ask() {
  const { me, all, today, updateMe } = useApp();
  const [q, setQ] = useState('');
  const [asked, setAsked] = useState('');
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<AskAnswer | null>(null);
  const [reported, setReported] = useState(false);
  const [err, setErr] = useState<AskError | null>(null);
  if (!me) return null;
  const named = (t: string) => (me.name ? t.replace(/\s*…/g, ' ' + me.name) : t);
  // Free daily allowance, shared by everyone on this phone.
  const used = all.asks && all.asks.day === today ? all.asks.n : 0;
  const left = Math.max(0, FREE_ASKS_PER_DAY - used);

  async function go(text: string) {
    const question = text.trim();
    if (!question || busy || !left) return;
    setAsked(question); setBusy(true); setErr(null); setRes(null); setReported(false);
    const r = await ask(question, me!.track);
    setBusy(false);
    if ('error' in r) setErr(r.error); else { setRes(r); setQ(''); updateMe(me!, { asks: { day: today, n: used + 1 } }); }
  }

  const known = res && res.status !== 'unknown' && res.rom;
  const pool: Pool = busy ? 'talk' : !res ? 'happy' : !known ? 'sad' : res.status === 'guess' ? 'waiting' : 'talk';
  const bubble = busy ? 'Hmm, let me think…'
    : !left && !res ? `That’s your ${FREE_ASKS_PER_DAY} questions for today! Ask me more tomorrow.`
    : err ? ERRORS[err]
    : !res ? 'Ask me what a word means, or how to say something!'
    : !known ? (res.intent === 'other' ? 'I only know about Sylheti words!' : 'I don’t know that one yet! Try asking another way.')
    : res.intent === 'mean' ? `“${named(res.rom)}” means “${named(res.en)}”`
    : `Say “${named(res.rom)}”`;
  const badge = res && known ? BADGE[res.status] : undefined;

  return (
    <Screen>
      <T kind="h1" style={{ fontSize: 30 }}>Ask Bagha</T>
      {asked ? <T kind="mute" style={{ textAlign: 'center' }}>You asked: “{asked}”</T> : null}
      <BaghaVideo mood={pool} size={160} label="Bagha" />
      <Bubble text={bubble} />
      {res && known && res.intent !== 'mean' ? <T kind="mute" style={{ textAlign: 'center', marginTop: -4 }}>for “{named(res.en)}”</T> : null}
      {badge ? <View style={{ flexDirection: 'row', justifyContent: 'center' }}><Pill title={badge.t} bg={badge.bg} color={badge.color} /></View> : null}
      {res && res.note ? <T kind="mute" style={{ textAlign: 'center', fontSize: 14 }}>{res.note}</T> : null}
      {res && known && res.id && hasAudio(res.id) ? (
        <View style={{ gap: 10 }}>
          <Btn title="🔊 Hear it" onPress={() => playPhrase(res.id!)} />
          <Btn kind="ghost" title="🐢 Hear it slowly" onPress={() => playPhrase(res.id!, true)} />
        </View>
      ) : res && known ? <T kind="mute" style={{ textAlign: 'center', fontSize: 13 }}>No recording of this one yet</T> : null}
      {res && known ? (
        reported ? <T kind="mute" style={{ textAlign: 'center', fontSize: 13 }}>Thanks! The family will check this answer.</T>
        : <Pressable accessibilityRole="button" onPress={() => Alert.alert('Report this answer', 'What’s wrong with it?', [
            { text: 'It’s wrong', onPress: () => reportAnswer(asked, res, 'wrong').then(() => setReported(true)) },
            { text: 'It’s not OK for children', onPress: () => reportAnswer(asked, res, 'not_ok').then(() => setReported(true)) },
            { text: 'Cancel', style: 'cancel' },
          ])} style={{ alignSelf: 'center', padding: 8 }}>
            <T kind="mute" style={{ fontSize: 13, textDecorationLine: 'underline' }}>⚑ Report this answer</T>
          </Pressable>
      ) : null}

      <Card style={[s.row, { paddingVertical: 6, paddingRight: 6, borderRadius: 999, borderWidth: 3, borderColor: C.line }]}>
        <TextInput
          value={q} onChangeText={setQ} onSubmitEditing={() => go(q)} returnKeyType="send" maxLength={200}
          placeholder="What does kita khobor mean?" placeholderTextColor={C.mute} accessibilityLabel="Your question"
          style={{ flex: 1, fontFamily: F.bold, fontSize: 17, color: C.ink, paddingVertical: 8, paddingLeft: 6 }}
        />
        <Btn small title="Ask" disabled={!q.trim() || busy || !left} onPress={() => go(q)} />
      </Card>
      <T kind="bold" style={{ textAlign: 'center', fontSize: 13, color: left ? C.mute : C.orange }}>{left ? `${left} of ${FREE_ASKS_PER_DAY} free questions left today` : 'No questions left today. More tomorrow!'}</T>
      <T kind="mute" style={{ textAlign: 'center', fontSize: 13 }}>🎤 To ask out loud, tap the microphone on your keyboard</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        {EXAMPLES.map(x => (
          <Pressable key={x} accessibilityRole="button" onPress={() => go(x)} style={{ backgroundColor: '#E8EEE9', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 }}>
            <Text style={{ fontFamily: F.black, fontSize: 14, color: C.ink }}>{x}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
