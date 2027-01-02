import { Hero } from '../Hero';
import { startTaster } from '../lesson';
import { HeroPage, Say } from '../obui';
import { useApp } from '../state';

export default function KidHello() {
  const app = useApp();
  const me = app.me; if (!me) return null;
  return (
    <HeroPage bg="#E3F4EA" title="Hi" em={me.name} after=", I’m Bagha!" text="Let’s learn some Sylheti together."
      hero={<Hero clip="waterfall" label="Bagha waving hello" fade="#E3F4EA"><Say text={`Kita khobor, ${me.name}!`} /></Hero>}
      buttons={[{ title: 'Let’s go!', onPress: () => startTaster(app, true) }]} />
  );
}
