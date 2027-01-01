import { deckEnabled, soloGuide } from "@/lib/replies/solo";
import { priceOf } from "@/lib/pricing";
import { topics, quizTopic } from "@/lib/replies/catalogue";
import type { SixPs } from "./sixPs";

type Idea = {
  id: string;
  quiz: string;
  title: string;
  who: string;
  hook: string;
  prompt: string;
  answer: string;
  process: string;
  keywords: string;
  colour: string;
  gift?: boolean;
};

const ideas: Idea[] = [
  {
    id: "punchline", quiz: "is-my-friend-a-pick-me", title: "Is my friend a pick-me? The friendship quiz",
    who: "If your friend turns you into the joke whenever a guy walks in", hook: "Does her laugh change when he walks in?",
    prompt: "She tells your most embarrassing story. Again.", answer: topics.friends.line,
    process: "12 questions in about 2 minutes", keywords: "friendship advice, pick me girl, friendship quiz, what to text", colour: "#FFD1E6",
  },
  {
    id: "retriever", quiz: "golden-retriever-or-black-cat-boyfriend", title: "Golden retriever or black cat boyfriend?",
    who: "If you want a funny gift for your boyfriend", hook: "Golden retriever or black cat boyfriend?",
    prompt: "He says “I’m not even tired.”", answer: "You have about four minutes. Get him to a sofa.",
    process: "10 questions in about a minute", keywords: "boyfriend gift, golden retriever boyfriend, black cat boyfriend, couples quiz", colour: "#FFE68A", gift: true,
  },
  {
    id: "hey", quiz: "decode-his-text", title: "Can you decode his texts? Mixed signals quiz",
    who: "If you reread his texts looking for clues", hook: "Three weeks of silence. Then one word.",
    prompt: "hey", answer: topics.mixed.line,
    process: "12 messages in about 2 minutes", keywords: "mixed signals, dating texts, what to reply, texting games", colour: "#DBD1FF",
  },
  {
    id: "social-secretary", quiz: "am-i-the-mom-friend", title: "Are you the mum friend in your group chat?",
    who: "If your friends always ask you to book the table", hook: "Who plans your birthday dinner?",
    prompt: "You do. And somehow you’re also buying the cake.", answer: topics.plans.line,
    process: "12 quick taps in about 30 seconds", keywords: "mom friend, friendship quiz, group chat, friendship boundaries", colour: "#BEEDDF",
  },
  {
    id: "girlfriend", quiz: "what-kind-of-girlfriend-am-i", title: "What kind of girlfriend am I? Free personality quiz",
    who: "If you want to see your dating habits on paper", hook: "What would your girlfriend manual say?",
    prompt: "Golden retriever girlfriend", answer: "Power source? Your name lighting up her phone. Poker face? Not fitted.",
    process: "10 questions in about a minute", keywords: "girlfriend quiz, cute couple gifts, personality quiz", colour: "#FFCEB6", gift: true,
  },
  {
    id: "crush", quiz: "is-my-fwb-catching-feelings", title: "Is my FWB catching feelings? Free dating quiz",
    who: "If your casual date has started sending good morning texts", hook: "Is this still casual?",
    prompt: "What’s your type, anyway?", answer: topics.flirting.line,
    process: "16 quick taps in about 40 seconds", keywords: "catching feelings, dating quiz, flirty replies, situationship", colour: "#FFD4EB",
  },
  {
    id: "ketchup", quiz: "is-my-boyfriend-stupid", title: "Is he clueless or just playing dumb? Boyfriend quiz",
    who: "If your boyfriend needs help finding things in plain sight", hook: "He can fix a PC. Can he find the ketchup?",
    prompt: "“You’re just better at it.”", answer: "Suspicious. The same man can find a missing pixel on a screen.",
    process: "12 questions in about 2 minutes", keywords: "boyfriend quiz, funny couple gift, relationship humour", colour: "#C9E6FF", gift: true,
  },
  {
    id: "joke", quiz: "friend-or-frenemy", title: "Friend or frenemy? Can you spot the difference?",
    who: "If a friend keeps making digs and calling it banter", hook: "When does teasing stop being funny?",
    prompt: "“It was only a joke.”", answer: topics.limits.line,
    process: "12 situations in about 2 minutes", keywords: "frenemy, friendship boundaries, what to say, friendship quiz", colour: "#FFDFC3",
  },
  {
    id: "hoodie", quiz: "him-vs-your-ex", title: "Him vs your ex. Who would show up for you?",
    who: "If you keep comparing two people in your head", hook: "Your ex just texted. About a hoodie.",
    prompt: "Can I come over and get it?", answer: topics.exes.line,
    process: "16 quick guesses in about a minute", keywords: "text from an ex, what to reply, dating quiz, funny texts", colour: "#DAD2FF",
  },
  {
    id: "black-cat", quiz: "golden-retriever-or-black-cat-boyfriend", title: "Which of four boyfriend types are you dating?",
    who: "If your boyfriend shows affection in very specific ways", hook: "He hates parties. He saved you a seat.",
    prompt: "Black cat energy?", answer: "He won’t make a speech. He will quietly put your phone on charge.",
    process: "10 questions in about a minute", keywords: "black cat boyfriend, relationship quiz, boyfriend birthday gift", colour: "#FFE68A", gift: true,
  },
];

export const soloPins = ideas.map(idea => {
  const product = idea.gift ? "8-page printable Owner’s Manual" : deckEnabled ? "72 texts in the Reply Deck" : `guide “${soloGuide(idea.quiz)?.title}”`;
  const price = priceOf(idea.gift ? "ownersManual" : deckEnabled ? "replyDeck" : "guide");
  const place = `oopscupid.com/${idea.quiz}`;
  const ps: SixPs = {
    people: idea.who, hook: idea.hook, place, process: idea.process, product,
    price: `Free result. Optional ${product} for ${price}.`, cta: "take the free quiz",
  };
  const slug = `solo-${idea.id}`;
  const url = `https://www.${place}`;
  return {
    ...idea, slug, url, ps,
    link: `${url}?utm_source=pinterest&utm_medium=organic_social&utm_campaign=solo&utm_content=${slug}`,
    pinTitle: idea.title,
    pinDescription: `${ps.hook} ${ps.people}, ${ps.cta} at ${ps.place}. ${ps.process}. ${ps.price}`,
    pinKeywords: idea.keywords,
    offer: `Optional ${product} · ${price}`,
    badge: idea.gift ? "GIFT IDEA" : topics[quizTopic[idea.quiz]].label.toUpperCase(),
  };
});
export type SoloPin = (typeof soloPins)[number];
