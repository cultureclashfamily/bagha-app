import { router } from 'expo-router';
import { useWindowDimensions, View } from 'react-native';
import { ObTop } from '../components';
import { WHY } from '../onboarding';
import { Opt } from '../obui';
import { useApp } from '../state';
import { Btn, Bubble, Pet, Screen, T, s } from '../ui';

export default function Why() {
  const { ob, setOb } = useApp();
  const kids = ob.track === 'kids';
  const n = ob.why.length;
  const short = useWindowDimensions().height < 760; // small phones: tighter so nothing scrolls
  return (
    <Screen scroll={false} footer={<Btn kind="yellow" title="Continue" disabled={!n} onPress={() => router.push('/level')} />}>
      <ObTop step={4} />
      <T kind="h1" style={{ fontSize: 28, lineHeight: 32 }}>{kids ? `Why is ${ob.name.trim()} learning Sylheti?` : 'Why are you learning Sylheti?'}</T>
      <T kind="mute" style={{ marginTop: -6 }}>Pick as many as you like.</T>
      <View style={{ gap: short ? 5 : 7 }}>
        {WHY[kids ? 'kids' : 'adults'].map(([v, t]) => {
          const on = ob.why.includes(v);
          return <Opt key={v} small tiny={short} tick title={t} on={on} onPress={() => setOb({ ...ob, why: on ? ob.why.filter(x => x !== v) : [...ob.why, v] })} />;
        })}
      </View>
      {n > 0 && (
        <View style={[s.row, { gap: 4 }]}>
          <Pet img="cheer" size={short ? 40 : 56} label="Bagha excited" />
          <View style={{ transform: [{ scale: short ? 0.62 : 0.75 }], transformOrigin: 'left center' }}><Bubble text={n > 1 ? 'Wow, that’s a lot of reasons!' : 'That’s a lovely reason!'} /></View>
        </View>
      )}
    </Screen>
  );
}
