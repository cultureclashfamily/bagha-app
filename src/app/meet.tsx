import { router } from 'expo-router';
import { View } from 'react-native';
import { useApp } from '../state';
import { Btn, Pet, Screen, T, s } from '../ui';

export default function Meet() {
  const { setOb } = useApp();
  return (
    <Screen footer={<><Btn kind="yellow" title="Let’s make Bagha happy" onPress={() => { setOb({ track: null, age: '', name: '' }); router.push('/who'); }} />
      <T kind="mute" style={{ textAlign: 'center', fontSize: 13 }}>Learn Sylheti in 3 minutes a day</T></>}>
      <View style={[s.center, { flex: 1, justifyContent: 'center' }]}>
        <Pet img="cute" size={260} label="Bagha the tiger cub smiling with big eyes" />
        <T kind="h1" style={{ fontSize: 44, lineHeight: 52, textAlign: 'center' }}>Meet Bagha</T>
        <T kind="bold" style={{ fontSize: 19, lineHeight: 26, textAlign: 'center' }}>Bagha loves helping others learn new languages, but he gets sad when you don’t.</T>
      </View>
    </Screen>
  );
}
