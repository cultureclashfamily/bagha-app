import { router } from 'expo-router';
import { View } from 'react-native';
import { ObTop } from '../components';
import { LEVELS } from '../onboarding';
import { Opt } from '../obui';
import { useApp } from '../state';
import { Screen, T } from '../ui';

export default function Level() {
  const { ob, setOb } = useApp();
  const kids = ob.track === 'kids';
  return (
    <Screen scroll={false}>
      <ObTop step={5} />
      <T kind="h1" style={{ fontSize: 30, lineHeight: 34 }}>{kids ? `How much Sylheti does ${ob.name.trim()} know?` : 'How much Sylheti do you know?'}</T>
      <T kind="mute">No wrong answers. Bagha starts from wherever you are.</T>
      <View style={{ gap: 10 }}>
        {LEVELS[kids ? 'kids' : 'adults'].map(([v, t]) => (
          <Opt key={v} title={t} on={ob.level === v} onPress={() => { setOb({ ...ob, level: v }); setTimeout(() => router.push('/goal'), 200); }} />
        ))}
      </View>
    </Screen>
  );
}
