import { Tabs } from 'expo-router/tabs';
import { ColorValue, Text } from 'react-native';
import { C, F } from '../../theme';

function TabIcon({ glyph, color }: { glyph: string; color: ColorValue }) { return <Text style={{ fontSize: 20, color }}>{glyph}</Text>; }
const icon = (glyph: string) => function Icon({ color }: { color: ColorValue }) { return <TabIcon glyph={glyph} color={color} />; };

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: C.green, tabBarInactiveTintColor: C.mute,
      tabBarLabelStyle: { fontFamily: F.bold, fontSize: 12 }, tabBarStyle: { backgroundColor: '#fff', borderTopColor: C.line },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Bagha', tabBarIcon: icon('🐯') }} />
      <Tabs.Screen name="path" options={{ title: 'Path', tabBarIcon: icon('🗺️') }} />
      <Tabs.Screen name="league" options={{ title: 'League', tabBarIcon: icon('🏆') }} />
      <Tabs.Screen name="ask" options={{ title: 'Ask', tabBarIcon: icon('💬') }} />
      {/* Tester tools: hidden from the tab bar. Press and hold "Hi …" on the home screen to open them. */}
      <Tabs.Screen name="demo" options={{ href: null, title: 'Demo' }} />
    </Tabs>
  );
}
