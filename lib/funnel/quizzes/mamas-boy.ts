import { dollars } from "@/lib/pricing";
import type { Counts, QuizDefinition } from "../types";

// Quiz: "Is He a Mama's Boy… or Just Close to His Mom?" (/is-he-a-mamas-boy, Dec 7).
// Replaces the 40-second tap test at the same URL, which ranked on page 1 (position ~8,
// "signs of mama's boy quiz"). Same format as the four quizzes that get the site's clicks.
//
// Every question has the same three answer types:
//   A = mom comes first   (her opinion and needs win when they clash with yours; she's inside the couple)
//   B = still looked after (she still does things for him, and those jobs now land on you)
//   C = close, grown-up    (loves her, calls her, makes his own decisions with you)
//
// Being close to his mom is never scored as a problem. Only the two patterns are.
// Scoring mirrors avoidantResult(), and is unit-tested in tests/funnel/mamas-boy.test.ts:
//   mom-first ON when A >= 3, looked-after ON when B >= 3 (3 = the same sign in three scenarios)
//   neither ON -> "close"; one ON -> that one; both ON -> the one leading by 3+, else "both".

export const PATTERN_MIN = 3;
export const LEAD_MIN = 3;

export type MamasBoyResultId = "mom-first" | "looked-after" | "both" | "close";

export function mamasBoyResult(counts: Counts): MamasBoyResultId {
  const mumFirst = counts.A >= PATTERN_MIN;
  const lookedAfter = counts.B >= PATTERN_MIN;
  if (!mumFirst && !lookedAfter) return "close";
  if (!lookedAfter) return "mom-first";
  if (!mumFirst) return "looked-after";
  if (counts.A - counts.B >= LEAD_MIN) return "mom-first";
  if (counts.B - counts.A >= LEAD_MIN) return "looked-after";
  return "both";
}

const opts = (a: string, b: string, c: string) => [
  { key: "A" as const, text: a, points: 1 },
  { key: "B" as const, text: b, points: 1 },
  { key: "C" as const, text: c, points: 0 },
];

export const mamasBoyQuiz: QuizDefinition = {
  id: "is-he-a-mamas-boy",
  bucket: "relatable_pain",
  title: "Is He a Mama's Boy… or Just Close to His Mom?",
  shortName: "Is He a Mama's Boy?",
  subtitle:
    "12 real moments: the speakerphone at dinner, the ironed shirts she still drops off, Christmas that was “always at Mom's”. About 2 minutes to see whether she comes first, still looks after him, or neither, and what to do this week.",
  seo: {
    // Dec 8, 2026: Search Console showed "signs of mama's boy quiz" and "am i
    // mothering my boyfriend quiz"; the title and description now use those words.
    titleTag: "Is He a Mama's Boy? 12 Signs Quiz (Free, 2 Minutes)",
    metaDescription:
      "Is he a mama's boy, or just close to his mom? Are you mothering him too? 12 signs, from Sunday dinner to his laundry. Free result in 2 minutes, no sign-up.",
  },
  introBadge: "12 real moments · about 2 min · free result",
  introNote:
    "Loving his mom is never counted against him. This reads two specific patterns in what you've seen: whether she comes first when you disagree, and whether her old jobs now land on you. It's not a diagnosis of him, or of her.",
  startLabel: "Start: Q1 is a normal weekday evening →",
  basis:
    "Informed by family-systems research on “differentiation” (Murray Bowen's idea that healthy adults stay close to their family while still making their own decisions) and by couples therapists' work on in-laws: the question is never how much he loves his mom, but whether the two of you come first when it matters. This quiz scores two different things separately: whether she comes first when you disagree, and whether she still looks after him in ways that now land on you.",
  scoring: "points",
  resolveResult: (counts) => mamasBoyResult(counts),
  scoreText: { template: "{A} mom-first · {B} looked-after · {C} grown-up", barLetter: "A" },
  patternNames: { A: "Mom comes first", B: "Still looked after", C: "Close, grown-up" },
  tellPriority: [9, 12, 8, 7, 4, 1, 5, 2, 10, 3, 6, 11],
  tellPriorityByLetter: { B: [2, 1, 10, 5, 3, 6, 11, 4, 7, 8, 9, 12] },
  shareMode: "self",
  dimensions: [
    {
      id: "everyday",
      name: "Everyday life",
      verdicts: {
        A: "She's woven into your everyday: on speakerphone at dinner, checking in on you, part of plans that should be yours. Close is fine. This is crowded.",
        B: "His life still runs on her: the shirts, the tupperware, the reminders. He's never had to do it, and the job is quietly moving to you.",
        C: "She's part of his life, not his household. Regular calls, regular visits, and the day-to-day is his.",
      },
    },
    {
      id: "decisions",
      name: "Big decisions",
      verdicts: {
        A: "Her opinion carries the casting vote on holidays, homes and money. You find out what's been decided rather than deciding it together.",
        B: "He's never had to plan the big things, because she always did. Now he waits for someone else to, and that someone is you.",
        C: "The two of you decide, then tell her. She's welcome to an opinion, not a vote.",
      },
    },
    {
      id: "conflict",
      name: "When you and she disagree",
      verdicts: {
        A: "When it's you or her, it's her: he smooths it over, tells her about your fights, or can't say no. That's the pattern that matters most, and it's his to fix.",
        B: "He doesn't take a side so much as retreat to where he's looked after. The friction stays with you.",
        C: "He backs the two of you, kindly. He can disagree with his mom and still love her, which is exactly the skill you need.",
      },
    },
    {
      id: "you",
      name: "Where you stand",
      verdicts: {
        A: "You're measured against her way of doing things, and her plans come before yours. You're not auditioning for a role she already has.",
        B: "He expects to be looked after the way she looked after him. That's not a partnership, it's a handover.",
        C: "You're his partner, not her replacement. He does his share and makes his own plans with you.",
      },
    },
  ],
  questions: [
    {
      id: 1,
      dimension: "everyday",
      prompt: "A normal weekday evening at yours. Where's his mom?",
      options: opts(
        "On speakerphone over dinner, weighing in on your weekend plans.",
        "Dropping off his ironed shirts and a week of labeled tupperware.",
        "At home, probably. He'll call her on Sunday, like most weeks.",
      ),
    },
    {
      id: 2,
      dimension: "everyday",
      prompt: "His dentist, his car insurance, his passport renewal. Who sorts them?",
      options: opts(
        "He does whatever his mom thinks is best, after checking with her.",
        "His mom still books them, and texts him a reminder the day before.",
        "He does. Sometimes a bit late, but they're his to do, and he does them.",
      ),
    },
    {
      id: 3,
      dimension: "everyday",
      prompt: "He's in bed with a bad cold. What happens?",
      options: opts(
        "His mom calls you to check you're ‘looking after him properly’.",
        "He goes to his mom's for the weekend to be fussed over, soup and all.",
        "He takes something, rests, and tells his mom he's fine when she calls.",
      ),
    },
    {
      id: 4,
      dimension: "decisions",
      prompt: "You two are deciding where to spend Christmas.",
      options: opts(
        "Nothing to decide. It's at his mom's, it's always been at his mom's.",
        "He's never planned a Christmas. His mom always did, and now you do.",
        "You talk it through and split it fairly, even if his mom is a bit sad.",
      ),
    },
    {
      id: 5,
      dimension: "decisions",
      prompt: "You're looking for a apartment together.",
      options: opts(
        "His mom has views on the area, the apartment and your budget. He listens.",
        "His mom finds the listings and books the viewings. He just turns up.",
        "You choose it together, and he tells her once it's all signed.",
      ),
    },
    {
      id: 6,
      dimension: "decisions",
      prompt: "When it comes to money…",
      options: opts(
        "His mom knows more about your finances than your best friend does.",
        "His mom still pays his phone bill, ‘because it's just easier’.",
        "Money talks happen between you two, and stay between you two.",
      ),
    },
    {
      id: 7,
      dimension: "conflict",
      prompt: "At Sunday dinner, his mom makes a little dig about your cooking.",
      options: opts(
        "He laughs along, then tells you later she ‘didn't mean anything’.",
        "He asks her to make his favorite next time, ‘since hers is the best’.",
        "He says he loves what you make, and kindly changes the subject.",
      ),
    },
    {
      id: 8,
      dimension: "conflict",
      prompt: "You two have a real fight. Who hears about it?",
      options: opts(
        "His mom, the same evening, and her verdict gets passed back to you.",
        "Nobody, but he sleeps at his mom's and comes home with leftovers.",
        "Nobody. You sort it out between the two of you, even if it takes a day.",
      ),
    },
    {
      id: 9,
      dimension: "conflict",
      prompt: "You ask him to tell his mom not to let herself in with her key.",
      options: opts(
        "‘I can't say that to her.’ So she still lets herself in.",
        "He doesn't see the problem: she's only bringing food and his laundry.",
        "He tells her himself, kindly, and asks her to text first.",
      ),
    },
    {
      id: 10,
      dimension: "you",
      prompt: "The way you cook, clean or fold the towels…",
      options: opts(
        "‘My mom does it differently’, said like there's a right way: hers.",
        "He expects it done for him, exactly the way his mom used to do it.",
        "He does his share and genuinely doesn't care how towels get folded.",
      ),
    },
    {
      id: 11,
      dimension: "you",
      prompt: "His birthday. Whose plan wins?",
      options: opts(
        "His mom's. She booked the family dinner before you could even ask.",
        "Yours. He's never planned one: his mom always did, and now you do.",
        "His own. He says what he'd like, and you both make room for family.",
      ),
    },
    {
      id: 12,
      dimension: "you",
      prompt: "You and his mom disagree about something big, like a wedding or a baby's name.",
      options: opts(
        "He quietly goes with her, then asks you to ‘just keep the peace’.",
        "He hopes it sorts itself out, which in practice means you sort it.",
        "He talks to you first, you decide together, then you tell her as a team.",
      ),
    },
  ],
  milestones: {
    4: "3 down, 9 to go. Next: Christmas. Brace yourself.",
    7: "Past halfway. This one's about Sunday dinner.",
    10: "Last 3. Your answers stay on your phone, so be honest.",
  },
  results: [
    {
      id: "mom-first",
      bumpPreview: ["key", "dig", "she-means-well"],
      title: "Mom Comes First",
      label: "Her Side, Every Time",
      blurb:
        "He loves you. He also hasn't worked out that he's allowed to disagree with his mom. In your answers, when it's you or her, it's her, and you're starting to feel like a guest in your own relationship.",
      summary:
        "Your answers show his mom's opinions and needs winning when they clash with yours. That's a boundary problem, and it's his to fix, not yours.",
      teaser: "Where she comes first on each front, the answers behind it, and a calm 7-day plan to raise it without making it you against her.",
      paywallHeadline:
        "It was never about whether he loves his mom. It's whether he can choose you when it counts. See where your answers show it, and how to raise it without a war.",
      receiptLetters: ["A"],
      receiptIntro: "Your biggest tell",
      shareLine: "Turns out I'm dating a man and his mom. Package deal. 🫠",
    },
    {
      id: "looked-after",
      bumpPreview: ["laundry", "admin", "christmas"],
      title: "Still on Mom's Laundry Plan",
      label: "Never Had to Learn",
      blurb:
        "Not a villain. Just a grown man whose mom still irons his shirts, books his dentist and labels his leftovers. Sweet for him. Less sweet when the job quietly moves to you.",
      summary: "Your answers show him still looked after, and the jobs she used to do landing on you rather than on him.",
      teaser: "Which jobs moved from her to you, the answers that show it, and a 7-day plan to hand them back to him, not to her.",
      paywallHeadline:
        "You didn't sign up to be the replacement. See which of his jobs landed on you, and a calm 7-day plan to make them his.",
      receiptLetters: ["B"],
      receiptIntro: "Your biggest tell",
      shareLine: "His mom ironed his shirts for 30 years and apparently it's my turn now? 🧺",
    },
    {
      id: "both",
      bumpPreview: ["she-means-well", "laundry", "key"],
      title: "The Full Mommy Package",
      label: "Her Side and Her Laundry",
      blurb:
        "Some of it is that she still looks after him. Some of it is that she still comes first. Together you've ended up competing with her and covering for her at the same time, which is exhausting.",
      summary: "Your answers show both: his mom coming first when you disagree, and her old jobs landing on you.",
      teaser: "Which parts are loyalty and which are habit, and a 7-day plan that starts with the one that matters most.",
      paywallHeadline:
        "Competing with her and covering for her at the same time is exhausting. See which part is loyalty, which is habit, and the one conversation that helps most.",
      receiptLetters: ["A", "B"],
      receiptIntro: "The answer that says it all",
      shareLine: "Full mommy package: her side AND her laundry. 📦",
    },
    {
      id: "close",
      bumpPreview: ["christmas", "dig", "plans"],
      title: "Close to His Mom, Not Run by Her",
      label: "Green Flag Son",
      blurb:
        "He calls her, he loves her, he'd drive across town for her, and he still puts you first and does his own laundry. That's not a mama's boy. That's a man who was raised well.",
      summary: "Your answers show a man who's close to his mom and still makes his own decisions with you. No pattern to worry about.",
      teaser: "Where your answers show he's got the balance right, anything still worth watching, and a 7-day check-in to keep it that way.",
      paywallHeadline:
        "He passed. Want the receipts? See all 4 fronts, anything still worth a chat, and how to keep it this good when the big decisions come.",
      receiptLetters: ["C"],
      receiptIntro: "His best sign",
      shareLine: "Close to his mom, still picks me. Rare species. 🥹",
    },
  ],
  unlock: {
    id: "mamas-boy-scorecard",
    name: "The Mom-or-Me Scorecard",
    subtitle: "4 verdicts · your answers quoted back · 7 daily steps · a 10-point Day-7 check · 8 decoded lines",
    price: dollars("tactical"),
    bullets: [
      "Your verdict on all 4 fronts: everyday life, big decisions, when you and she disagree, and where you stand.",
      "Your receipts: every flagged answer quoted back, so you can say “here's the pattern” instead of “your mom again”.",
      "A calm 7-Day Plan: one step a day, what to watch for, and the one thing to say on Day 3, written out word for word. No ultimatums, no making him choose.",
      "The Day-7 Check: 10 yes-or-no questions about what actually changed this week, not what he promised.",
      "The “What His Reaction Means” Decoder: 8 things he might say when you raise it, from “You just don't like her” to “She means well”, what each tells you, and one calm reply.",
      "Plus one tool picked for your result: Boundary Lines He Can Use, the Hand-It-Back List, or the Keep-It-Good Check-In.",
    ],
  },
  orderBump: {
    id: "mom-scripts",
    name: "The “That's Just How She Is” Script Pack",
    subtitle: "12 situations, a calm line and a firmer one each",
    price: dollars("tacticalScripts"),
    pitch:
      "12 word-for-word lines for the key, the dig at Sunday dinner, Christmas, “She means well”, “You're overreacting” and more. Each has a calm version, plus a firmer one for when it happens again. Includes three lines he can use with his mom.",
    bullets: [
      "12 word-for-word lines: a calm version, plus a firmer one for the second time",
      "For the key, the dig at Sunday dinner, Christmas, “she means well”, “you're overreacting” and her old jobs landing on you",
      "Plus three lines he can say to his mom himself, kindly",
    ],
  },
  // Paid content is served by /api/funnel/content after an entitlement check: lib/funnel/paid.ts.
  shareText:
    "Took the “is he a mama's boy” quiz 👩‍👦 Got: {title} ({label}). {shareLine}\n\nTake it about yours 👉 {url}",
  faq: [
    {
      q: "Is he a mama's boy, or just close to his mom?",
      a: "Closeness isn't the problem. Plenty of men call their mom every day and are brilliant partners. Two patterns are worth noticing: whether she comes first when her wishes clash with yours (her plans win, she hears about your fights, he can't say no), and whether she still looks after him in ways that now land on you (his laundry, his appointments, his Christmas). This quiz scores the two separately, because they need different conversations.",
    },
    {
      q: "What are the signs of a mama's boy?",
      a: "The ones that matter are about choices, not phone calls: her opinion deciding holidays, homes or money; private things between you two reaching her; him being unable to tell her no; her old jobs (his laundry, his admin) moving to you rather than to him; and you being compared to how she does things. One of these on its own is ordinary family life. Several, repeatedly, is a pattern.",
    },
    {
      q: "Is it a red flag if he calls his mom every day?",
      a: "Not on its own. How often he calls tells you about their relationship, not about yours. What matters is what happens when your needs and hers pull in different directions, and whether decisions about your life are made by the two of you. A daily call from a man who backs you at Sunday dinner is a green flag.",
    },
    {
      q: "How do I talk to him about his mom without starting a fight?",
      a: "Make it about the two of you, not about her. “I love that you're close to your mom. I need us to make our decisions together first” lands far better than “your mom is too involved”. Pick a calm moment, name one specific example, and ask for one specific change. Then watch what he does in the next week, not just what he says.",
    },
    {
      q: "Can a mama's boy change?",
      a: "Yes, if he wants to. Learning to disagree kindly with a parent is a skill, and plenty of people learn it in their twenties and thirties, often with help from a partner or a therapist. The sign to watch is small changes after you raise it: a text first instead of a key, a Christmas plan made with you. If nothing changes after a calm, clear conversation, that tells you something too.",
    },
    {
      q: "Is this quiz a diagnosis?",
      a: "No. It's 12 everyday scenarios, scored on two separate patterns. It reads what you've seen, which is useful, but it can't know what he or his mom think or feel, and it can't diagnose anyone. For fun and self-reflection. If family pressure is affecting your wellbeing, a couples therapist is a good next step.",
    },
  ],
  related: {
    title: "Is My Boyfriend Dumb… or Just Playing Dumb?",
    href: "/is-my-boyfriend-stupid",
    cta: "Does he also “not know how” to load the dishwasher? Next quiz.",
  },
};
