import { Stack } from 'expo-router';
import { useFonts, Baloo2_700Bold, Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2';
import { Nunito_600SemiBold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '../state';
import { C } from '../theme';
import { initPurchases } from '../purchases';

function Gate() {
  const { ready } = useApp();
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }} />;
}

initPurchases();

// Browser demo only: opening the link with #start-again wipes the demo's saved progress so the flow starts from page 1.
if (typeof window !== 'undefined' && window.location?.hash === '#start-again') {
  try { window.localStorage.clear(); } catch {}
  window.history.replaceState(null, '', window.location.pathname);
}

// Browser demo only: a link with ?nudge or #nudge previews the "start your free trial" pop-up on the home screen.
if (typeof window !== 'undefined' && /nudge/.test((window.location?.search || '') + (window.location?.hash || ''))) {
  (globalThis as { baghaNudgePreview?: boolean }).baghaNudgePreview = true;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Baloo2_700Bold, Baloo2_800ExtraBold, Nunito_600SemiBold, Nunito_800ExtraBold, Nunito_900Black });
  if (!fontsLoaded) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <Gate />
      </AppProvider>
    </SafeAreaProvider>
  );
}
