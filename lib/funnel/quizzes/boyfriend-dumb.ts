import type { Counts, QuizDefinition } from "../types";
import { makeCanOrWontProducts, type CanOrWontResultId } from "./can-or-wont-products";

// Quiz: "Is My Boyfriend Dumb… or Just Playing Dumb?" (/quiz/is-my-boyfriend-dumb)
// A = "can, but won't", B = "genuinely can't" (golden retriever), C = "did it". Four results, picked by resolveCanOrWont.
// Option order is shuffled per visitor by the engine, so every option stands alone and A/B/C are similar in length.

const opts = (a: string, b: string, c: string) => [
  { key: "A" as const, text: a, points: 2 },
  { key: "B" as const, text: b, points: 1 },
  { key: "C" as const, text: c, points: 0 },
];

/**
 * Result rule for both Can't-or-Won't editions (boyfriend and girlfriend). Answer counts only, no weights.
 * A = "can, but won't" answers, B = "genuinely can't", C = "did it"; A + B + C = 12. Checked in this order:
 *
 *   1. competent         C >= 6 AND C is strictly the most-picked letter AND A <= 3 (at most 3 "won't" answers).
 *   2. weaponized        A >= 2 × B AND A > C   ("won't" at least doubles "can't" and beats "did it" outright).
 *   3. golden-retriever  B >= 2 × A AND B >= C  ("can't" at least doubles "won't" and is at least level with "did it").
 *   4. selective         everything else ("Sweet But Selective").
 *
 * What that means in practice (every line is unit-tested in tests/boyfriend-girlfriend.test.ts):
 *   - Any tie for first that involves A goes to selective: A=B (6A/6B), A=C (6A/6C, 5A/2B/5C) and 4-4-4.
 *   - Close A/B splits, where neither letter reaches double the other, go to selective: 6A/5B/1C, 7A/4B/1C, 3A/5B/4C.
 *   - B/C ties (6B/6C, 5B/5C/2A) go to golden-retriever, the milder reading, never to a "won't" result.
 *   - C leading with fewer than 6 (5C/4A/3B) is not a Keeper: 7 of 12 answers were flags.
 *   - C leading with 4 or 5 "won't" answers (4A/2B/6C, 5A/1B/6C, 5A/0B/7C) is not a Keeper either: "False alarm,
 *     keep him" would contradict a third of her answers. Those go to selective (capable, but some jobs bounce back).
 *   - weaponized needs A to be the single most-picked letter, so a tie never produces the harshest verdict.
 *   - selective always has at least 3 A answers, so its "won't" receipt line always exists.
 */
export function resolveCanOrWont(counts: Counts): CanOrWontResultId {
  const { A, B, C } = counts;
  if (C >= 6 && C > A && C > B && A <= 3) return "competent";
  if (A >= 2 * B && A > C) return "weaponized";
  if (B >= 2 * A && B >= C) return "golden-retriever";
  return "selective";
}

const products = makeCanOrWontProducts({ he: "he", him: "him", his: "his", himself: "himself", partner: "boyfriend" });

export const boyfriendDumbQuiz: QuizDefinition = {
  id: "is-my-boyfriend-dumb",
  title: "Is My Boyfriend Dumb… or Just Playing Dumb?",
  subtitle:
    "12 painfully familiar moments, from the ketchup he “can't find” to “just tell me what to do.” Find out if he truly can't, or just won't.",
  basis:
    "Built on the difference between strategic (“weaponized”) incompetence, where a job done badly gets handed back, and genuine trouble with planning and remembering, which shows up everywhere, not just at home. The deciding question, how someone responds once the cost is clear, follows Laura Danger's Psychology Today column (2026); the “planning nobody sees” draws on sociologist Allison Daminger's research on cognitive labor.",
  seo: {
    titleTag: "Is My Boyfriend Dumb or Just Clueless? Free 2-Minute Quiz",
    metaDescription:
      "Is my boyfriend dumb, stupid or just clueless, or is he playing dumb? 12 painfully familiar moments, from the ketchup to “just tell me what to do.” Free.",
  },
  shortName: "Is My Boyfriend Dumb?",
  introBadge: "12 moments · about 2 min · free result",
  introNote:
    "Fair to him: every question has a “genuinely can't” answer, and a tie never gets the harshest verdict. We're not asking if he's stupid. We're asking what happens after you point it out.",
  startLabel: "Start: question 1 is the ketchup one →",
  milestones: {
    4: "3 down, 9 to go. Next up: the cheese incident.",
    7: "Past halfway. This one's the big tell.",
    10: "Last 3. Your answers stay on your phone, so be honest.",
  },
  scoring: "dominant",
  resolveResult: resolveCanOrWont,
  scoreText: { template: "{A} won't · {B} can't · {C} did it", barLetter: "A" },
  // Q7 (reaction once the cost is clear) is the single strongest tell, then the exact lines he says.
  tellPriority: [7, 11, 12, 3, 5, 10, 6, 2, 1, 4, 9, 8],
  // "Can't" receipts quote the funniest chaos first; "won't" receipts keep the impact question first.
  tellPriorityByLetter: { B: [4, 2, 8, 9, 5, 1, 6, 10, 3, 11, 12, 7] },
  shareMode: "self",
  shareText:
    "I took the “Is My Boyfriend Dumb?” quiz. Verdict: {title} ({label}). Score: {score}. {shareLine} The ketchup question is personal. Take it about yours: {url}",
  patternNames: { A: "Can, but won't", B: "Golden retriever chaos", C: "Just does it" },
  dimensions: [
    {
      id: "errands",
      name: "Errands",
      verdicts: {
        A: "In your answers, errands boomerang back to you as calls, photos and questions. Sending him costs you more than going yourself, so you've stopped asking.",
        B: "Genuine chaos with good intentions: wrong cheese, right heart. He tries; he just needs a list to do the remembering.",
        C: "He finds the ketchup, buys the right thing and handles the sick-day shift. No live video support required.",
      },
    },
    {
      id: "housework",
      name: "Housework",
      verdicts: {
        A: "Half-done is how a job gets handed back: you quietly redo it, it's officially yours again, and the loop has worked one more time.",
        B: "Real effort, wrong target: two hours on the grout, zero on the dishes. He needs a finish line, not a lecture.",
        C: "When he cleans, it's actually clean, and it stays his job.",
      },
    },
    {
      id: "planning",
      name: "The planning nobody sees",
      verdicts: {
        A: "He remembers what matters to him and forgets what runs the household. The dates, the bookings and his own admin live in your head.",
        B: "Dates and appointments genuinely fall out of his head, his own included. Sweet, but it makes you his calendar.",
        C: "He carries his share of the thinking, not just the doing. That's rarer than it should be.",
      },
    },
    {
      id: "pushback",
      name: "When you point it out",
      verdicts: {
        A: "When you name the cost or hand a job over, it comes straight back to you. Of everything in this quiz, that reaction is the clearest tell.",
        B: "He's sorry and means it, then does it again. The will is there; the follow-through isn't. Systems, not speeches.",
        C: "Tell him once and he changes it. That's the whole difference between can't-or-won't and a partner.",
      },
    },
  ],
  questions: [
    {
      id: 1,
      dimension: "errands",
      prompt: "He opens the fridge and yells, “Where's the ketchup?!” It is, of course, right there.",
      options: opts(
        "Middle shelf, eye level. He didn't move one jar before calling for backup.",
        "He's checking the cupboard. He isn't fully sure ketchup goes in the fridge.",
        "Before you can answer, he moves the milk, finds it and yells ‘never mind!’",
      ),
    },
    {
      id: 2,
      dimension: "housework",
      prompt: "He “did the dishes.” You open the dishwasher.",
      options: opts(
        "Bowls face-up in gray water. You redid it, and now it's somehow ‘your thing.’",
        "Loaded like a Tetris champion. Never switched on. That was two days ago.",
        "Loaded properly, actually run, and the clean stuff is even put away.",
      ),
    },
    {
      id: 3,
      dimension: "planning",
      prompt: "He can recite his fantasy team's stats from 2019. Your mom's birthday?",
      options: opts(
        "‘You know I'm bad with dates.’ He has never once missed a fantasy draft.",
        "He forgets his own mom's birthday too. And his PIN. Twice this month.",
        "It's in his calendar with a reminder, and he even picks out the card.",
      ),
    },
    {
      id: 4,
      dimension: "errands",
      prompt: "You text him: “Can you grab shredded mozzarella on the way home?”",
      options: opts(
        "Four calls from the dairy aisle, six blurry photos, and he brings ricotta.",
        "No cheese. One watermelon, three candles and the proudest face you've seen.",
        "Shredded mozzarella, the brand you like, and not one single phone call.",
      ),
    },
    {
      id: 5,
      dimension: "housework",
      prompt: "Your favorite sweater ends up in his laundry load.",
      options: opts(
        "It comes out doll-sized. ‘I'm just bad at laundry.’ He hasn't been asked since.",
        "One red sock got in. Everything's pink, and he's genuinely devastated about it.",
        "He checks the label, or leaves it out because he isn't sure. Sweater survives.",
      ),
    },
    {
      id: 6,
      dimension: "planning",
      prompt: "You're planning a weekend away together.",
      options: opts(
        "‘Whatever you want, babe!’ to every question. Then he has notes on the hotel.",
        "He excitedly books a non-refundable cabin before checking you're both free.",
        "He takes half the list, the hotel or the travel, and actually books his half.",
      ),
    },
    {
      id: 7,
      dimension: "pushback",
      prompt: "You calmly tell him his shortcut cost you an afternoon of fixing it.",
      options: opts(
        "He shrugs and says, ‘If you don't like how I do it, do it yourself.’",
        "He's genuinely sorry. Next week, he does the exact same thing again.",
        "He says sorry, asks what went wrong, and does it differently next time.",
      ),
    },
    {
      id: 8,
      dimension: "errands",
      prompt: "You're in bed with a fever and ask him to handle dinner and the pharmacy.",
      options: opts(
        "Nine texts: what to order, where the thermometer is, can he still hit the gym?",
        "He brings Gatorade, three soups and children's cough syrup. Effort: 10/10.",
        "Dinner's handled, meds are on the nightstand, and you actually get to sleep.",
      ),
    },
    {
      id: 9,
      dimension: "housework",
      prompt: "He says he “cleaned the kitchen.”",
      options: opts(
        "One square foot of counter is wiped. The sink, stove and trash are still yours.",
        "He scrubbed the grout with a toothbrush for two hours. The dishes are untouched.",
        "Counters, sink and stove are actually clean, and he even took the trash out.",
      ),
    },
    {
      id: 10,
      dimension: "planning",
      prompt: "His own dentist appointment is tomorrow. Whose job is it to remember?",
      options: opts(
        "He misses it. Then, somehow, it's on you: ‘Why didn't you remind me?’",
        "He shows up a day early, sincerely confused, and rebooks for the wrong week.",
        "His job. It's in his phone, he goes, and you hear about it afterwards.",
      ),
    },
    {
      id: 11,
      dimension: "pushback",
      prompt: "You point out you've done the grocery shopping for a year and ask him to take it over.",
      options: opts(
        "‘But you're just better at it.’ Somehow the groceries are still yours.",
        "‘Yes! Love that!’ He's forgotten the whole conversation by Thursday.",
        "He asks what you usually get, and from then on it's simply his job.",
      ),
    },
    {
      id: 12,
      dimension: "pushback",
      prompt: "You walk him through paying one of the shared bills online. Once.",
      options: opts(
        "Next month: ‘Just tell me what to do.’ And the month after. And after that.",
        "He nods like it's a NASA briefing, then forgets half of it by Tuesday.",
        "He says ‘got it,’ and next month it's paid before you even think of it.",
      ),
    },
  ],
  results: [
    {
      id: "weaponized",
      key: "A",
      title: "Certified Weaponized Incompetence",
      label: "Selectively Helpless",
      blurb: "He's not dumb. But in your answers, being ‘bad at it’ keeps working out great for him, and terribly for you.",
      summary:
        "Your answers show help that stops exactly where it would take work off your plate: a pattern you can test, not a verdict on who he is.",
      teaser: "Where it's “won't” on each front, with your answers quoted back, and the 7-day plan that hands it back without a fight.",
      paywallHeadline:
        "He runs spreadsheets at work. So why can't he find the ketchup? See exactly where it's “won't,” and how to hand it back without starting a fight.",
      receiptLetters: ["A"],
      receiptIntro: "Your biggest tell",
      shareLine: "Turns out I'm his unpaid project manager.",
    },
    {
      id: "golden-retriever",
      key: "B",
      title: "Pure Golden Retriever Brain",
      label: "Zero Thoughts, All Heart",
      blurb: "Zero malice, zero thoughts, 100% vibes. He's not running a scam. He genuinely doesn't know where the cheese went either.",
      summary:
        "Your answers show real chaos, not strategy: he's like this everywhere, and he's trying. The catch: you've quietly become his calendar, his memory and his backup brain.",
      teaser: "Which jobs his brain drops on each front, and the 7-day plan that moves the remembering out of your head.",
      paywallHeadline:
        "He's not scamming you. But you've become his calendar, his memory and his backup brain. See which jobs his brain drops, and how to stop catching them.",
      receiptLetters: ["B"],
      receiptIntro: "Your most golden-retriever answer",
      shareLine: "I'm dating a golden retriever, and I'm also his calendar.",
    },
    {
      id: "selective",
      title: "Sweet But Selective",
      label: "Half Can't, Half Won't",
      blurb: "Sweet, goofy, and somehow never the one doing the dishes. Some of it is real chaos. Some of it is very convenient chaos.",
      summary:
        "Your answers don't fit one box. He's capable, he's sweet, and some jobs still land back on you a little too conveniently. The useful part is knowing which ones.",
      teaser: "Which fronts are “can't” and which are “won't,” and a 7-day plan that tests both.",
      paywallHeadline:
        "Some of it's chaos, some of it's convenient. See which fronts are “can't” and which are “won't,” so you know what to hand back and what just needs a system.",
      receiptLetters: ["A", "B"],
      receiptIntro: "Your most convenient bit of chaos",
      shareLine: "Half golden retriever, half very good lawyer.",
    },
    {
      id: "competent",
      key: "C",
      title: "Functioning Adult",
      label: "Keeper",
      blurb: "False alarm. He finds the ketchup, books his own dentist and loads the dishwasher like he's seen one before. Keep him.",
      summary: "Your answers show a partner who does his share, thinking included. Screenshot it for the group chat; someone in there needs proof it's possible.",
      teaser: "How he scored on all 4 fronts, and a 7-day check-in that keeps it this fair when life gets busy.",
      paywallHeadline:
        "He passed. Want the receipts? Your scorecard shows all 4 fronts, any answer worth a five-minute chat, and a 7-day check-in for keeping it this fair.",
      receiptLetters: ["C"],
      receiptIntro: "Proof he's a keeper",
      shareLine: "He books his own dentist. I'm not crying, you are.",
    },
  ],
  unlock: {
    id: "boyfriend-scorecard",
    name: "His Can't-or-Won't Scorecard",
    subtitle: "4 verdicts with your receipts · the reaction decoder · the 7-Day Can't-or-Won't Week",
    price: 1.99,
    bullets: [
      "Can't or won't, on all 4 fronts: errands, housework, the planning nobody sees, and what he does when you point it out.",
      "Your receipts: every flagged answer quoted back under its verdict, so you can say “here's the pattern” instead of “you never help.”",
      "The “What his reaction means” decoder: 8 reactions you might get when you hand a job back, from “Just tell me what to do” to the thank-you parade, and what each one tells you.",
      "The 7-Day Can't-or-Won't Week: hand back 3 whole jobs, say one line on Day 3 (written out word for word), then watch. By Day 7 you'll have seen what he does when the job is really his.",
      "Signs it's working vs. signs it isn't, plus 8 good first jobs to hand back. A pattern check from your answers, not a diagnosis of him.",
    ],
  },
  // Id kept from the earlier pack so existing purchases still unlock the new content.
  orderBump: {
    id: "zero-nagging-scripts",
    name: "The “You're Just Better at It” Comeback Pack",
    subtitle: "12 lines he actually says, each with a calm reply and a firmer follow-up",
    price: 2.99,
    bullets: [
      "12 lines he actually says, each with a calm reply and a firmer follow-up",
      "The Who-Does-What list, thinking jobs included, to fill in together",
    ],
    pitch:
      "12 word-for-word replies to the lines you keep hearing, from “Why didn't you remind me?” to “I'm just bad at laundry,” each with a calm version and a firmer one for when he tries it twice. Plus the Who-Does-What list to fill in together.",
  },
  playbooks: products.playbooks,
  scriptPack: products.scriptPack,
  faq: [
    {
      q: "Is he dumb or playing dumb? The weaponized incompetence test",
      a: "Ask one question: what does he do once you show him what his mistake cost you? Someone who genuinely struggles says sorry and changes something: a reminder, a checklist, a different method. With weaponized incompetence (doing a job badly so it gets handed back), the job comes back to you, often with “If you don't like how I do it, do it yourself,” and the same mistake turns up next week. Two more checks: can he do similar things elsewhere, at work or for his hobbies? And does the help stop exactly where it would take work off your plate? This quiz asks all three. It describes a pattern; it can't read anyone's mind.",
    },
    {
      q: "What is a golden retriever boyfriend?",
      a: "Internet slang for a warm, upbeat, eager-to-please partner: loyal and fun, not always on top of the details. In this quiz, “golden retriever brain” means the chaos is genuine and shows up everywhere (his own appointments, his own mom's birthday), not just around chores. It's lovable, and it can still turn you into his calendar. If it frustrates him too, talking to a doctor about focus and organization can help. A quiz can't tell you why someone is disorganized.",
    },
    {
      q: "Is my boyfriend too dumb for me?",
      a: "Usually the real question is respect, not IQ. Some checks: Does he take you seriously when you explain something? Is he curious, and does he learn from mistakes? Can you talk about the things that matter to you? Do you feel like his partner, or his manager? A gap in trivia or book smarts is common and rarely the problem. Feeling like you have to think for both of you is. If that's the one, your result shows where it's happening.",
    },
    {
      q: "What is the mental load?",
      a: "The invisible thinking work of running a home: noticing you're out of milk, remembering birthdays, booking the dentist, planning the trip, and checking it all got done. Sociologist Allison Daminger calls it cognitive labor. In a University of Bath study of 3,000 US parents (December 2024), mothers took on 71% of household mental-load tasks and fathers 45%, and parents tended to overestimate their own share, dads more than moms. That study is about parents, not boyfriends, but it's why this quiz scores “the planning nobody sees” as its own front.",
    },
    {
      q: "Is this quiz a diagnosis?",
      a: "No. It's for fun and self-reflection. It reads the pattern in what you've seen, not what's going on in his head, and it can't diagnose anyone. If something in your relationship feels frightening or controlling rather than just annoying, talk to someone you trust or a professional.",
    },
    {
      q: "What's in the €1.99 scorecard?",
      a: "Your verdict on each of the 4 fronts with the answers behind it quoted back, a decoder for what his reaction means, and the 7-Day Can't-or-Won't Week: hand back 3 whole jobs, one line to say on Day 3, and what to watch each day. It's a one-time €1.99 with no subscription, and the basic result is always free.",
    },
  ],
  related: {
    title: "Is My Girlfriend Dumb… or Just a Silly Goose?",
    href: "/is-my-girlfriend-dumb",
    cta: "Think you're the smart one? Make him take the girlfriend version about you.",
  },
};
