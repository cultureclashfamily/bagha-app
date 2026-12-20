import { router } from 'expo-router';
import { Hero } from '../Hero';
import { HeroPage, Say } from '../obui';

// First screen on a new phone.
export default function Meet() {
  return (
    <HeroPage bg="#E4F4DF" title="Meet" em="Bagha" text="A little tiger cub who loves Sylheti. Learn with him every day and he’s over the moon!"
      hero={<Hero clip="celebrate" label="Bagha the tiger cub jumping for joy" fade="#E4F4DF"><Say text="Kita khobor!" /></Hero>}
      buttons={[{ title: 'Let’s go', onPress: () => router.push('/care') }, { title: 'Join my family’s Bagha', ghost: true, onPress: () => router.push('/join') }]} />
  );
}
