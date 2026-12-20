import { router } from 'expo-router';
import { View } from 'react-native';
import { OBSTEPS } from './onboarding';
import { C } from './theme';
import { IconBtn, s } from './ui';

// Back button and progress bar for the onboarding questions.
export function ObTop({ step }: { step: number }) {
  return (
    <View style={s.row}>
      <IconBtn label="Back" glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/meet'))} />
      <View style={{ flex: 1, flexDirection: 'row', gap: 5 }}>
        {Array.from({ length: OBSTEPS }, (_, i) => <View key={i} style={{ flex: 1, height: 8, borderRadius: 8, backgroundColor: i < step ? C.green : C.line }} />)}
      </View>
      <View style={{ width: 44 }} />
    </View>
  );
}
