import { router } from 'expo-router';
import { Hero } from '../Hero';
import { HeroPage } from '../obui';
import { emptyOb, useApp } from '../state';

export default function Care() {
  const { setOb } = useApp();
  return (
    <HeroPage bg="#DCE6F2" title="But forget him…" em="and he cries" text="Bagha’s your pet now. Just 3 minutes a day keeps him smiling."
      hero={<Hero clip="crying" label="Bagha crying" fade="#DCE6F2" />}
      buttons={[{ title: 'I’ll look after him', onPress: () => { setOb(emptyOb()); router.push('/who'); } }]} />
  );
}
