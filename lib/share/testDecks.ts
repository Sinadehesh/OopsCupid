import { post, type Deck } from "./kit";

/**
 * "TEST YOUR MAN" REELS: one short video per flagship test, two hooks each.
 * They invite her to take the test; nobody pretends to be a customer. The
 * items on screen are the quizzes' own questions, in plain words, and the
 * end screen says what the free test gives. Used by the daily reels
 * (scripts/reels/make-reels.ts) and served as slides like any deck.
 */

const AVOIDANT = [
  "Silent for days after a great date, then “hey stranger 👀”",
  "Makes a lovely plan, then cancels as the day gets close",
  "Only texts at 10:30 PM: “wyd”",
  "Goes quietest right after you get close",
  "“I don't want to ruin it with labels”",
  "Has never said out loud what he wants",
];

const CHEATING = [
  "His phone goes everywhere with him, even the bathroom",
  "New passcode, no clear reason",
  "Suddenly “working late” a lot more",
  "Defensive when you ask what time he'll be home",
  "Calls you crazy or paranoid for asking",
  "Showers the second he walks in",
];

const MANIPULATION = [
  "Uses sudden anger to make you back down",
  "Goes silent until you apologise for something you didn't do",
  "Makes it harder to see your friends",
  "Needs to know where you are, all the time",
  "Makes you feel like you're the crazy one",
  "Takes control of the money",
];

const STYLES = [
  { emoji: "💖", title: "Secure", line: "Close or apart, you feel fine, and you can ask for what you need." },
  { emoji: "😰", title: "Anxious", line: "Distance sets off an alarm, and you work hard to close the gap." },
  { emoji: "🧊", title: "Avoidant", line: "Independence feels safest. Closeness can feel like pressure." },
  { emoji: "🌀", title: "Fearful-avoidant", line: "You want closeness and fear it, so you move towards people, then away." },
];

const list = (lines: string[]) => [
  { kind: "list" as const, heading: "1/2", lines: lines.slice(0, 3) },
  { kind: "list" as const, heading: "2/2", lines: lines.slice(3, 6) },
];

export const TEST_DECKS: Deck[] = [
  {
    slug: "test-avoidant-1",
    url: "https://www.oopscupid.com/is-he-avoidant",
    title: "Is he avoidant, or just not interested?",
    emoji: "🥶",
    bg: "#BDE3FF",
    slides: [
      { kind: "hook", emoji: "🥶", title: "I beg you, check this before you text him again", sub: "How many does he do? Count them 👇" },
      ...list(AVOIDANT),
      { kind: "end", title: "Avoidant, or just not interested?", sub: "The free test tells you which. Result on screen, no sign-up:", cta: "oopscupid.com/avoidant" },
    ],
    ...post(
      {
        hook: "I beg you, check this before you text him again 🥶",
        people: "If he's warm one day and gone the next",
        cta: "count how many he does and comment your number 👇",
        product: "Take the \"Is he avoidant?\" test",
        place: "oopscupid.com/avoidant",
        process: "12 everyday moments, about 3 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#avoidant #situationship #datingadvice #relationshiptok"
    ),
  },
  {
    slug: "test-avoidant-2",
    url: "https://www.oopscupid.com/is-he-avoidant",
    title: "Is he avoidant, or just not interested?",
    emoji: "🥶",
    bg: "#C9B6FF",
    slides: [
      { kind: "hook", emoji: "🤔", title: "Think he's avoidant? Check he's even interested first", sub: "Count the ones that sound like him 👇" },
      ...list([...AVOIDANT].reverse()),
      { kind: "end", title: "How many did he get?", sub: "The free test shows which it is. 3 minutes, no sign-up:", cta: "oopscupid.com/avoidant" },
    ],
    ...post(
      {
        hook: "Think he's avoidant? Check he's even interested first 🤔",
        people: "If you're in a talking stage and can't tell if he's avoidant or just not that into you",
        cta: "count the ones that sound like him 👇",
        product: "Take the \"Is he avoidant?\" test",
        place: "oopscupid.com/avoidant",
        process: "12 everyday moments, about 3 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#avoidantattachment #datingtips #relationshiptok #talkingstage"
    ),
  },
  {
    slug: "test-attachment-1",
    url: "https://www.oopscupid.com/attachment-style-quiz",
    title: "What's my attachment style?",
    emoji: "🧠",
    bg: "#FFE68A",
    slides: [
      { kind: "hook", emoji: "🧠", title: "Your attachment style explains why you keep doing this", sub: "Which one are you? 👇" },
      ...STYLES.map((s) => ({ kind: "type" as const, ...s })),
      { kind: "end", title: "Which one are you?", sub: "The free test shows your style, in 5 areas of your life:", cta: "oopscupid.com/attachment" },
    ],
    ...post(
      {
        hook: "Your attachment style explains why you keep doing this 🧠",
        people: "If you keep ending up in the same relationship pattern",
        cta: "comment which one you are 👇",
        product: "Take the attachment style test",
        place: "oopscupid.com/attachment",
        process: "92 questions, about 12 minutes, with your style in 5 areas of your life",
        price: "Free, result on screen, no sign-up",
      },
      "#attachmentstyle #anxiousattachment #avoidantattachment #relationshiptok"
    ),
  },
  {
    slug: "test-attachment-2",
    url: "https://www.oopscupid.com/attachment-style-quiz",
    title: "What's my attachment style?",
    emoji: "🧠",
    bg: "#B8F2D8",
    slides: [
      { kind: "hook", emoji: "🙈", title: "Before you blame him, find out your attachment style", sub: "One of these is you 👇" },
      ...[...STYLES].reverse().map((s) => ({ kind: "type" as const, ...s })),
      { kind: "end", title: "Be honest: which one?", sub: "Find out for free. Result on screen, no sign-up:", cta: "oopscupid.com/attachment" },
    ],
    ...post(
      {
        hook: "Before you blame him, find out your attachment style 🙈",
        people: "If every relationship ends the same way and you can't work out why",
        cta: "comment which one you are 👇",
        product: "Take the attachment style test",
        place: "oopscupid.com/attachment",
        process: "92 questions, about 12 minutes, with your style in 5 areas of your life",
        price: "Free, result on screen, no sign-up",
      },
      "#attachmentstyles #healing #datingadvice #relationshiptok"
    ),
  },
  {
    slug: "test-cheating-1",
    url: "https://www.oopscupid.com/is-he-cheating",
    title: "Is he cheating, or am I overthinking?",
    emoji: "🕵️‍♀️",
    bg: "#FFC9A8",
    slides: [
      { kind: "hook", emoji: "📱", title: "Before you go through his phone, do this first", sub: "Count the ones you've noticed 👇" },
      ...list(CHEATING),
      { kind: "end", title: "How many have you noticed?", sub: "The free test adds up what you've seen. No sign-up:", cta: "oopscupid.com/cheating" },
    ],
    ...post(
      {
        hook: "Before you go through his phone, do this first 📱",
        people: "If you've been tempted to check his phone",
        cta: "count the ones you've noticed and comment your number 👇",
        product: "Take the \"Is he cheating?\" test",
        place: "oopscupid.com/cheating",
        process: "100 questions, about 13 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#ishecheating #trustissues #relationshiptok #redflags"
    ),
  },
  {
    slug: "test-cheating-2",
    url: "https://www.oopscupid.com/is-he-cheating",
    title: "Is he cheating, or am I overthinking?",
    emoji: "🕵️‍♀️",
    bg: "#FFB3C7",
    slides: [
      { kind: "hook", emoji: "👀", title: "Your gut says something's off. Check these first", sub: "How many does he do? 👇" },
      ...list([...CHEATING].reverse()),
      { kind: "end", title: "Gut feeling or pattern?", sub: "The free test shows what you've seen, not what you fear:", cta: "oopscupid.com/cheating" },
    ],
    ...post(
      {
        hook: "Your gut says something's off. Check these first 👀",
        people: "If your gut keeps telling you something has changed",
        cta: "count how many he does 👇",
        product: "Take the \"Is he cheating?\" test",
        place: "oopscupid.com/cheating",
        process: "100 questions, about 13 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#cheating #overthinking #relationshiptok #redflags"
    ),
  },
  {
    slug: "test-manipulative-1",
    url: "https://www.oopscupid.com/is-he-manipulative",
    title: "Is he manipulating me?",
    emoji: "🚩",
    bg: "#FFD1E8",
    slides: [
      { kind: "hook", emoji: "🚩", title: "Test your man: how many of these does he do?", sub: "Be honest 👇" },
      ...list(MANIPULATION),
      { kind: "end", title: "How many did he get?", sub: "Free test, result on screen. Free support numbers inside if you need them:", cta: "oopscupid.com/manipulative" },
    ],
    ...post(
      {
        hook: "Test your man: how many of these does he do? 🚩",
        people: "If you always walk away from arguments feeling it was your fault",
        cta: "count how many he does, honestly 👇",
        product: "Take the \"Is he manipulative?\" test",
        place: "oopscupid.com/manipulative",
        process: "20 questions, about 4 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#manipulation #gaslighting #toxicrelationship #redflags"
    ),
  },
  {
    slug: "test-manipulative-2",
    url: "https://www.oopscupid.com/is-he-manipulative",
    title: "Is he manipulating me?",
    emoji: "🚩",
    bg: "#D9F99D",
    slides: [
      { kind: "hook", emoji: "😶", title: "If you always end up apologising, read this", sub: "Count the ones that sound familiar 👇" },
      ...list([...MANIPULATION].reverse()),
      { kind: "end", title: "Sound familiar?", sub: "Take the free test. Free support numbers inside if you need them:", cta: "oopscupid.com/manipulative" },
    ],
    ...post(
      {
        hook: "If you always end up apologising, read this 😶",
        people: "If you end up apologising even when you didn't start it",
        cta: "count the ones that sound familiar 👇",
        product: "Take the \"Is he manipulative?\" test",
        place: "oopscupid.com/manipulative",
        process: "20 questions, about 4 minutes",
        price: "Free, result on screen, no sign-up",
      },
      "#gaslighting #manipulation #relationshipadvice #redflags"
    ),
  },
];
