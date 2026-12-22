import { router } from 'expo-router';
import { Hero } from '../Hero';
import { HeroPage } from '../obui';
import { useApp } from '../state';

// After the child's taster lesson: back to a grown-up before any prices.
export default function Handback() {
  const { me } = useApp(); if (!me) return null;
  return (
    <HeroPage bg="#E3F4EA" title="Amazing," em={me.name} after="!" text="You just spoke Sylheti with Bagha. Now give the phone back to a grown-up."
      hero={<Hero clip="amazing" label="Bagha cheering with his arms up" fade="#E3F4EA" />}
      buttons={[{ title: 'I’m the grown-up', onPress: () => router.push({ pathname: '/paywall', params: { gate: 'entry' } }) }]} />
  );
}
