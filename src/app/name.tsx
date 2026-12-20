import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { ObTop } from '../components';
import { useApp } from '../state';
import { C, F } from '../theme';
import { Btn, Bubble, Pet, Screen, T, s } from '../ui';

export default function Name() {
  const { ob, setOb } = useApp();
  const kids = ob.track === 'kids';
  const name = ob.name.trim();
  const go = () => { if (name) router.push('/age'); };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen footer={<Btn kind="yellow" title="Continue" disabled={!name} onPress={go} />}>
        <ObTop step={2} />
        <T kind="h1" style={{ fontSize: 32 }}>{kids ? 'What’s your child’s name?' : 'What should Bagha call you?'}</T>
        <View style={s.center}>
          <Bubble text={name ? `Hi ${name}!` : 'Hi there!'} />
          <Pet img="talk" size={160} label="Bagha saying hello" />
        </View>
        <T kind="label">{kids ? 'CHILD’S NAME' : 'YOUR NAME'}</T>
        <TextInput value={ob.name} onChangeText={t => setOb({ ...ob, name: t })} maxLength={18} autoCapitalize="words" autoCorrect={false} autoFocus
          placeholder={kids ? (ob.gender === 'girl' ? 'e.g. Amira' : 'e.g. Yusuf') : 'e.g. Sam'} returnKeyType="done" onSubmitEditing={go}
          accessibilityLabel={kids ? 'Child’s name' : 'Your name'}
          style={{ fontFamily: F.head, fontSize: 28, textAlign: 'center', padding: 14, borderRadius: 18, borderWidth: 3, borderColor: C.line, backgroundColor: '#fff', color: C.ink }} />
      </Screen>
    </KeyboardAvoidingView>
  );
}
