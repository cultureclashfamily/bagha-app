import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { ObTop } from '../components';
import { useApp } from '../state';
import { C, F } from '../theme';
import { Screen, T } from '../ui';

const AGES = { kids: ['3–4', '5–6', '7–8', '9–10', '11–12', '13+'], adults: ['16–24', '25–34', '35–44', '45–54', '55–64', '65+'] };

export default function Age() {
  const { ob, setOb } = useApp();
  const kids = ob.track !== 'adults';
  return (
    <Screen>
      <ObTop step={2} />
      <T kind="h1" style={{ fontSize: 32 }}>{kids ? 'How old is your child?' : 'How old are you?'}</T>
      <T kind="mute">{kids ? 'Bagha picks words and games to suit their age.' : 'So Bagha can pitch the lessons right.'}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {AGES[kids ? 'kids' : 'adults'].map(a => {
          const on = ob.age === a;
          return (
            <Pressable key={a} accessibilityRole="button" accessibilityState={{ selected: on }}
              onPress={() => { setOb({ ...ob, age: a }); setTimeout(() => router.push('/name'), 200); }}
              style={{ width: '48%', minHeight: 64, borderRadius: 18, borderWidth: 3, borderColor: on ? C.green : C.line, backgroundColor: on ? C.mint : '#fff', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: F.head, fontSize: 24, color: on ? C.greenD : C.ink }}>{a}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
