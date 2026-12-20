// Join a family that already has Bagha on another phone, with the 6-letter code from that phone.
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { joinFamily } from '../family';
import { useApp } from '../state';
import { C, F } from '../theme';
import { Btn, IconBtn, Pet, Screen, T, s } from '../ui';

export default function Join() {
  const { joined } = useApp();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
  async function go() {
    if (clean.length !== 6 || busy) return;
    setBusy(true); setErr('');
    const r = await joinFamily(clean);
    setBusy(false);
    if (!r) { setErr('That code didn’t work. Codes last 15 minutes, so ask for a new one.'); return; }
    joined(r.fam, r.profiles);
    router.replace(r.profiles.length > 1 ? '/learners' : '/(tabs)');
  }
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen footer={<Btn kind="yellow" title={busy ? 'Joining…' : 'Join'} disabled={clean.length !== 6 || busy} onPress={go} />}>
        <View style={s.row}><IconBtn label="Back" glyph="‹" onPress={() => router.back()} /><T kind="h1" style={{ fontSize: 28 }}>Join my family’s Bagha</T></View>
        <View style={s.center}><Pet img="talk" size={140} label="Bagha" /></View>
        <T kind="mute">On a phone that already has Bagha, go to <T kind="bold">Who’s learning → Family phones → Add another phone</T>. Type the code it shows.</T>
        <TextInput value={code} onChangeText={t => setCode(t.toUpperCase())} maxLength={7} autoCapitalize="characters" autoCorrect={false} autoFocus
          placeholder="ABC123" placeholderTextColor={C.line} returnKeyType="go" onSubmitEditing={go} accessibilityLabel="Family code"
          style={{ fontFamily: F.head, fontSize: 40, letterSpacing: 8, textAlign: 'center', padding: 14, borderRadius: 18, borderWidth: 3, borderColor: C.line, backgroundColor: '#fff', color: C.green }} />
        {err ? <T kind="bold" style={{ color: C.orange, textAlign: 'center' }}>{err}</T> : null}
      </Screen>
    </KeyboardAvoidingView>
  );
}
