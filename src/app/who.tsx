import { router } from 'expo-router';
import { Image, Pressable, View } from 'react-native';
import { ObTop } from '../components';
import { IMAGES, ImgName } from '../images';
import { useApp } from '../state';
import { Track } from '../store';
import { C } from '../theme';
import { Screen, T, s } from '../ui';

const OPTIONS: { track: Track; title: string; sub: string; img: ImgName }[] = [
  { track: 'kids', title: 'A child', sub: 'Fun first words for home, Nani and Dada', img: 'cheer' },
  { track: 'adults', title: 'A grown-up', sub: 'Everyday Sylheti for family, in-laws and phone calls', img: 'p_smile2' },
];

export default function Who() {
  const { ob, setOb, all } = useApp();
  return (
    <Screen>
      <ObTop step={1} />
      <T kind="h1" style={{ fontSize: 32 }}>{all.profiles.length ? 'Who else is learning?' : 'Who’s learning with Bagha?'}</T>
      <T kind="mute">Everyone gets their own Bagha to look after.</T>
      {OPTIONS.map(o => (
        <Pressable key={o.track} accessibilityRole="button" onPress={() => { setOb({ ...ob, track: o.track, age: '' }); router.push('/age'); }}
          style={({ pressed }) => [s.row, { backgroundColor: '#fff', borderRadius: 24, borderWidth: 3, borderColor: pressed ? C.green : C.line, padding: 14, gap: 14 }]}>
          <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' }}>
            <Image source={IMAGES[o.img]} style={{ width: 84, height: 84 }} resizeMode="contain" />
          </View>
          <View style={{ flex: 1, gap: 4 }}><T kind="h3" style={{ fontSize: 24 }}>{o.title}</T><T kind="mute" style={{ fontSize: 14 }}>{o.sub}</T></View>
        </Pressable>
      ))}
    </Screen>
  );
}
