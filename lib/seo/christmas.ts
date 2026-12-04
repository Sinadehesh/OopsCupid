/**
 * CHRISTMAS PAGES (Dec 4, 2026): search pages for what people type in
 * December ("message to boyfriend for christmas", "christmas letter to my
 * boyfriend", "free christmas gifts for my boyfriend", "free personalized
 * christmas gift"), each useful on its own and each leading to the free
 * gift quiz (/gift-quiz) or the free letter builder.
 *
 * Addresses and search titles use the US spelling people type
 * ("personalized"); the page text keeps the site's British spelling.
 * Every message and letter here is original.
 */

export type Who = "boyfriend" | "girlfriend";

const WORDS: Record<Who, Record<string, string>> = {
  boyfriend: { p: "boyfriend", them: "him", they: "he", their: "his", cute: "handsome", They: "He", Their: "His", man: "man" },
  girlfriend: { p: "girlfriend", them: "her", they: "she", their: "her", cute: "beautiful", They: "She", Their: "Her", man: "woman" },
};

/** "{p}" → "boyfriend", "{them}" → "her" and so on. */
export function fill(text: string, who: Who): string {
  return text.replace(/\{(\w+)\}/g, (m, k) => WORDS[who][k] ?? m);
}

export interface MessageGroup {
  id: string;
  title: string;
  intro: string;
  messages: string[];
}

const SHARED_GROUPS: MessageGroup[] = [
  {
    id: "short",
    title: "Short Christmas texts for your {p}",
    intro: "For a quick text on Christmas morning, or under a photo of the two of you.",
    messages: [
      "Merry Christmas to my favourite person to be bored with, cosy with and everything in between 🎄",
      "All I wanted for Christmas was you, and look, I already have you. Lucky me 💝",
      "Merry Christmas, {cute}. You're the best thing this year gave me.",
      "Of all the lights this Christmas, you're still the brightest one in my day ✨",
      "Merry Christmas to the person who makes ordinary days feel like a holiday.",
      "You + me + Christmas = my favourite combination 🎁",
      "Happy Christmas, love. Thank you for being my home this year 🏡",
      "Sending you a hug the size of a Christmas tree 🎄 Merry Christmas, {p}.",
      "Merry Christmas! Today I'm grateful for snacks, fairy lights and you. Mostly you.",
      "My favourite thing about Christmas is waking up knowing you're mine. Merry Christmas ❤️",
    ],
  },
  {
    id: "sweet",
    title: "Sweet and romantic Christmas messages",
    intro: "When you want {them} to feel properly loved.",
    messages: [
      "This Christmas I keep thinking about how lucky I am. Not because of the presents or the food, but because I get to love you. Merry Christmas, my love.",
      "Every Christmas song makes sense now. I finally understand what all the fuss is about, and it's because of you.",
      "If I could wrap up one thing and give it to you, it would be the way you make me feel: safe, seen and happy. Merry Christmas.",
      "You are the warmest part of my winter. Thank you for every little thing you do that you think I don't notice. I notice. Merry Christmas.",
      "I don't need a perfect Christmas. I just need you next to me, in your worst jumper, laughing at my terrible jokes.",
      "Merry Christmas to the one who turned my \"someday\" into \"right now\". I love you more every year.",
      "This year had its hard days, and you were in every good one. Merry Christmas, my favourite person.",
      "My Christmas wish came true before December even started: it was you, choosing me, again and again.",
    ],
  },
  {
    id: "funny",
    title: "Funny Christmas messages",
    intro: "For a {p} who'd rather laugh than cry at a card.",
    messages: [
      "Merry Christmas! I got you something really special this year: me. No receipt, no returns 🎁",
      "You're the only person I'd share my Christmas chocolates with. Well, the ones I don't like. Merry Christmas 🍫",
      "Merry Christmas to my favourite human and my least favourite blanket thief.",
      "I'd fight anyone for the last roast potato. Except you. That's love. Merry Christmas.",
      "Merry Christmas! Thank you for laughing at all my jokes this year, even the bad ones. Especially the bad ones.",
      "Good news: you're on the nice list. Bad news: I wrote the list. Merry Christmas 😘",
      "Merry Christmas to the person who has watched me eat a whole tub of chocolates in one sitting and stayed anyway.",
      "Not to be dramatic, but you're better than every present under this tree. Combined. Merry Christmas!",
      "Roses are red, the tree's a bit wonky, I love you to bits, you festive little donkey 🫏",
      "I was going to get you something expensive, then I remembered you already have me. Merry Christmas, you lucky thing.",
    ],
  },
  {
    id: "card",
    title: "Christmas card messages for your {p}",
    intro: "A little longer, for writing inside a card.",
    messages: [
      "To my {p}, Merry Christmas. Thank you for this year: for the late-night chats, the cups of tea you made without being asked, and for making me laugh when I needed it most. Here's to many more Christmases together. All my love.",
      "Merry Christmas, my love. I hope this card finds you warm, full of food and a little bit sleepy. Thank you for being the best part of my year. I love you.",
      "Dear {p}, if this card had room for everything I'm grateful for, it would need to be the size of the tree. So I'll keep it short: thank you, I love you, Merry Christmas.",
      "Merry Christmas to the person who makes every season better. You're my favourite tradition.",
      "This Christmas, my wish is simple: more of us. More lazy mornings, more silly dances in the kitchen, more of you. Merry Christmas, my love.",
      "To my {p}: you're the kind of person people write songs about. Lucky for you, I can't sing, so here's a card instead. Merry Christmas!",
    ],
  },
  {
    id: "first",
    title: "For your first Christmas together",
    intro: "New relationship, first Christmas: warm without being too much.",
    messages: [
      "Happy first Christmas together! I hope it's the first of very many.",
      "Our first Christmas together, and I already know it's my favourite one.",
      "A year ago I didn't know you. This Christmas I can't imagine it without you. Merry Christmas, {p}.",
      "First Christmas, first of our traditions. Let's make them silly ones.",
      "I've been looking forward to this Christmas for weeks, and it's all because of you.",
      "Merry Christmas! Thank you for making this December the best one yet.",
    ],
  },
  {
    id: "distance",
    title: "Long-distance Christmas messages",
    intro: "When you can't be in the same room this year.",
    messages: [
      "The miles feel longer at Christmas, but my heart has never been closer to you. Merry Christmas, my love.",
      "Different time zones, same Christmas wish: you. Counting down until I can say it in person.",
      "I've saved you a place on the sofa and a space under the mistletoe. Hurry home. Merry Christmas.",
      "A video-call Christmas still counts, especially with you. I love you and I miss you.",
      "This year our Christmas is on a screen. Next year it's in the same room. Merry Christmas, {p}.",
      "Close your eyes: that's me hugging you. Merry Christmas from far away and right here.",
    ],
  },
  {
    id: "deep",
    title: "Deep Christmas messages",
    intro: "For when you want to say the thing you don't say often enough.",
    messages: [
      "I know this year wasn't easy. I want you to know I'm proud of you, I'm with you, and I'm not going anywhere. Merry Christmas.",
      "You make me want to be a better person, and you love me on the days I'm not. That's the best gift I've ever had.",
      "Christmas is about the people who feel like home. For me, that's you. It always will be.",
      "Thank you for loving all of me, even the parts I'm still working on. Merry Christmas, my love.",
      "If I could give you one thing this Christmas, it would be the chance to see yourself the way I see you.",
      "Some people spend their whole lives looking for what I found in you. I don't take it for granted. Merry Christmas.",
    ],
  },
];

const UNIQUE_GROUP: Record<Who, MessageGroup> = {
  boyfriend: {
    id: "says-nothing",
    title: "For a boyfriend who says he doesn't want anything",
    intro: "He always says \"don't get me anything\". Here's what to say instead.",
    messages: [
      "You said you didn't want anything this year. Lucky you: you get my undivided attention and the last mince pie.",
      "Merry Christmas to the man who \"doesn't need anything\" and then lights up at a new pair of socks.",
      "You never ask for much, so this year I'm giving you something you can't return: a whole day where you're in charge of the remote.",
      "To the boyfriend who looks after everyone: today it's your turn to be looked after. Merry Christmas.",
      "Merry Christmas to the man who carries all the shopping bags and still holds my hand. I see you, and I love you.",
      "You work so hard for everyone. This Christmas I hope you rest, eat too much and let yourself be spoiled.",
    ],
  },
  girlfriend: {
    id: "loves-christmas",
    title: "For a girlfriend who loves Christmas more than anyone",
    intro: "She had the tree up in November. These are for her.",
    messages: [
      "Merry Christmas to the girl who started playing Christmas songs in November. I pretended to hate it. I didn't.",
      "You decorate the tree, plan the films and make everything magical. This year, let me make it magical for you.",
      "To my girlfriend: you make every Christmas feel like the ones in the films. Thank you for the magic.",
      "Merry Christmas to the most beautiful person in every room, including this very messy living room.",
      "You give so much of yourself to everyone. Today I hope you feel how loved you are.",
      "Merry Christmas to the woman who makes me laugh, keeps me sane and steals my jumpers. They look better on you anyway.",
    ],
  },
};

export function messageGroups(who: Who): MessageGroup[] {
  const groups = [...SHARED_GROUPS];
  // A different running order on each page, with its own section near the top.
  groups.splice(who === "boyfriend" ? 2 : 1, 0, UNIQUE_GROUP[who]);
  if (who === "girlfriend") groups.reverse().unshift(...groups.splice(groups.findIndex((g) => g.id === "short"), 1));
  return groups.map((g) => ({ ...g, title: fill(g.title, who), intro: fill(g.intro, who), messages: g.messages.map((m) => fill(m, who)) }));
}

export function messageCount(who: Who): number {
  return messageGroups(who).reduce((n, g) => n + g.messages.length, 0);
}

export interface LetterTemplate {
  id: string;
  title: string;
  when: string;
  body: string;
}

const LETTERS: LetterTemplate[] = [
  {
    id: "sweet",
    title: "A sweet Christmas letter",
    when: "The classic: warm, simple and easy to make your own.",
    body:
      "Dear [{their} name],\n\nMerry Christmas, my love. I wanted to write you something you could keep, because a text disappears and this won't.\n\nThis year, my favourite moment with you was [a memory: the night we..., the trip to..., the day you...]. I think about it more than you'd guess.\n\nI love the way you [something small and specific: hum while you cook, always check I got home, make me laugh when I'm cross]. It's the little things, and you are full of them.\n\nNext year, I can't wait to [a plan or a wish]. Whatever it brings, I'm glad I get to spend it with you.\n\nMerry Christmas. I love you.\n\n[Your name]",
  },
  {
    id: "funny",
    title: "A funny Christmas letter",
    when: "For a {p} who'd tease you for anything too soppy.",
    body:
      "To my favourite [{p} / human / blanket thief],\n\nCongratulations. You have survived another year of me. As a reward, you have won this letter, which is worth more than any present because it can't be returned.\n\nThings I loved about you this year, in no particular order:\n1. [A funny habit of theirs]\n2. The time you [an embarrassing or silly moment]\n3. That you still [something you do that should annoy them, but doesn't]\n\nThings I'd like to see next year: more [something you love doing together], fewer [a running joke], and you, as often as possible.\n\nMerry Christmas. You're stuck with me.\n\n[Your name]",
  },
  {
    id: "deep",
    title: "A deep, heartfelt Christmas letter",
    when: "For a year that meant a lot, or when there's something you've never quite said.",
    body:
      "[{Their} name],\n\nI don't always say the big things out loud, so I'm writing them down.\n\nThis year [what this year was like for you: hard, busy, full of change]. Through all of it, you [what they did for you]. I noticed, and I'll remember it for a long time.\n\nYou make me feel [how you feel with them: safe, braver, more myself]. Before you, I didn't know a relationship could feel like that.\n\nI don't know everything next year will bring, but I know I want to face it with you. Thank you for loving me the way you do.\n\nMerry Christmas. All my love, always,\n\n[Your name]",
  },
  {
    id: "first",
    title: "A first-Christmas-together letter",
    when: "New relationship: warm and honest, without promising the moon.",
    body:
      "Hi [{their} name],\n\nOur first Christmas! I've been a bit too excited about it, if I'm honest.\n\nWhen we met [how or where you met], I didn't know you'd end up being the person I'd want to spend December with. Now I can't picture it any other way.\n\nMy favourite thing about you so far is [one thing]. My favourite thing about us is [one thing].\n\nI hope this is the first of a lot of Christmases. And I hope we start a terrible tradition, like [a silly idea], so we can blame this one forever.\n\nMerry Christmas,\n\n[Your name]",
  },
  {
    id: "distance",
    title: "A long-distance Christmas letter",
    when: "For when you can't be together this year.",
    body:
      "Dear [{their} name],\n\nI wish I could hand you this letter instead of [sending it, posting it, reading it on a call]. Being apart at Christmas is harder than I expected.\n\nWhen I miss you most, I think about [a memory of being together]. It gets me through.\n\nThis Christmas I'll be [what you'll be doing], and I'll be thinking of you the whole time. Next Christmas, I want us in the same room, [a plan for when you're together].\n\nCount the days with me. Merry Christmas, my love.\n\n[Your name]",
  },
];

export function letterTemplates(who: Who): LetterTemplate[] {
  const order = who === "boyfriend" ? LETTERS : [LETTERS[0], LETTERS[2], LETTERS[1], LETTERS[4], LETTERS[3]];
  return order.map((l) => ({ ...l, title: fill(l.title, who), when: fill(l.when, who), body: fill(l.body, who) }));
}

export interface GiftIdea {
  title: string;
  how: string;
  time: string;
  /** A free tool on this site that does it. */
  href?: string;
  cta?: string;
}

export function freeGiftIdeas(who: Who): { group: string; ideas: GiftIdea[] }[] {
  const g = (title: string, how: string, time: string, href?: string, cta?: string): GiftIdea => ({ title: fill(title, who), how: fill(how, who), time, href, cta });
  const letterHref = `/christmas-letter-to-${who}`;
  const specific: Record<Who, GiftIdea> = {
    boyfriend: g("Learn the thing he loves", "Spend an evening learning his favourite game, team or film series, then surprise him by joining in properly. It says \"I care about what you care about\" without a word.", "An evening"),
    girlfriend: g("Recreate her favourite Christmas film night", "Her film, her snacks, blankets, fairy lights and your phone face down. Plan it all so she doesn't lift a finger.", "An evening"),
  };
  return [
    {
      group: "Words",
      ideas: [
        g("A Christmas letter, written properly", "Not a text: a real letter about this year, what you love about {them} and what you're looking forward to. Use our free builder if you're stuck.", "20 minutes", letterHref, "Write the letter, free"),
        g("A quiz about you, as a present", "Answer ten festive questions about yourself, add a note, and send {them} a wrapped link to guess your answers, with your note at the end.", "2 minutes", "/gift-quiz", "Make the gift quiz, free"),
        g("\"Reasons I love you\" jar", "Write a reason on each slip of paper (aim for 25, one for every day of December) and fold them into a jar.", "1 hour"),
        g("Open-when letters", "A small bundle of envelopes: open when you're sad, when you miss me, when you can't sleep, when you've had a great day.", "1 hour"),
        g("Voice notes for the year ahead", "Record twelve short voice notes, one to open at the start of each month.", "30 minutes"),
      ],
    },
    {
      group: "Time",
      ideas: [
        g("Recreate your first date", "Same place, same order, or the closest you can manage at home. Bring the story of how you felt that day.", "An evening"),
        g("A day that's all {their} choice", "Breakfast, plans, films, food: {their} call all day, no grumbling allowed.", "A day"),
        g("A walk to see the Christmas lights", "Find the best-lit streets near you, bring hot chocolate in flasks and leave your phones in your pockets.", "2 hours"),
        g("Breakfast in bed on Christmas morning", "{Their} favourite breakfast, a card, and nowhere to be.", "30 minutes"),
        specific[who],
      ],
    },
    {
      group: "Made by you",
      ideas: [
        g("A love coupon book", "Handwritten coupons {they} can cash in: one lie-in, one \"you were right\", one back rub, one film of {their} choice, one dinner cooked by you.", "30 minutes"),
        g("A memory book from your camera roll", "Print your favourite photos of the year at a shop for pennies, or just pick twenty and write a line under each.", "1 to 2 hours"),
        g("Cook {their} favourite childhood meal", "Ask {their} family for the recipe if you can. It's one of the most thoughtful things you can put on a plate.", "An evening"),
        g("A playlist of your songs", "Every song that means something to the two of you, with a line about why each one made the list.", "30 minutes"),
        g("A hand-drawn map of your relationship", "Where you met, first date, first trip, the place you had the argument you laugh about now.", "1 hour"),
        g("A Christmas morning treasure hunt", "Five clues hidden around the home, each one a memory, leading to breakfast or a letter at the end.", "45 minutes"),
      ],
    },
    {
      group: "Digital",
      ideas: [
        g("A video of your year", "Twenty clips or photos from your phone, set to a song you both love. Every phone has a free editor built in.", "1 hour"),
        g("A bucket list for next year", "A shared note with twelve things to do together next year, one a month. Leave a few lines for {them} to add to.", "20 minutes"),
        g("\"Things I noticed about you this year\"", "A list of small, specific things only someone paying attention would notice. It lands harder than any present.", "20 minutes"),
        g("A terrible poem, read out loud", "The worse it rhymes, the better. Read it with a straight face.", "15 minutes"),
      ],
    },
  ];
}

export function giftCount(who: Who): number {
  return freeGiftIdeas(who).reduce((n, g) => n + g.ideas.length, 0);
}

export interface Faq {
  q: string;
  a: string;
}

export interface ChristmasPage {
  slug: string;
  kind: "messages" | "letter" | "gifts" | "hub";
  who?: Who;
  seoTitle: string;
  description: string;
  h1: string;
  /** The direct answer, first thing on the page. */
  answer: string;
  faq: Faq[];
  /** Search terms this page is written for, for the record. */
  terms: string[];
}

const both = (f: (who: Who) => ChristmasPage) => [f("boyfriend"), f("girlfriend")];

export const CHRISTMAS_PAGES: ChristmasPage[] = [
  ...both((who) => ({
    slug: `christmas-messages-for-${who}`,
    kind: "messages",
    who,
    seoTitle: `Christmas Messages for Your ${who === "boyfriend" ? "Boyfriend" : "Girlfriend"}: ${messageCount(who)} Sweet, Funny and Cute Ones`,
    description: fill(`${messageCount(who)} original Christmas messages for your {p}: short texts, sweet and romantic, funny, card messages, first Christmas and long distance. Tap to copy. Free.`, who),
    h1: fill("Christmas messages for your {p}", who),
    answer: fill("The best Christmas message for your {p} is short, specific and sounds like you: mention one real moment from this year and one thing you love about {them}. Below are ready-made messages to copy, from quick texts to card messages, and a free way to turn yours into a personal gift.", who),
    faq: [
      { q: fill("What should I text my {p} on Christmas morning?", who), a: fill("Something short and warm that only works for {them}: \"Merry Christmas, you're the best thing this year gave me\" plus one real detail, like a moment you loved together. Save the longer message for a card or letter.", who) },
      { q: fill("How do I write a meaningful Christmas message to my {p}?", who), a: "Pick one specific memory from this year, say what it meant to you, and end with what you're looking forward to together. Specific beats poetic every time." },
      { q: "Can I make it more personal for free?", a: fill("Yes. Make a free gift quiz about yourself with your message as the note {they}'ll read at the end, or use the free Christmas letter builder to turn your message into a full letter.", who) },
    ],
    terms: [`message to ${who} for christmas`, `christmas messages for ${who}`, `christmas text for my ${who}`, `christmas card message for ${who}`],
  })),
  ...both((who) => ({
    slug: `christmas-letter-to-${who}`,
    kind: "letter",
    who,
    seoTitle: `Christmas Letter to My ${who === "boyfriend" ? "Boyfriend" : "Girlfriend"}: Free Letter Builder + 5 Templates`,
    description: fill("Write a Christmas letter to your {p} in 5 minutes: a free builder writes it from your answers, plus 5 templates (sweet, funny, deep, long distance).", who),
    h1: fill("Christmas letter to my {p}", who),
    answer: fill("A good Christmas letter to your {p} does three things: remembers one real moment from this year, says something specific you love about {them}, and looks forward to next year together. Fill in the free builder below and it writes the letter for you, or copy one of the five templates.", who),
    faq: [
      { q: fill("How long should a Christmas letter to my {p} be?", who), a: "Between 150 and 300 words is plenty: long enough to feel considered, short enough to read in one go. One page, handwritten if you can." },
      { q: "What do I write if I'm not good with words?", a: "Be specific instead of poetic. \"I loved the night we got lost looking for the restaurant\" says more than any quote. The builder above turns your answers into a full letter." },
      { q: "Should I handwrite it or send it?", a: fill("Handwritten wins if you can give it in person. If not, send it as a message, or put a short version as the note inside a free gift quiz, so {they}'ll read it after guessing your answers.", who) },
    ],
    terms: [`christmas letter to my ${who}`, `christmas letter for ${who}`, `love letter to ${who} for christmas`],
  })),
  ...both((who) => ({
    slug: `free-christmas-gifts-for-${who}`,
    kind: "gifts",
    who,
    seoTitle: `Free Christmas Gifts for Your ${who === "boyfriend" ? "Boyfriend" : "Girlfriend"}: ${giftCount(who)} Ideas That Cost Nothing`,
    description: fill(`${giftCount(who)} free Christmas gifts for your {p} that mean more than anything you could buy: a letter, a quiz about you, time together, things you make.`, who),
    h1: fill("Free Christmas gifts for your {p}", who),
    answer: fill(`The best free Christmas gifts for your {p} cost time and thought instead of money: a proper letter, a quiz about you with a note at the end, a day that's all {their} choice, or something you make from your photos and memories. Here are ${giftCount(who)}, and two you can make in the next five minutes.`, who),
    faq: [
      { q: fill("What can I give my {p} for Christmas with no money?", who), a: fill("Your words, your time and something you make: a real letter, a free gift quiz about you, a love coupon book, a day planned around {them}, or a video of your year from your camera roll.", who) },
      { q: "Is a free gift enough for Christmas?", a: "A thoughtful free gift often means more than an expensive one, because it can only come from you. What matters is that it's specific to the two of you." },
      { q: "What's a free personalised gift I can make online?", a: "The gift quiz on this site: answer ten festive questions about yourself, add a note, and send a wrapped link. It's free, takes two minutes and needs no sign-up." },
    ],
    terms: [`free christmas gifts for my ${who}`, `free christmas gift ideas for ${who}`, `christmas gifts for ${who} with no money`],
  })),
  {
    slug: "free-personalized-christmas-gift",
    kind: "hub",
    seoTitle: "Free Personalized Christmas Gift You Can Make in 5 Minutes (No Sign-Up)",
    description: "Free personalised Christmas gifts you can make online in minutes: a quiz about you with your note at the end, or a letter written from your answers. No sign-up.",
    h1: "Free personalised Christmas gifts you can make in 5 minutes",
    answer: "A free personalised Christmas gift is one only you could give: a quiz about you that they unwrap, a letter about your year together, or a message that remembers something real. Below are three you can make online right now, free and without signing up.",
    faq: [
      { q: "Is the gift quiz really free?", a: "Yes. Making it, sending it and taking it are all free, with no sign-up and no app. Nothing is stored on our side: your answers and note travel inside the link." },
      { q: "Who can I send it to?", a: "Anyone: a partner, your bestie, your mum, your sister, a friend who lives far away. Send the same link to as many people as you like." },
      { q: "What's the best free Christmas gift for a partner?", a: "A letter about your year together, written from real memories. The free letter builder here turns your answers into one in a few minutes." },
    ],
    terms: ["free christmas gift", "free personalized christmas gift", "free personalised christmas gift", "free christmas gift online"],
  },
];

export function christmasPage(slug: string): ChristmasPage {
  const p = CHRISTMAS_PAGES.find((x) => x.slug === slug);
  if (!p) throw new Error(`No Christmas page "${slug}"`);
  return p;
}
