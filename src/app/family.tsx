// Family phones: show a short code so another phone can join this family's Bagha and league.
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { joinCode } from '../family';
import { useApp } from '../state';
import { C, F } from '../theme';
import { Btn, Card, IconBtn, Pet, Screen, T, s } from '../ui';

export default function Family() {
  const { all, syncNow } = useApp();
  const [code, setCode] = useState<string | null>(null);
  const [until, setUntil] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [now, setNow] = useState(0);
  useEffect(() => { const tick = () => setNow(Date.now()); tick(); const t = setInterval(tick, 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, Math.ceil((until - now) / 1000));

  async function getCode() {
    setBusy(true); setErr('');
    const fam = all.fam || (await syncNow()); // first time: create the family online
    const r = fam ? await joinCode(fam) : null;
    setBusy(false);
    if (!r) { setErr('Couldn’t reach Bagha. Check your internet and try again.'); return; }
    setCode(r.code); setUntil(Date.now() + r.minutes * 60000);
  }

  return (
    <Screen>
      <View style={s.row}><IconBtn label="Back" glyph="‹" onPress={() => router.back()} /><T kind="h1" style={{ fontSize: 30 }}>Family phones</T></View>
      <T kind="mute">Put Bagha on everyone’s phone. You’ll share one family league, and nobody loses their streak if they change phone.</T>
      <View style={s.center}><Pet img="cheer" size={130} label="Bagha jumping for joy" /></View>
      {code && left > 0 ? (
        <Card style={{ gap: 10, alignItems: 'center' }}>
          <T kind="label">YOUR FAMILY CODE</T>
          <Text accessibilityLabel={`Family code ${code.split('').join(' ')}`} style={{ fontFamily: F.head, fontSize: 46, letterSpacing: 8, color: C.green }}>{code}</Text>
          <T kind="mute" style={{ fontSize: 13 }}>Works for {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} more</T>
          <T kind="bold" style={{ textAlign: 'center', fontSize: 15, lineHeight: 21 }}>On the other phone: open Bagha, tap “Join my family’s Bagha” and type this code.</T>
        </Card>
      ) : (
        <Btn kind="yellow" title={busy ? 'Getting a code…' : 'Add another phone'} disabled={busy} onPress={getCode} />
      )}
      {err ? <T kind="bold" style={{ color: C.orange, textAlign: 'center' }}>{err}</T> : null}
      <Card style={{ gap: 6 }}>
        <T kind="label">IN THIS FAMILY</T>
        {all.profiles.map(p => <T key={p.id} kind="bold">{p.name} <T kind="mute" style={{ fontSize: 13 }}>· {p.track === 'kids' ? 'child' : 'grown-up'}</T></T>)}
        <T kind="mute" style={{ fontSize: 12 }}>{all.fam ? 'Saved online. Everyone’s progress stays in step.' : 'Saved on this phone only for now.'}</T>
      </Card>
      <Btn kind="ghost" title="Join a different family instead" onPress={() => router.push('/join')} />
    </Screen>
  );
}
