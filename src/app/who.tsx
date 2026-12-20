import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { ObTop } from '../components';
import { IMAGES } from '../images';
import { PCOL, WHO, trackOf } from '../onboarding';
import { useApp } from '../state';
import { C, F } from '../theme';
import { Screen, T } from '../ui';

export default function Who() {
  const { ob, setOb, all } = useApp();
  return (
    <Screen scroll={false}>
      <ObTop step={1} />
      <T kind="h1" style={{ fontSize: 32 }}>{all.profiles.length ? 'Who else is learning?' : 'Who’s learning with Bagha?'}</T>
      <T kind="mute">Everyone gets their own Bagha to look after.</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {WHO.map(o => {
          const on = ob.gender === o.v;
          return (
            <Pressable key={o.v} accessibilityRole="button" accessibilityState={{ selected: on }}
              onPress={() => {
                const track = trackOf(o.v);
                const fresh = ob.track !== track ? { age: '', why: [], level: '', remind: '' } : {};
                setOb({ ...ob, ...fresh, track, gender: o.v });
                setTimeout(() => router.push('/name'), 150);
              }}
              style={({ pressed }) => ({ width: '47.5%', aspectRatio: 0.95, borderRadius: 24, borderWidth: 3, borderColor: on || pressed ? C.green : '#fff',
                backgroundColor: PCOL[o.v], alignItems: 'center', justifyContent: 'center', gap: 8 })}>
              <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                <Image source={IMAGES[o.img]} style={{ width: 84, height: 84 }} resizeMode="contain" />
              </View>
              <Text style={{ fontFamily: F.head, fontSize: 24, color: C.ink }}>{o.t}</Text>
            </Pressable>
          );
        })}
      </View>
      <T kind="mute" style={{ fontSize: 13, textAlign: 'center' }}>For a child? Pick boy or girl and set it up together.</T>
    </Screen>
  );
}
