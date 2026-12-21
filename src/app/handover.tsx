import { router } from 'expo-router';
import { Hero } from '../Hero';
import { startTaster } from '../lesson';
import { HeroPage } from '../obui';
import { useApp } from '../state';

// Children only: hand the phone to the child for the taster lesson.
export default function Handover() {
  const app = useApp();
  const me = app.me; if (!me) return null;
  const him = me.gender === 'girl' ? 'her' : 'him';
  return (
    <HeroPage bg="#E3F4EA" title="Give the phone to" em={me.name} after="!" text={`Bagha wants to meet ${him}. Stay close and help with the questions if needed.`}
      hero={<Hero clip="happy" label="Bagha sitting and waiting" fade="#E3F4EA" />}
      buttons={[
        { title: `${me.name}’s here!`, onPress: () => router.push('/kidhello') },
        { title: `${me.name}’s not with me, I’ll try it`, ghost: true, onPress: () => startTaster(app, false) },
      ]} />
  );
}
