// Phrases and lessons. Spellings marked checked were corrected by the family in Studio.
export type Phrase = {track: "kids" | "adults"; en: string; when: string; rom: string; checked?: boolean};
export const PH: Record<string, Phrase> = {
  "k1": {
    "track": "kids",
    "en": "Hi! What’s new?",
    "when": "Greeting anyone",
    "rom": "Kita khobor?"
  },
  "k2": {
    "track": "kids",
    "en": "All good!",
    "when": "Replying to a greeting",
    "rom": "Khoob bála",
    "checked": true
  },
  "k3": {
    "track": "kids",
    "en": "How are you?",
    "when": "Asking an elder",
    "rom": "Bála asoin ni?"
  },
  "k4": {
    "track": "kids",
    "en": "I'm fine",
    "when": "Answering how you are",
    "rom": "Ami bála asi"
  },
  "k5": {
    "track": "kids",
    "en": "What's your name?",
    "when": "Asking a friend",
    "rom": "Tumar nam kita?"
  },
  "k6": {
    "track": "kids",
    "en": "My name is…",
    "when": "Saying your name",
    "rom": "Amar nam…"
  },
  "k7": {
    "track": "kids",
    "en": "Goodbye (I’m off now)",
    "when": "Leaving",
    "rom": "Zayram gi"
  },
  "k8": {
    "track": "kids",
    "en": "Yes (politely)",
    "when": "Answering a grown-up",
    "rom": "Ji"
  },
  "k9": {
    "track": "kids",
    "en": "This is my Nani",
    "when": "Showing someone your family",
    "rom": "Ita amar Nani"
  },
  "k10": {
    "track": "kids",
    "en": "This is my brother",
    "when": "Showing someone your family",
    "rom": "Ita amar bai"
  },
  "k11": {
    "track": "kids",
    "en": "Big sister",
    "when": "Talking to your older sister",
    "rom": "Afa"
  },
  "k12": {
    "track": "kids",
    "en": "Dad’s mum",
    "when": "Talking to your granny",
    "rom": "Dadi"
  },
  "k13": {
    "track": "kids",
    "en": "Rice",
    "when": "At dinner",
    "rom": "Bat"
  },
  "k14": {
    "track": "kids",
    "en": "Water",
    "when": "When you’re thirsty",
    "rom": "Fani"
  },
  "k15": {
    "track": "kids",
    "en": "I'm hungry",
    "when": "Before dinner",
    "rom": "Amar bok lagse"
  },
  "k16": {
    "track": "kids",
    "en": "Really tasty!",
    "when": "Saying thank you for food",
    "rom": "Khub mojja"
  },
  "k17": {
    "track": "kids",
    "en": "I'm going to sleep",
    "when": "At bedtime",
    "rom": "Ami gum zairam"
  },
  "k18": {
    "track": "kids",
    "en": "I love you",
    "when": "Hugging your family",
    "rom": "Ami tumare bala boshi",
    "checked": true
  },
  "k19": {
    "track": "kids",
    "en": "Come here",
    "when": "Calling someone over",
    "rom": "Onor ao",
    "checked": true
  },
  "k20": {
    "track": "kids",
    "en": "Sit down",
    "when": "Giving someone a seat",
    "rom": "Bo"
  },
  "a1": {
    "track": "adults",
    "en": "How are you? (respectful)",
    "when": "Asking an elder or in-law",
    "rom": "Afne bála asoin ni?",
    "checked": true
  },
  "a2": {
    "track": "adults",
    "en": "What is your name? (respectful)",
    "when": "Meeting an elder",
    "rom": "Afnar nam kita?"
  },
  "a4": {
    "track": "adults",
    "en": "Father-in-law",
    "when": "Talking about your in-laws",
    "rom": "Hor",
    "checked": true
  },
  "a5": {
    "track": "adults",
    "en": "Mother-in-law",
    "when": "Talking about your in-laws",
    "rom": "Hori",
    "checked": true
  },
  "a6": {
    "track": "adults",
    "en": "I can't speak Sylheti very well",
    "when": "Being honest while learning",
    "rom": "Ami bala kori Sylheti mattam fari na"
  },
  "a7": {
    "track": "adults",
    "en": "Please speak a bit slowly",
    "when": "On the phone to Nani",
    "rom": "Thura aste khoin"
  },
  "a8": {
    "track": "adults",
    "en": "I don't understand",
    "when": "When it all goes too fast",
    "rom": "Ami bujsi na"
  },
  "a9": {
    "track": "adults",
    "en": "Have you eaten? (respectful)",
    "when": "The classic greeting at any visit",
    "rom": "Bat khaisoin ni?"
  },
  "a10": {
    "track": "adults",
    "en": "Yes, I've eaten",
    "when": "Answering an aunty",
    "rom": "Ji, khaisi"
  },
  "a11": {
    "track": "adults",
    "en": "It's really tasty",
    "when": "Praising the cook",
    "rom": "Khub mojja óise"
  },
  "a12": {
    "track": "adults",
    "en": "No more, I'm full!",
    "when": "When the plate keeps getting refilled",
    "rom": "Ar lagto na, fet bóri gese"
  },
  "a14": {
    "track": "adults",
    "en": "What did you say?",
    "when": "When you missed a word",
    "rom": "Afne kita khoila?"
  },
  "a15": {
    "track": "adults",
    "en": "I speak a little Sylheti",
    "when": "Surprising people",
    "rom": "Ami ektu Sylheti mati",
    "checked": true
  },
  "a16": {
    "track": "adults",
    "en": "I understand",
    "when": "Showing you followed",
    "rom": "Ami bujsi"
  },
  "a17": {
    "track": "adults",
    "en": "Where is your family from?",
    "when": "Getting to know someone",
    "rom": "Afnar bari khoi?"
  },
  "a19": {
    "track": "adults",
    "en": "My wife",
    "when": "Introducing your wife",
    "rom": "Amar bou"
  }
};

export type Line = ["them" | "you", string];
export type Item = {t: string; ids: string[]; kind?: "chat"; who?: string; lines?: Line[]};
export type Unit = {t: string; items: Item[]};
export const UNITS: Record<"kids" | "adults", Unit[]> = {
  "kids": [
    {
      "t": "Hello!",
      "items": [
        {
          "t": "Saying hello",
          "ids": [
            "k1",
            "k2",
            "k3",
            "k4"
          ]
        },
        {
          "t": "Little chats",
          "ids": [
            "k5",
            "k6",
            "k7",
            "k8"
          ]
        }
      ]
    },
    {
      "t": "My family",
      "items": [
        {
          "t": "My family",
          "ids": [
            "k9",
            "k10",
            "k11",
            "k12"
          ]
        },
        {
          "t": "Dinner time",
          "ids": [
            "k13",
            "k14",
            "k15",
            "k16"
          ]
        }
      ]
    },
    {
      "t": "Home",
      "items": [
        {
          "t": "Bedtime",
          "ids": [
            "k17",
            "k18",
            "k19",
            "k20"
          ]
        }
      ]
    }
  ],
  "adults": [
    {
      "t": "Meeting the family",
      "items": [
        {
          "t": "Meeting the in-laws",
          "ids": [
            "a1",
            "a2",
            "a4",
            "a5"
          ]
        },
        {
          "t": "Keeping up on the phone",
          "ids": [
            "a6",
            "a7",
            "a8",
            "a14"
          ]
        }
      ]
    },
    {
      "t": "Food and family",
      "items": [
        {
          "t": "At the dinner table",
          "ids": [
            "a9",
            "a10",
            "a11",
            "a12"
          ]
        },
        {
          "t": "Chatting with family",
          "ids": [
            "a15",
            "a16",
            "a17",
            "a19"
          ]
        }
      ]
    }
  ]
};

export type Lesson = Item & {unit: number};
export const LESSONS = {
  kids: UNITS.kids.flatMap((u, ui) => u.items.map(it => ({...it, unit: ui}))),
  adults: UNITS.adults.flatMap((u, ui) => u.items.map(it => ({...it, unit: ui}))),
} as Record<"kids" | "adults", Lesson[]>;
