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
    "rom": "Ami bála aci",
    "checked": true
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
  },
  "k53": {
    "track": "kids",
    "en": "Stand up!",
    "when": "Playing Simon says",
    "rom": "Ubao"
  },
  "k54": {
    "track": "kids",
    "en": "Sit down!",
    "when": "Playing Simon says",
    "rom": "Boi thako"
  },
  "k55": {
    "track": "kids",
    "en": "Walk!",
    "when": "Playing Simon says",
    "rom": "Ato"
  },
  "k56": {
    "track": "kids",
    "en": "Turn around!",
    "when": "Playing Simon says",
    "rom": "Gurao"
  },
  "k57": {
    "track": "kids",
    "en": "Speak!",
    "when": "Playing Simon says",
    "rom": "Mato"
  },
  "k58": {
    "track": "kids",
    "en": "Write!",
    "when": "At homework time",
    "rom": "Lekho"
  },
  "k59": {
    "track": "kids",
    "en": "Sleep!",
    "when": "At bedtime",
    "rom": "Gumao"
  },
  "k60": {
    "track": "kids",
    "en": "Touch your head!",
    "when": "Playing Simon says",
    "rom": "Mata so"
  },
  "k61": {
    "track": "kids",
    "en": "Bag",
    "when": "Packing for school",
    "rom": "Beg"
  },
  "k62": {
    "track": "kids",
    "en": "Book",
    "when": "Packing for school",
    "rom": "Boi"
  },
  "k63": {
    "track": "kids",
    "en": "Pen",
    "when": "Packing for school",
    "rom": "Kholom"
  },
  "k64": {
    "track": "kids",
    "en": "Paper",
    "when": "Packing for school",
    "rom": "Khagoz"
  },
  "k65": {
    "track": "kids",
    "en": "Hat",
    "when": "Getting ready to go out",
    "rom": "Toki"
  },
  "k66": {
    "track": "kids",
    "en": "Jumper",
    "when": "When it's cold",
    "rom": "Gonji"
  },
  "k67": {
    "track": "kids",
    "en": "Scarf",
    "when": "When it's cold",
    "rom": "Unna"
  },
  "k68": {
    "track": "kids",
    "en": "Glasses",
    "when": "Finding Nani's glasses",
    "rom": "Shoshma"
  },
  "k69": {
    "track": "kids",
    "en": "Key",
    "when": "Locking the door",
    "rom": "Sabi"
  },
  "k70": {
    "track": "kids",
    "en": "Bottle",
    "when": "Getting a drink",
    "rom": "Butol"
  },
  "k71": {
    "track": "kids",
    "en": "Table",
    "when": "At dinner",
    "rom": "Tebil"
  },
  "k72": {
    "track": "kids",
    "en": "Watch",
    "when": "Telling the time",
    "rom": "Gori"
  },
  "k73": {
    "track": "kids",
    "en": "Whose is this?",
    "when": "Finding the owner",
    "rom": "Ita khar?"
  },
  "k74": {
    "track": "kids",
    "en": "It's mine",
    "when": "Claiming your things",
    "rom": "Ita amar"
  },
  "k75": {
    "track": "kids",
    "en": "It's yours",
    "when": "Giving something back",
    "rom": "Ita tumar"
  },
  "k76": {
    "track": "kids",
    "en": "Here you go!",
    "when": "Handing something over",
    "rom": "Doro!"
  },
  "k77": {
    "track": "kids",
    "en": "Orange",
    "when": "Naming colours",
    "rom": "Khomla"
  },
  "k78": {
    "track": "kids",
    "en": "Purple",
    "when": "Naming colours",
    "rom": "Beguni"
  },
  "k79": {
    "track": "kids",
    "en": "Pink",
    "when": "Naming colours",
    "rom": "Gulafi"
  },
  "k80": {
    "track": "kids",
    "en": "Brown",
    "when": "Naming colours",
    "rom": "Badami"
  },
  "k81": {
    "track": "kids",
    "en": "White",
    "when": "Naming colours",
    "rom": "Dola"
  },
  "k82": {
    "track": "kids",
    "en": "Black",
    "when": "Naming colours (sounds like the word for auntie!)",
    "rom": "Khala"
  },
  "k83": {
    "track": "kids",
    "en": "Grey",
    "when": "Naming colours",
    "rom": "Sai"
  },
  "k84": {
    "track": "kids",
    "en": "Colourful",
    "when": "Describing a picture",
    "rom": "Rongila"
  },
  "k85": {
    "track": "kids",
    "en": "Circle",
    "when": "Naming shapes",
    "rom": "Gul"
  },
  "k86": {
    "track": "kids",
    "en": "Square",
    "when": "Naming shapes",
    "rom": "Sair kuna"
  },
  "k87": {
    "track": "kids",
    "en": "Triangle",
    "when": "Naming shapes",
    "rom": "Tin kuna"
  },
  "k88": {
    "track": "kids",
    "en": "Star",
    "when": "Looking at the sky",
    "rom": "Tera"
  },
  "k89": {
    "track": "kids",
    "en": "What colour is this?",
    "when": "Pointing at something",
    "rom": "Ita kun rong?"
  },
  "k90": {
    "track": "kids",
    "en": "Heart",
    "when": "Naming shapes",
    "rom": "Dil"
  },
  "k91": {
    "track": "kids",
    "en": "Moon",
    "when": "Looking at the sky",
    "rom": "Sand"
  },
  "k92": {
    "track": "kids",
    "en": "A red circle",
    "when": "Describing a shape",
    "rom": "Lal gul"
  },
  "k93": {
    "track": "kids",
    "en": "Monkey",
    "when": "At the zoo",
    "rom": "Bandor"
  },
  "k94": {
    "track": "kids",
    "en": "Squirrel",
    "when": "In the park",
    "rom": "Khota"
  },
  "k95": {
    "track": "kids",
    "en": "Turtle",
    "when": "At the zoo",
    "rom": "Khatua"
  },
  "k96": {
    "track": "kids",
    "en": "Rhino",
    "when": "At the zoo",
    "rom": "Gondar"
  },
  "k97": {
    "track": "kids",
    "en": "Hen",
    "when": "On the farm",
    "rom": "Murgi"
  },
  "k98": {
    "track": "kids",
    "en": "Rooster",
    "when": "Early in the morning",
    "rom": "Murga"
  },
  "k99": {
    "track": "kids",
    "en": "Rat",
    "when": "Spotting one!",
    "rom": "Undur"
  },
  "k100": {
    "track": "kids",
    "en": "Snake",
    "when": "Spotting one!",
    "rom": "Haf"
  },
  "k101": {
    "track": "kids",
    "en": "Flying a kite",
    "when": "On a windy day",
    "rom": "Guddi urani"
  },
  "k102": {
    "track": "kids",
    "en": "Skipping",
    "when": "In the playground",
    "rom": "Dori fala"
  },
  "k103": {
    "track": "kids",
    "en": "Playing with dolls",
    "when": "Playtime",
    "rom": "Futul dia khelani"
  },
  "k104": {
    "track": "kids",
    "en": "Drawing",
    "when": "Playtime",
    "rom": "Sobi aka"
  },
  "k105": {
    "track": "kids",
    "en": "Watching TV",
    "when": "After school",
    "rom": "TV dekha"
  },
  "k106": {
    "track": "kids",
    "en": "Riding a bike",
    "when": "In the park",
    "rom": "Saikel salani"
  },
  "k107": {
    "track": "kids",
    "en": "Running",
    "when": "In the park",
    "rom": "Dora"
  },
  "k108": {
    "track": "kids",
    "en": "Reading books",
    "when": "At bedtime",
    "rom": "Boi fora"
  },
  "k109": {
    "track": "kids",
    "en": "I like football",
    "when": "Talking about what you like",
    "rom": "Amar football bala lage"
  },
  "k110": {
    "track": "kids",
    "en": "I like drawing",
    "when": "Talking about what you like",
    "rom": "Amar sobi aka bala lage"
  },
  "k111": {
    "track": "kids",
    "en": "Do you like chicken?",
    "when": "At dinner",
    "rom": "Tumi murgi khaitae bala fao ni?"
  },
  "k112": {
    "track": "kids",
    "en": "I can do it!",
    "when": "Trying something new",
    "rom": "Ami kora fari"
  },
  "k113": {
    "track": "kids",
    "en": "I washed my face",
    "when": "In the morning",
    "rom": "Ami muk doisilam"
  },
  "k114": {
    "track": "kids",
    "en": "I combed my hair",
    "when": "In the morning",
    "rom": "Ami sul asraisi"
  },
  "k115": {
    "track": "kids",
    "en": "I dried my hair",
    "when": "After a bath",
    "rom": "Ami sul hukaisi"
  },
  "k116": {
    "track": "kids",
    "en": "I made my bed",
    "when": "Being helpful",
    "rom": "Ami bisna thik korsi"
  },
  "k117": {
    "track": "kids",
    "en": "I'm going to school",
    "when": "Leaving the house",
    "rom": "Ami iskulo zairam"
  },
  "k118": {
    "track": "kids",
    "en": "I ate breakfast",
    "when": "In the morning",
    "rom": "Ami nasta khaisi"
  },
  "k119": {
    "track": "kids",
    "en": "I got dressed",
    "when": "In the morning",
    "rom": "Ami kafor finsi"
  },
  "k120": {
    "track": "kids",
    "en": "I'm ready!",
    "when": "Before leaving",
    "rom": "Ami tiyar"
  },
  "k121": {
    "track": "kids",
    "en": "Feed the dog",
    "when": "Doing chores",
    "rom": "Kuttare khani deo"
  },
  "k122": {
    "track": "kids",
    "en": "Sweep the room",
    "when": "Doing chores",
    "rom": "Ghor huro"
  },
  "k123": {
    "track": "kids",
    "en": "Water the plants",
    "when": "Doing chores",
    "rom": "Gas o fani deo"
  },
  "k124": {
    "track": "kids",
    "en": "Tidy up",
    "when": "Doing chores",
    "rom": "Saf koro"
  },
  "k125": {
    "track": "kids",
    "en": "Big brother (what you call him)",
    "when": "Talking to your older brother",
    "rom": "Baia"
  },
  "k126": {
    "track": "kids",
    "en": "Little sister",
    "when": "Talking about your sister",
    "rom": "Suto boin"
  },
  "k127": {
    "track": "kids",
    "en": "Big sister",
    "when": "Talking about your sister",
    "rom": "Boro boin"
  },
  "k128": {
    "track": "kids",
    "en": "Cousin (what you call him)",
    "when": "Talking to your cousin",
    "rom": "Baisab"
  },
  "k129": {
    "track": "kids",
    "en": "Mum",
    "when": "Calling your mum",
    "rom": "Amma"
  },
  "k130": {
    "track": "kids",
    "en": "Dad",
    "when": "Calling your dad",
    "rom": "Baba"
  },
  "k131": {
    "track": "kids",
    "en": "Mum, I love you",
    "when": "Hugging your mum",
    "rom": "Amma, ami tumare bala fai"
  },
  "k132": {
    "track": "kids",
    "en": "Dad, come here",
    "when": "Calling your dad over",
    "rom": "Baba, ao"
  },
  "a52": {
    "track": "adults",
    "en": "I work as a nurse",
    "when": "Talking about your job",
    "rom": "Ami shebikar kam kori"
  },
  "a53": {
    "track": "adults",
    "en": "I work in a warehouse",
    "when": "Talking about your job",
    "rom": "Ami gudamo kam kori"
  },
  "a54": {
    "track": "adults",
    "en": "She's a teacher",
    "when": "Talking about someone's job",
    "rom": "Tai mastorni"
  },
  "a55": {
    "track": "adults",
    "en": "He's a doctor",
    "when": "Talking about someone's job",
    "rom": "He daktor"
  },
  "a56": {
    "track": "adults",
    "en": "Doctor (woman)",
    "when": "At the hospital",
    "rom": "Daktorni"
  },
  "a57": {
    "track": "adults",
    "en": "Nurse",
    "when": "At the hospital",
    "rom": "Shebika"
  },
  "a58": {
    "track": "adults",
    "en": "Pharmacist",
    "when": "At the chemist",
    "rom": "Kompaundar"
  },
  "a59": {
    "track": "adults",
    "en": "Midwife",
    "when": "Talking about babies",
    "rom": "Donni beti"
  },
  "a60": {
    "track": "adults",
    "en": "Police officer",
    "when": "Out and about",
    "rom": "Fulish ofisar"
  },
  "a61": {
    "track": "adults",
    "en": "Postman",
    "when": "At the door",
    "rom": "Fion"
  },
  "a62": {
    "track": "adults",
    "en": "Bus driver",
    "when": "Out and about",
    "rom": "Bas salok"
  },
  "a63": {
    "track": "adults",
    "en": "Taxi driver",
    "when": "Out and about",
    "rom": "Teksi salok"
  },
  "a64": {
    "track": "adults",
    "en": "Builder",
    "when": "Home repairs",
    "rom": "Tikadar"
  },
  "a65": {
    "track": "adults",
    "en": "Mechanic",
    "when": "Car trouble",
    "rom": "Meramot-kari"
  },
  "a66": {
    "track": "adults",
    "en": "Tailor",
    "when": "Getting clothes made",
    "rom": "Dorzi"
  },
  "a67": {
    "track": "adults",
    "en": "Shopkeeper",
    "when": "At the shops",
    "rom": "Dokandar"
  },
  "a68": {
    "track": "adults",
    "en": "Chef",
    "when": "Talking about jobs",
    "rom": "Baburshi"
  },
  "a69": {
    "track": "adults",
    "en": "Fisherman",
    "when": "Talking about jobs",
    "rom": "Maimal"
  },
  "a70": {
    "track": "adults",
    "en": "Student (boy)",
    "when": "Talking about studies",
    "rom": "Satro"
  },
  "a71": {
    "track": "adults",
    "en": "Student (girl)",
    "when": "Talking about studies",
    "rom": "Satri"
  },
  "a72": {
    "track": "adults",
    "en": "Where do you work? (respectful)",
    "when": "Making conversation",
    "rom": "Afne khoi kam koroin?"
  },
  "a73": {
    "track": "adults",
    "en": "What do you do? (to a friend)",
    "when": "Making conversation",
    "rom": "Tumi kita kam koro?"
  },
  "a74": {
    "track": "adults",
    "en": "He works",
    "when": "Talking about someone",
    "rom": "He kam kore"
  },
  "a75": {
    "track": "adults",
    "en": "I don't work",
    "when": "Talking about yourself",
    "rom": "Ami kam kori na"
  },
  "a76": {
    "track": "adults",
    "en": "Nephew (brother's son, said by a man)",
    "when": "Talking about family",
    "rom": "Batiza"
  },
  "a77": {
    "track": "adults",
    "en": "Niece (brother's daughter, said by a man)",
    "when": "Talking about family",
    "rom": "Batizi"
  },
  "a78": {
    "track": "adults",
    "en": "Nephew (sister's son, said by a man)",
    "when": "Talking about family",
    "rom": "Bagna"
  },
  "a79": {
    "track": "adults",
    "en": "Niece (sister's daughter, said by a man)",
    "when": "Talking about family",
    "rom": "Bagni"
  },
  "a80": {
    "track": "adults",
    "en": "Cousin (mum's sister's son)",
    "when": "Explaining who's who",
    "rom": "Moer goro bai"
  },
  "a81": {
    "track": "adults",
    "en": "Cousin (dad's brother's son)",
    "when": "Explaining who's who",
    "rom": "Sasar goro bai"
  },
  "a82": {
    "track": "adults",
    "en": "Cousin (what you call him)",
    "when": "Greeting a cousin",
    "rom": "Baisab"
  },
  "a83": {
    "track": "adults",
    "en": "Brothers and sisters",
    "when": "Talking about siblings",
    "rom": "Bai-boin"
  },
  "a84": {
    "track": "adults",
    "en": "Mum's brother's wife",
    "when": "Naming your aunties",
    "rom": "Mami"
  },
  "a85": {
    "track": "adults",
    "en": "Dad's brother's wife",
    "when": "Naming your aunties",
    "rom": "Sasi"
  },
  "a86": {
    "track": "adults",
    "en": "Dad's sister's husband",
    "when": "Naming your uncles",
    "rom": "Fufa"
  },
  "a87": {
    "track": "adults",
    "en": "Mum's sister's husband",
    "when": "Naming your uncles",
    "rom": "Khalu"
  },
  "a88": {
    "track": "adults",
    "en": "Who is this?",
    "when": "At a family gathering",
    "rom": "Ita ke?"
  },
  "a89": {
    "track": "adults",
    "en": "This is my husband",
    "when": "Introducing your husband",
    "rom": "Ita amar zamai"
  },
  "a90": {
    "track": "adults",
    "en": "This is my daughter",
    "when": "Introducing your daughter",
    "rom": "Ita amar furi"
  },
  "a91": {
    "track": "adults",
    "en": "These are my children",
    "when": "Introducing your children",
    "rom": "Ita amar fua-furi"
  },
  "a92": {
    "track": "adults",
    "en": "I like cooking",
    "when": "Talking about hobbies",
    "rom": "Amar randa bala lage"
  },
  "a93": {
    "track": "adults",
    "en": "I don't like it",
    "when": "Being honest",
    "rom": "Amar bala lage na"
  },
  "a94": {
    "track": "adults",
    "en": "Do you like it?",
    "when": "Asking someone",
    "rom": "Tumar bala lage ni?"
  },
  "a95": {
    "track": "adults",
    "en": "I really love it",
    "when": "Being enthusiastic",
    "rom": "Amar khub bala lage"
  },
  "a96": {
    "track": "adults",
    "en": "I can do it",
    "when": "Being confident",
    "rom": "Ami kora fari"
  },
  "a97": {
    "track": "adults",
    "en": "I can't",
    "when": "Being honest",
    "rom": "Ami fari na"
  },
  "a98": {
    "track": "adults",
    "en": "Can you help me? (respectful)",
    "when": "Asking an elder for help",
    "rom": "Afne amare sahajjo korta faroin ni?"
  },
  "a99": {
    "track": "adults",
    "en": "I can speak a little",
    "when": "Talking about your Sylheti",
    "rom": "Ami ektu mata fari"
  },
  "a100": {
    "track": "adults",
    "en": "I want to do it",
    "when": "Saying what you want",
    "rom": "Ami kortam sai"
  },
  "a101": {
    "track": "adults",
    "en": "I want tea",
    "when": "At someone's house",
    "rom": "Ami sa khaitam sai"
  },
  "a102": {
    "track": "adults",
    "en": "What do you want?",
    "when": "Offering something",
    "rom": "Tumi kita sao?"
  },
  "a103": {
    "track": "adults",
    "en": "I don't want it",
    "when": "Saying no politely",
    "rom": "Ami sai na"
  },
  "a104": {
    "track": "adults",
    "en": "I know how to cook",
    "when": "Showing off a little",
    "rom": "Ami randa zani"
  },
  "a105": {
    "track": "adults",
    "en": "I don't know",
    "when": "When you're not sure",
    "rom": "Ami zani na"
  },
  "a106": {
    "track": "adults",
    "en": "Do you know?",
    "when": "Asking someone",
    "rom": "Tumi zano ni?"
  },
  "a107": {
    "track": "adults",
    "en": "Teach me",
    "when": "Asking to learn",
    "rom": "Amare hikao"
  },
  "a108": {
    "track": "adults",
    "en": "I went to work",
    "when": "Talking about yesterday",
    "rom": "Ami kame gesilam"
  },
  "a109": {
    "track": "adults",
    "en": "I ate dinner",
    "when": "Talking about yesterday",
    "rom": "Ami raitkur khani khaisilam"
  },
  "a110": {
    "track": "adults",
    "en": "I slept well",
    "when": "In the morning",
    "rom": "Ami bala gumaisilam"
  },
  "a111": {
    "track": "adults",
    "en": "I went home",
    "when": "Talking about yesterday",
    "rom": "Ami barit gesilam"
  },
  "a112": {
    "track": "adults",
    "en": "I'll do it tomorrow",
    "when": "Making plans",
    "rom": "Agami khail kormu"
  },
  "a113": {
    "track": "adults",
    "en": "I'll come tomorrow",
    "when": "Making plans",
    "rom": "Agami khail aimu"
  },
  "a114": {
    "track": "adults",
    "en": "I'll call you",
    "when": "Before hanging up",
    "rom": "Ami tumare fon dimu"
  },
  "a115": {
    "track": "adults",
    "en": "See you tomorrow",
    "when": "Saying goodbye",
    "rom": "Agami khail dekha oibo"
  },
  "a116": {
    "track": "adults",
    "en": "Midday",
    "when": "Talking about time",
    "rom": "Madan"
  },
  "a117": {
    "track": "adults",
    "en": "Evening",
    "when": "Talking about time",
    "rom": "Hainja"
  },
  "a118": {
    "track": "adults",
    "en": "Night",
    "when": "Talking about time",
    "rom": "Rait"
  },
  "a119": {
    "track": "adults",
    "en": "Breakfast",
    "when": "In the morning",
    "rom": "Nasta"
  },
  "a120": {
    "track": "adults",
    "en": "House",
    "when": "Talking about home",
    "rom": "Bari"
  },
  "a121": {
    "track": "adults",
    "en": "Kitchen",
    "when": "Talking about home",
    "rom": "Pakghor"
  },
  "a122": {
    "track": "adults",
    "en": "Garden",
    "when": "Talking about home",
    "rom": "Bagan"
  },
  "a123": {
    "track": "adults",
    "en": "Come home",
    "when": "Calling someone home",
    "rom": "Barit ao"
  },
  "a124": {
    "track": "adults",
    "en": "Wash the dishes",
    "when": "Doing chores",
    "rom": "Basan dou"
  },
  "a125": {
    "track": "adults",
    "en": "Clean the room",
    "when": "Doing chores",
    "rom": "Ghor saf koro"
  },
  "a126": {
    "track": "adults",
    "en": "Fold the clothes",
    "when": "Doing chores",
    "rom": "Kafor forti koro"
  },
  "a127": {
    "track": "adults",
    "en": "Cut the grass",
    "when": "Doing chores",
    "rom": "Gas kato"
  },
  "a128": {
    "track": "adults",
    "en": "Cooking",
    "when": "Talking about hobbies",
    "rom": "Randa"
  },
  "a129": {
    "track": "adults",
    "en": "Gardening",
    "when": "Talking about hobbies",
    "rom": "Bagano kam kora"
  },
  "a130": {
    "track": "adults",
    "en": "Walking",
    "when": "Talking about hobbies",
    "rom": "Ata"
  },
  "a131": {
    "track": "adults",
    "en": "Talking on the phone",
    "when": "Talking about hobbies",
    "rom": "Fon mata"
  }
};

export type Line = ["them" | "you", string];
export type Item = {t: string; ids: string[]; kind?: "chat"; who?: string; lines?: Line[]; recap?: boolean; big?: boolean};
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
    },
    {
      "t": "Simon says",
      "items": [
        {
          "t": "Stand up, sit down",
          "ids": [
            "k53",
            "k54",
            "k55",
            "k56"
          ]
        },
        {
          "t": "Bagha says…",
          "ids": [
            "k57",
            "k58",
            "k59",
            "k60"
          ]
        }
      ]
    },
    {
      "t": "My things",
      "items": [
        {
          "t": "In my bag",
          "ids": [
            "k61",
            "k62",
            "k63",
            "k64"
          ]
        },
        {
          "t": "Getting dressed",
          "ids": [
            "k65",
            "k66",
            "k67",
            "k68"
          ]
        },
        {
          "t": "Around the house",
          "ids": [
            "k69",
            "k70",
            "k71",
            "k72"
          ]
        },
        {
          "t": "Whose is it?",
          "ids": [
            "k73",
            "k74",
            "k75",
            "k76"
          ]
        }
      ]
    },
    {
      "t": "Colours and shapes",
      "items": [
        {
          "t": "More colours",
          "ids": [
            "k77",
            "k78",
            "k79",
            "k80"
          ]
        },
        {
          "t": "Black and white",
          "ids": [
            "k81",
            "k82",
            "k83",
            "k84"
          ]
        },
        {
          "t": "Shapes",
          "ids": [
            "k85",
            "k86",
            "k87",
            "k88"
          ]
        },
        {
          "t": "What colour?",
          "ids": [
            "k89",
            "k90",
            "k91",
            "k92"
          ]
        }
      ]
    },
    {
      "t": "Animals",
      "items": [
        {
          "t": "At the zoo",
          "ids": [
            "k93",
            "k94",
            "k95",
            "k96"
          ]
        },
        {
          "t": "On the farm",
          "ids": [
            "k97",
            "k98",
            "k99",
            "k100"
          ]
        }
      ]
    },
    {
      "t": "Playtime",
      "items": [
        {
          "t": "Let's play",
          "ids": [
            "k101",
            "k102",
            "k103",
            "k104"
          ]
        },
        {
          "t": "Fun and games",
          "ids": [
            "k105",
            "k106",
            "k107",
            "k108"
          ]
        },
        {
          "t": "I like it!",
          "ids": [
            "k109",
            "k110",
            "k111",
            "k112"
          ]
        }
      ]
    },
    {
      "t": "Busy days",
      "items": [
        {
          "t": "Getting ready",
          "ids": [
            "k113",
            "k114",
            "k115",
            "k116"
          ]
        },
        {
          "t": "Off to school",
          "ids": [
            "k117",
            "k118",
            "k119",
            "k120"
          ]
        },
        {
          "t": "Helping at home",
          "ids": [
            "k121",
            "k122",
            "k123",
            "k124"
          ]
        }
      ]
    },
    {
      "t": "Family names",
      "items": [
        {
          "t": "Brothers and sisters",
          "ids": [
            "k125",
            "k126",
            "k127",
            "k128"
          ]
        },
        {
          "t": "Mum and dad",
          "ids": [
            "k129",
            "k130",
            "k131",
            "k132"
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
    },
    {
      "t": "Jobs",
      "items": [
        {
          "t": "What I do",
          "ids": [
            "a52",
            "a53",
            "a54",
            "a55"
          ]
        },
        {
          "t": "At the hospital",
          "ids": [
            "a56",
            "a57",
            "a58",
            "a59"
          ]
        },
        {
          "t": "Around town",
          "ids": [
            "a60",
            "a61",
            "a62",
            "a63"
          ]
        },
        {
          "t": "Trades",
          "ids": [
            "a64",
            "a65",
            "a66",
            "a67"
          ]
        },
        {
          "t": "Food and study",
          "ids": [
            "a68",
            "a69",
            "a70",
            "a71"
          ]
        },
        {
          "t": "Talking about work",
          "ids": [
            "a72",
            "a73",
            "a74",
            "a75"
          ]
        }
      ]
    },
    {
      "t": "The wider family",
      "items": [
        {
          "t": "Nephews and nieces",
          "ids": [
            "a76",
            "a77",
            "a78",
            "a79"
          ]
        },
        {
          "t": "Cousins",
          "ids": [
            "a80",
            "a81",
            "a82",
            "a83"
          ]
        },
        {
          "t": "Aunts and uncles by marriage",
          "ids": [
            "a84",
            "a85",
            "a86",
            "a87"
          ]
        },
        {
          "t": "Who's who?",
          "ids": [
            "a88",
            "a89",
            "a90",
            "a91"
          ]
        }
      ]
    },
    {
      "t": "Likes and wants",
      "items": [
        {
          "t": "I like",
          "ids": [
            "a92",
            "a93",
            "a94",
            "a95"
          ]
        },
        {
          "t": "I can",
          "ids": [
            "a96",
            "a97",
            "a98",
            "a99"
          ]
        },
        {
          "t": "I want",
          "ids": [
            "a100",
            "a101",
            "a102",
            "a103"
          ]
        },
        {
          "t": "I know",
          "ids": [
            "a104",
            "a105",
            "a106",
            "a107"
          ]
        }
      ]
    },
    {
      "t": "Everyday life",
      "items": [
        {
          "t": "Yesterday",
          "ids": [
            "a108",
            "a109",
            "a110",
            "a111"
          ]
        },
        {
          "t": "Tomorrow",
          "ids": [
            "a112",
            "a113",
            "a114",
            "a115"
          ]
        },
        {
          "t": "Times of day",
          "ids": [
            "a116",
            "a117",
            "a118",
            "a119"
          ]
        },
        {
          "t": "At home",
          "ids": [
            "a120",
            "a121",
            "a122",
            "a123"
          ]
        },
        {
          "t": "Chores",
          "ids": [
            "a124",
            "a125",
            "a126",
            "a127"
          ]
        },
        {
          "t": "Hobbies",
          "ids": [
            "a128",
            "a129",
            "a130",
            "a131"
          ]
        }
      ]
    }
  ]
};

// Recaps reuse phrases already learned, so they need no new recordings.
// - Halfway recap in units with 4+ lessons; end-of-unit recap in units with 2+ lessons.
// - Big recap after every 3 units: mixes those units, leaning on the oldest (spaced repetition, interleaving).
// - Each recap prefers phrases no earlier recap has used, so recaps don't feel like repeats.
for (const tr of ['kids', 'adults'] as const) {
  const units = UNITS[tr];
  if (units.some(u => u.items.some(it => it.recap))) continue;
  const used = new Set<string>();
  const pick = (lessons: Item[], n: number): string[] => {
    const out: string[] = [];
    for (const allowUsed of [false, true]) for (let i = 0; out.length < n && i < 40; i++) {
      const l = lessons[i % lessons.length], id = l.ids[Math.floor(i / lessons.length) % l.ids.length];
      if (!out.includes(id) && (allowUsed || !used.has(id))) out.push(id);
    }
    out.forEach(id => used.add(id));
    return out;
  };
  units.forEach((u, ui) => {
    const ls = u.items.slice();
    if (ls.length >= 4) {
      const half = Math.ceil(ls.length / 2);
      u.items.splice(half, 0, {t: u.t + ' halfway recap', ids: pick(ls.slice(0, half), 4), recap: true});
      u.items.push({t: u.t + ' recap', ids: pick(ls.slice(half).concat(ls.slice(0, half)), 4), recap: true});
    } else if (ls.length >= 2) {
      u.items.push({t: u.t + ' recap', ids: pick(ls, 4), recap: true});
    }
    if ((ui + 1) % 3 === 0) {
      const group = units.slice(ui - 2, ui + 1).map(x => x.items.filter(it => !it.recap));
      // two from the oldest unit, one from each of the others
      const ids = [...pick(group[0], 2), ...pick(group[1], 1), ...pick(group[2], 1)];
      u.items.push({t: `Big recap: units ${ui - 1}–${ui + 1}`, ids, recap: true, big: true});
    }
  });
}

export type Lesson = Item & {unit: number};
export const LESSONS = {
  kids: UNITS.kids.flatMap((u, ui) => u.items.map(it => ({...it, unit: ui}))),
  adults: UNITS.adults.flatMap((u, ui) => u.items.map(it => ({...it, unit: ui}))),
} as Record<"kids" | "adults", Lesson[]>;
