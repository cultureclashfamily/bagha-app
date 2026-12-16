import { Redirect } from 'expo-router';
import { useApp } from '../state';

// New phones start with Meet Bagha; otherwise straight to Bagha's home.
export default function Index() {
  const { me } = useApp();
  return <Redirect href={me ? '/(tabs)' : '/meet'} />;
}
