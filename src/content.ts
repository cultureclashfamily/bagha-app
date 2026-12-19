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
  },
  "k21": {
    "track": "kids",
    "en": "I'm happy",
    "when": "When you're smiling",
    "rom": "Ami khushi"
  },
  "k22": {
    "track": "kids",
    "en": "I'm sad",
    "when": "When something goes wrong",
    "rom": "Ami bezar"
  },
  "k23": {
    "track": "kids",
    "en": "I'm tired",
    "when": "After a long day",
    "rom": "Ami hoiran"
  },
  "k24": {
    "track": "kids",
    "en": "I'm angry",
    "when": "When you're cross",
    "rom": "Ami gusa"
  },
  "k25": {
    "track": "kids",
    "en": "I'm thirsty",
    "when": "Asking for a drink",
    "rom": "Amar fanir fiase dorse"
  },
  "k26": {
    "track": "kids",
    "en": "I'm sleepy",
    "when": "Before bed",
    "rom": "Amar gum aise"
  },
  "k27": {
    "track": "kids",
    "en": "I'm cold",
    "when": "When it's chilly",
    "rom": "Amar thanda lager"
  },
  "k28": {
    "track": "kids",
    "en": "I'm poorly",
    "when": "When you don't feel well",
    "rom": "Ami bemar"
  },
  "k29": {
    "track": "kids",
    "en": "Red",
    "when": "Naming colours",
    "rom": "Lal"
  },
  "k30": {
    "track": "kids",
    "en": "Blue",
    "when": "Naming colours",
    "rom": "Nilua"
  },
  "k31": {
    "track": "kids",
    "en": "Green",
    "when": "Naming colours",
    "rom": "Khosua"
  },
  "k32": {
    "track": "kids",
    "en": "Yellow",
    "when": "Naming colours",
    "rom": "Oilda"
  },
  "k33": {
    "track": "kids",
    "en": "Cat",
    "when": "Pointing at animals",
    "rom": "Bilai"
  },
  "k34": {
    "track": "kids",
    "en": "Dog",
    "when": "Pointing at animals",
    "rom": "Kutta"
  },
  "k35": {
    "track": "kids",
    "en": "Bird",
    "when": "Pointing at animals",
    "rom": "Faki"
  },
  "k36": {
    "track": "kids",
    "en": "Elephant",
    "when": "Pointing at animals",
    "rom": "Atti"
  },
  "k37": {
    "track": "kids",
    "en": "One",
    "when": "Counting",
    "rom": "Ek"
  },
  "k38": {
    "track": "kids",
    "en": "Two",
    "when": "Counting",
    "rom": "Dui"
  },
  "k39": {
    "track": "kids",
    "en": "Three",
    "when": "Counting",
    "rom": "Tin"
  },
  "k40": {
    "track": "kids",
    "en": "Four",
    "when": "Counting",
    "rom": "Sair"
  },
  "k41": {
    "track": "kids",
    "en": "Five",
    "when": "Counting",
    "rom": "Fas"
  },
  "k42": {
    "track": "kids",
    "en": "Six",
    "when": "Counting",
    "rom": "Soe"
  },
  "k43": {
    "track": "kids",
    "en": "Seven",
    "when": "Counting",
    "rom": "Shat"
  },
  "k44": {
    "track": "kids",
    "en": "Ten",
    "when": "Counting",
    "rom": "Dosh"
  },
  "k45": {
    "track": "kids",
    "en": "Wake up!",
    "when": "In the morning",
    "rom": "Uto!"
  },
  "k46": {
    "track": "kids",
    "en": "Brush your teeth",
    "when": "Getting ready",
    "rom": "Dat goshao"
  },
  "k47": {
    "track": "kids",
    "en": "Wash your face",
    "when": "Getting ready",
    "rom": "Muk dou"
  },
  "k48": {
    "track": "kids",
    "en": "Eat up!",
    "when": "At breakfast",
    "rom": "Khao"
  },
  "k49": {
    "track": "kids",
    "en": "What is this?",
    "when": "Pointing at something",
    "rom": "Ita kita?"
  },
  "k50": {
    "track": "kids",
    "en": "This is my book",
    "when": "Showing your things",
    "rom": "Ita amar boi"
  },
  "k51": {
    "track": "kids",
    "en": "Look!",
    "when": "Showing someone",
    "rom": "Dekho!"
  },
  "k52": {
    "track": "kids",
    "en": "Give it to me",
    "when": "Asking for something",
    "rom": "Amare deo"
  },
  "a20": {
    "track": "adults",
    "en": "Where are you from? (respectful)",
    "when": "Meeting an elder",
    "rom": "Afne kunanor taki aisoin?"
  },
  "a21": {
    "track": "adults",
    "en": "Where do you live? (respectful)",
    "when": "Getting to know someone",
    "rom": "Afne kunano thakoin?"
  },
  "a22": {
    "track": "adults",
    "en": "I'm from England",
    "when": "Talking about yourself",
    "rom": "Ami England taki aisi"
  },
  "a23": {
    "track": "adults",
    "en": "I live in London",
    "when": "Talking about yourself",
    "rom": "Ami London thaki"
  },
  "a24": {
    "track": "adults",
    "en": "What work do you do? (respectful)",
    "when": "Making conversation",
    "rom": "Afne kita kam koroin?"
  },
  "a25": {
    "track": "adults",
    "en": "I work",
    "when": "Talking about your job",
    "rom": "Ami kam kori"
  },
  "a26": {
    "track": "adults",
    "en": "Teacher",
    "when": "Talking about jobs",
    "rom": "Mastor"
  },
  "a27": {
    "track": "adults",
    "en": "Doctor",
    "when": "Talking about jobs",
    "rom": "Daktor"
  },
  "a28": {
    "track": "adults",
    "en": "How are you feeling?",
    "when": "Checking on someone",
    "rom": "Tumar kila lagse?"
  },
  "a29": {
    "track": "adults",
    "en": "I'm very happy",
    "when": "Sharing good news",
    "rom": "Ami zoto khushi"
  },
  "a30": {
    "track": "adults",
    "en": "I'm tired",
    "when": "After a long day",
    "rom": "Ami hoiran"
  },
  "a31": {
    "track": "adults",
    "en": "I'm not well",
    "when": "When you're ill",
    "rom": "Ami bemar"
  },
  "a32": {
    "track": "adults",
    "en": "Parents",
    "when": "Talking about family",
    "rom": "Ma-baf"
  },
  "a33": {
    "track": "adults",
    "en": "Husband",
    "when": "Talking about family",
    "rom": "Zamai"
  },
  "a34": {
    "track": "adults",
    "en": "Son / daughter",
    "when": "Talking about your children",
    "rom": "Fua / Furi"
  },
  "a35": {
    "track": "adults",
    "en": "Children",
    "when": "Talking about your children",
    "rom": "Fua-furi"
  },
  "a36": {
    "track": "adults",
    "en": "Mum's brother",
    "when": "Naming your uncles",
    "rom": "Mama"
  },
  "a37": {
    "track": "adults",
    "en": "Dad's brother",
    "when": "Naming your uncles",
    "rom": "Sasa"
  },
  "a38": {
    "track": "adults",
    "en": "Mum's sister",
    "when": "Naming your aunties",
    "rom": "Moe"
  },
  "a39": {
    "track": "adults",
    "en": "Dad's sister",
    "when": "Naming your aunties",
    "rom": "Fufu"
  },
  "a40": {
    "track": "adults",
    "en": "Today",
    "when": "Talking about plans",
    "rom": "Aiz"
  },
  "a41": {
    "track": "adults",
    "en": "Yesterday",
    "when": "Talking about plans",
    "rom": "Goto khail"
  },
  "a42": {
    "track": "adults",
    "en": "Tomorrow",
    "when": "Talking about plans",
    "rom": "Agami khail"
  },
  "a43": {
    "track": "adults",
    "en": "Morning",
    "when": "Talking about plans",
    "rom": "Bian"
  },
  "a44": {
    "track": "adults",
    "en": "I want to learn Sylheti",
    "when": "Telling the family",
    "rom": "Ami Sylheti hikhtam sai"
  },
  "a45": {
    "track": "adults",
    "en": "Can you teach me Sylheti?",
    "when": "Asking for help",
    "rom": "Tumi amare Sylheti hikaitae farbae ni?"
  },
  "a46": {
    "track": "adults",
    "en": "I like it",
    "when": "Being positive",
    "rom": "Amar bala lage"
  },
  "a47": {
    "track": "adults",
    "en": "I know",
    "when": "Showing you understood",
    "rom": "Ami zani"
  },
  "a48": {
    "track": "adults",
    "en": "What is this?",
    "when": "Pointing at something",
    "rom": "Ita kita?"
  },
  "a49": {
    "track": "adults",
    "en": "How much?",
    "when": "At the shops",
    "rom": "Koto?"
  },
  "a50": {
    "track": "adults",
    "en": "Where?",
    "when": "Finding your way",
    "rom": "Khoi?"
  },
  "a51": {
    "track": "adults",
    "en": "Why?",
    "when": "Asking more",
    "rom": "Kene?"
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
    },
    {
      "t": "Feelings",
      "items": [
        {
          "t": "How I feel",
          "ids": [
            "k21",
            "k22",
            "k23",
            "k24"
          ]
        },
        {
          "t": "Hungry and sleepy",
          "ids": [
            "k25",
            "k26",
            "k27",
            "k28"
          ]
        }
      ]
    },
    {
      "t": "Things around me",
      "items": [
        {
          "t": "Colours",
          "ids": [
            "k29",
            "k30",
            "k31",
            "k32"
          ]
        },
        {
          "t": "Animals",
          "ids": [
            "k33",
            "k34",
            "k35",
            "k36"
          ]
        },
        {
          "t": "Counting to four",
          "ids": [
            "k37",
            "k38",
            "k39",
            "k40"
          ]
        },
        {
          "t": "More numbers",
          "ids": [
            "k41",
            "k42",
            "k43",
            "k44"
          ]
        }
      ]
    },
    {
      "t": "My day",
      "items": [
        {
          "t": "Good morning",
          "ids": [
            "k45",
            "k46",
            "k47",
            "k48"
          ]
        },
        {
          "t": "What's this?",
          "ids": [
            "k49",
            "k50",
            "k51",
            "k52"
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
    },
    {
      "t": "Getting to know people",
      "items": [
        {
          "t": "Where are you from?",
          "ids": [
            "a20",
            "a21",
            "a22",
            "a23"
          ]
        },
        {
          "t": "Talking about work",
          "ids": [
            "a24",
            "a25",
            "a26",
            "a27"
          ]
        }
      ]
    },
    {
      "t": "Feelings and family",
      "items": [
        {
          "t": "How are you feeling?",
          "ids": [
            "a28",
            "a29",
            "a30",
            "a31"
          ]
        },
        {
          "t": "Family words",
          "ids": [
            "a32",
            "a33",
            "a34",
            "a35"
          ]
        },
        {
          "t": "Aunts and uncles",
          "ids": [
            "a36",
            "a37",
            "a38",
            "a39"
          ]
        }
      ]
    },
    {
      "t": "Everyday Sylheti",
      "items": [
        {
          "t": "Today and tomorrow",
          "ids": [
            "a40",
            "a41",
            "a42",
            "a43"
          ]
        },
        {
          "t": "Learning together",
          "ids": [
            "a44",
            "a45",
            "a46",
            "a47"
          ]
        },
        {
          "t": "Quick questions",
          "ids": [
            "a48",
            "a49",
            "a50",
            "a51"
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
