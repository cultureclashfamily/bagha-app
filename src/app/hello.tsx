import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, View } from 'react-native';
import { IMAGES } from '../images';
import { scheduleDailyReminder } from '../reminders';
import { useApp } from '../state';
import { C } from '../theme';
import { Btn, Card, Screen, T, s } from '../ui';
import { BaghaVideo } from '../BaghaVideo';

export default function Hello() {
  const { me } = useApp();
  const kids = me?.track !== 'adults';
  // Ask for notifications and set the daily reminder: 4pm for children, 7pm for grown-ups.
  const meName = me?.name;
  useEffect(() => { if (meName) scheduleDailyReminder(meName, kids ? 16 : 19); }, [meName, kids]);
  if (!me) return null;
  return (
    <Screen footer={<><Btn kind="yellow" title="Start first lesson" onPress={() => router.replace('/intro')} />
      <Btn kind="ghost" title="Look around first" onPress={() => router.replace('/(tabs)')} /></>}>
      <View style={[s.center, { paddingTop: 10 }]}>
        <BaghaVideo mood="cheer" size={240} label="Bagha jumping for joy" />
        <T kind="h1" style={{ textAlign: 'center', fontSize: 36, lineHeight: 42 }}>Bagha can’t wait to learn with {me.name}!</T>
        <T kind="bold" style={{ textAlign: 'center', fontSize: 17, lineHeight: 24 }}>One 3-minute lesson a day keeps him happy. Bagha will send a reminder when it’s lesson time.</T>
      </View>
      <Card style={[s.row, { gap: 12 }]}>
        <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}>
          <Image source={IMAGES.face} style={{ width: 40, height: 40 }} />
        </View>
        <View style={{ flex: 1 }}><T kind="bold">Daily reminder</T><T kind="mute" style={{ fontSize: 14 }}>{kids ? 'After school, 4pm' : 'Evening, 7pm'} · change any time</T></View>
      </Card>
    </Screen>
  );
}
