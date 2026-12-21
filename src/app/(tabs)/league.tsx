// Family league: everyone in the family, ranked by points this week. Resets every Monday.
import { router } from 'expo-router';
import { Image, View } from 'react-native';
import { weekStart, weekXp } from '../../family';
import { IMAGES } from '../../images';
import { useApp } from '../../state';
import { cur, mood, moodColor } from '../../store';
import { C } from '../../theme';
import { Bar, Btn, Card, Pet, Screen, T, s } from '../../ui';

export default function League() {
  const { all, me, today } = useApp();
  if (!me) return null;
  const daysLeft = weekStart(today) + 6 - today;
  const rows = all.profiles.map(p => ({ p, xp: weekXp(p, today), c: cur(p, today) })).sort((a, b) => b.xp - a.xp || b.c.streak - a.c.streak);
  return (
    <Screen>
      <View style={s.between}>
        <T kind="h1" style={{ fontSize: 30 }}>Family league</T>
        <T kind="mute" style={{ fontSize: 13 }}>{daysLeft === 0 ? 'Ends tonight' : `Ends in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`}</T>
      </View>
      <T kind="mute" style={{ fontSize: 14 }}>10 points a lesson, plus 5 for every right answer. New league every Monday.</T>
      {rows.map(({ p, xp, c }, i) => {
        const m = mood(c, p), mine = p.id === me.id;
        return (
          <View key={p.id} style={[s.row, { gap: 10, backgroundColor: mine ? C.mint : '#fff', borderRadius: 20, padding: 12, borderWidth: 3, borderColor: mine ? C.green : '#fff' }]}>
            <T kind="h3" style={{ width: 22, textAlign: 'center' }}>{i + 1}</T>
            <Image resizeMode="contain" source={IMAGES[m.img === 'talk' ? 'talk' : m.img]} style={{ width: 48, height: 48 }} accessibilityLabel={`${p.name}’s Bagha: ${m.t}`} />
            <View style={{ flex: 1, gap: 3 }}>
              <T kind="bold" style={{ fontSize: 17 }}>{p.name}{mine ? ' (you)' : ''}</T>
              <T kind="mute" style={{ fontSize: 12 }}>{c.streak ? `${c.streak}-day streak` : c.missed >= 2 ? `Missed ${c.missed} days · Bagha’s sad` : 'No streak yet'} · {c.happy}% happy</T>
              <Bar pct={c.happy} color={moodColor(c.happy)} h={6} />
            </View>
            <T kind="h3" style={{ color: C.green }}>{xp} XP</T>
          </View>
        );
      })}
      {all.profiles.length < 2 ? (
        <Card style={{ gap: 10, alignItems: 'center' }}>
          <Pet img="waiting" size={90} label="Bagha waiting" />
          <T kind="bold" style={{ textAlign: 'center' }}>A league of one is a bit lonely! Bring the family in.</T>
          <Btn kind="yellow" title="Add family" style={{ alignSelf: 'stretch' }} onPress={() => router.push('/family')} />
        </Card>
      ) : (
        <Btn kind="ghost" title="Add a family member’s phone" onPress={() => router.push('/family')} />
      )}
    </Screen>
  );
}
