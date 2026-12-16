import { router } from 'expo-router';
import { View } from 'react-native';
import { C } from './theme';
import { IconBtn, s } from './ui';

// Back button and three-step progress bar for onboarding.
export function ObTop({ step }: { step: 1 | 2 | 3 }) {
  return (
    <View style={s.row}>
      <IconBtn label="Back" glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/meet'))} />
      <View style={{ flex: 1, flexDirection: 'row', gap: 6 }}>
        {[1, 2, 3].map(i => <View key={i} style={{ flex: 1, height: 8, borderRadius: 8, backgroundColor: i <= step ? C.green : C.line }} />)}
      </View>
      <View style={{ width: 44 }} />
    </View>
  );
}
