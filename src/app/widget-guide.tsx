import { router } from 'expo-router';
import { Image, ImageBackground, Platform, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../state';
import { cur } from '../store';
import { Btn } from '../ui';
import { C, F } from '../theme';

// How to add Bagha's widget. iPhones don't let apps add widgets themselves, so this shows the steps.
const STEPS = [
  ['Press and hold', 'Go to your Home Screen and press and hold on an empty space until the apps wiggle.'],
  ['Tap Edit, then Add Widget', 'It’s in the top corner of the screen.'],
  ['Search “Bagha”', 'Pick small or wide, then tap Add Widget. Done!'],
] as const;

export default function WidgetGuide() {
  const ins = useSafeAreaInsets();
  const { me, today } = useApp();
  const streak = me ? cur(me, today).streak : 0;
  const ios18 = Platform.OS === 'ios' && Number(String(Platform.Version).split('.')[0]) >= 18;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingTop: ins.top + 16, paddingBottom: ins.bottom + 24, gap: 18 }}>
      <Text accessibilityRole="button" onPress={() => router.back()} style={{ fontFamily: F.bold, fontSize: 16, color: C.green, paddingVertical: 4 }}>‹ Back</Text>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Text style={{ fontFamily: F.head, fontSize: 28, lineHeight: 32, color: C.ink, textAlign: 'center' }}>Bagha on your Home Screen</Text>
        <Text style={{ fontFamily: F.body, fontSize: 15, lineHeight: 21, color: C.mute, textAlign: 'center' }}>He changes through the day. Happy when you learn, sad when you forget.</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, justifyContent: 'center' }} accessibilityLabel="Examples: Bagha happy, then sad">
        {[['happy', 'Ready to learn?', '3 minutes, any time'], ['sad', 'Don’t let me cry!', 'Tap for today’s lesson']].map(([img, h, sub]) => (
          <ImageBackground key={img} source={img === 'happy' ? require('../../assets/img/widget/happy.jpg') : require('../../assets/img/widget/sad.jpg')}
            style={{ width: 150, height: 150, borderRadius: 24, overflow: 'hidden', justifyContent: 'flex-end' }} imageStyle={{ borderRadius: 24 }}>
            <View style={{ position: 'absolute', top: 8, left: 8, flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(20,16,12,0.55)', borderRadius: 99, paddingHorizontal: 8, paddingVertical: 2 }}>
              <Text style={{ fontSize: 11 }}>🔥</Text><Text style={{ fontFamily: F.head, fontSize: 14, color: '#fff' }}>{streak}</Text>
            </View>
            <View style={{ padding: 10, paddingTop: 26, backgroundColor: 'rgba(18,14,10,0.6)' }}>
              <Text style={{ fontFamily: F.head, fontSize: 17, lineHeight: 19, color: '#fff' }}>{h}</Text>
              <Text style={{ fontFamily: F.bold, fontSize: 11.5, color: '#FFD9A8' }}>{sub}</Text>
            </View>
          </ImageBackground>
        ))}
      </View>

      {ios18 && (
        <View style={{ backgroundColor: C.yellowSoft, borderRadius: 18, padding: 14, gap: 4 }}>
          <Text style={{ fontFamily: F.black, fontSize: 15, color: '#3B2314' }}>Quickest way</Text>
          <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 20, color: '#3B2314' }}>Press and hold the Bagha app icon, then tap one of the widget shapes at the top of the menu.</Text>
        </View>
      )}

      <View style={{ backgroundColor: '#fff', borderRadius: 22, padding: 16, gap: 14 }}>
        {ios18 && <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>Or step by step</Text>}
        {STEPS.map(([t, d], i) => (
          <View key={t} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontFamily: F.black, color: '#fff', fontSize: 15 }}>{i + 1}</Text></View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontFamily: F.black, fontSize: 16, color: C.ink }}>{t}</Text>
              <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 20, color: C.mute }}>{d}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, padding: 12 }}>
        <Image source={require('../../assets/img/widget/cheer.jpg')} style={{ width: 44, height: 44, borderRadius: 12 }} />
        <Text style={{ flex: 1, fontFamily: F.body, fontSize: 13.5, lineHeight: 19, color: C.mute }}>Want him on your Lock Screen too? Press and hold the Lock Screen, tap Customise, then tap the space under the time.</Text>
      </View>

      <Btn title="Got it" onPress={() => router.back()} />
    </ScrollView>
  );
}
