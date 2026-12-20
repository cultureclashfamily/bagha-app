// Onboarding questions and answers, the same as the approved prototype.
import type { Gender, Track } from './store';
import type { ImgName } from './images';

export const OBSTEPS = 7; // who, name, age, why, level, goal, plan

export const WHO: { v: Gender; t: string; img: ImgName }[] = [
  { v: 'man', t: 'A man', img: 'p_smile2' },
  { v: 'woman', t: 'A woman', img: 'p_smile1' },
  { v: 'boy', t: 'A boy', img: 'cheer' },
  { v: 'girl', t: 'A girl', img: 'cute' },
];
export const trackOf = (g: Gender): Track => (g === 'boy' || g === 'girl' ? 'kids' : 'adults');

// Pastel backgrounds for people.
export const PCOL: Record<Gender, string> = { man: '#DCEEFF', woman: '#FFE1EA', boy: '#FFEFB8', girl: '#E8DEFF' };

export const AGES: Record<Track, string[]> = {
  kids: ['3–4', '5–6', '7–8', '9–10', '11–12', '13+'],
  adults: ['16–24', '25–34', '35–44', '45–54', '55–64', '65+'],
};

// [id, answer, what they'll be able to do in 4 weeks]
export const WHY: Record<Track, [string, string, string][]> = {
  adults: [
    ['inlaws', 'To talk to my in-laws', 'chat with your in-laws without the awkward silences'],
    ['kids', 'So my children grow up speaking it', 'teach your children their first Sylheti words'],
    ['elders', 'To speak with Nani, Dada and the elders', 'call Nani and Dada and actually follow the chat'],
    ['roots', 'To reconnect with my roots', 'feel at home in your family’s language'],
    ['partner', 'My partner’s family speak it', 'surprise your partner’s family'],
    ['curious', 'I’m just curious', 'hold a real everyday conversation'],
  ],
  kids: [
    ['elders', 'To talk to Nani and Dada', 'say hello to Nani and Dada in Sylheti'],
    ['family', 'To chat with the family', 'join in at the dinner table'],
    ['roots', 'To keep our language alive', 'grow up proud of the family’s language'],
    ['fun', 'Because it’s fun!', 'play word games with Bagha every day'],
  ],
};

export const LEVELS: Record<Track, [string, string][]> = {
  adults: [['none', 'None yet'], ['few', 'A few words'], ['understand', 'I understand, but can’t really speak'], ['some', 'I can speak a little']],
  kids: [['none', 'None yet'], ['few', 'A few words'], ['understand', 'Understands, but doesn’t speak'], ['some', 'Speaks a little']],
};

export const GOALS: [string, string, string][] = [
  ['3', '3 minutes a day', 'One lesson'],
  ['5', '5 minutes a day', 'Lesson and bonus round'],
  ['10', '10 minutes a day', 'Lesson, bonus round and Ask Bagha'],
];

export const REMIND: Record<Track, string[]> = {
  adults: ['Morning · 8am', 'Lunchtime · 1pm', 'Evening · 7pm', 'Bedtime · 9pm'],
  kids: ['Before school · 8am', 'After school · 4pm', 'Teatime · 6pm', 'Bedtime · 7pm'],
};

// "After school · 4pm" → 16
export function remindHour(r: string | undefined, track: Track): number {
  const m = /(\d{1,2})\s*(am|pm)/i.exec(r || '');
  if (!m) return track === 'kids' ? 16 : 19;
  const h = Number(m[1]) % 12;
  return m[2].toLowerCase() === 'pm' ? h + 12 : h;
}
