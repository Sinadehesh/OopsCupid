import { dollars } from "@/lib/pricing";
import type { Counts, QuizDefinition } from "../types";

// Quiz: "Is He Avoidant or Just Not Interested?" (GSC query: "is he avoidant or not interested quiz").
// Every question has the same three answer types:
//   A = pull-back after closeness (goes quiet after the good moments, reappears when she steps back)
//   B = low effort (effort never rose: late, last-minute, on his schedule)
//   C = steady (consistent before and after closeness)
//
// Scoring: two separate axes, never a sum. Summed points (the old A=3/B=1/C=0 bands) told a woman with
// 4 pull-back answers and 8 steady ones that he was a "Breadcrumber", and one with 3 pull-back + 9 steady
// that he was "Actually Interested". avoidantResult() (unit-tested in tests/avoidant.test.ts) reads:
//   pull-back axis ON when A >= 3   low-effort axis ON when B >= 3
// Why 3: each of the 4 signals has 3 questions, so 3 answers is the same sign in three different
// scenarios (a full signal's worth). One or two can be a bad week; three is a pattern.
//   neither ON              -> "interested"      (so "Actually Interested" needs 8+ steady answers)
//   only pull-back ON       -> "avoidant"
//   only low-effort ON      -> "low-investment"
//   both ON                 -> whichever axis leads by 3+ answers (again, a full signal's worth) wins;
//                              within 2 of each other -> "mixed" (The Hot-and-Cold Minimalist)
// Option points are A=1, B=1, C=0, so the result bar shows the share of flagged answers, matching the
// paywall's "{n} of your 12 answers raised a flag". Points never decide the result.

/** A pattern, not a one-off: the same sign in at least 3 of the 12 scenarios. */
export const PATTERN_MIN = 3;
/** When both patterns are present, one must lead by this many answers to win outright. */
export const LEAD_MIN = 3;

export type AvoidantResultId = "avoidant" | "low-investment" | "mixed" | "interested";

export function avoidantResult(counts: Counts): AvoidantResultId {
  const pullBack = counts.A >= PATTERN_MIN;
  const lowEffort = counts.B >= PATTERN_MIN;
  if (!pullBack && !lowEffort) return "interested";
  if (!lowEffort) return "avoidant";
  if (!pullBack) return "low-investment";
  if (counts.A - counts.B >= LEAD_MIN) return "avoidant";
  if (counts.B - counts.A >= LEAD_MIN) return "low-investment";
  return "mixed";
}

const opts = (a: string, b: string, c: string) => [
  { key: "A" as const, text: a, points: 1 },
  { key: "B" as const, text: b, points: 1 },
  { key: "C" as const, text: c, points: 0 },
];

export const avoidantQuiz: QuizDefinition = {
  id: "is-he-avoidant",
  bucket: "relatable_pain",
  title: "Is He Avoidant or Just Not Interested?",
  shortName: "Avoidant or Not Interested?",
  subtitle:
    "12 real moments: the “hey stranger 👀” after 4 days of silence, the 11 PM “wyd”, the “I don't want to ruin it with labels” speech. About 3 minutes to see whether he pulls back after closeness or never leaned in, and what to do this week.",
  seo: {
    titleTag: "Is He Avoidant or Not Interested? Free Avoidant Quiz",
    metaDescription:
      "Is he avoidant or not interested? He goes quiet after the best nights, or he never really showed up. 12 real moments, free result in 3 minutes, no sign-up.",
  },
  introBadge: "12 real moments · about 3 min · free result",
  introNote:
    "This reads the pattern in what you've seen. It's not mind-reading and not a diagnosis. One slow reply or one busy week won't count against him: it scores patterns, and it scores pulling back and low effort separately.",
  startLabel: "Start: Q1 is the 48 hours after a great date →",
  basis:
    "Informed by attachment research (John Bowlby and Mary Ainsworth, and Mario Mikulincer and Phillip Shaver's work on adults), which describes “deactivating” moves: creating distance when closeness starts to feel like too much. Low interest looks different: effort that never rises in the first place. This quiz scores the two separately, so you can see which one you're looking at, or whether it's both.",
  patternNames: { A: "Pull-back pattern", B: "Low-effort pattern", C: "Steady" },
  dimensions: [
    {
      id: "quiet",
      name: "When he goes quiet",
      verdicts: {
        A: "The silences follow the good moments: a great date, then days of nothing, then “hey stranger 👀” like it never happened. That timing is the pull-back tell.",
        B: "The quiet isn't a reaction to anything. It's his default, broken up by late-night pings when he's free. That's low effort, not a mystery to decode.",
        C: "His contact is steady enough that you don't spend your day wondering. Slow days come with a heads-up, not a vanishing act.",
      },
    },
    {
      id: "closeness",
      name: "After you get close",
      verdicts: {
        A: "Closeness is the trigger. The better the moment, the bigger the drop afterwards: warm in person, cold the next day.",
        B: "There's not much closeness to pull back from. He's half there in person and missing when you need him. That reads as low investment, not fear.",
        C: "Getting close makes him lean in, not leave. He's warm in person and still there the day after.",
      },
    },
    {
      id: "commitment",
      name: "Plans & “what are we”",
      verdicts: {
        A: "He makes plans and talks about where this is going, then goes vague or cancels as it gets real. The wobble starts when things begin to mean something.",
        B: "Plans are late, last-minute or missing, and “what are we” gets a shrug. Vague is easy, and he's keeping it easy.",
        C: "Plans happen ahead of time and “what are we” gets a straight answer. Nothing to decode here.",
      },
    },
    {
      id: "stepback",
      name: "When you step back",
      verdicts: {
        A: "When you step back, he reappears: a meme, a “thinking of you”, a sudden plan. Distance brings him closer and closeness sends him off. That's the loop.",
        B: "When you stop carrying it, it stops. The chat sits, the plans stop, and nothing comes back. That's the clearest low-effort signal there is.",
        C: "Who texted first doesn't change a thing. He shows up the same whether you lean in or step back.",
      },
    },
  ],
  // Display order: the funniest, most familiar moments first; Q12 (his own words) last.
  questions: [
    {
      id: 1,
      dimension: "quiet",
      prompt: "You just had a genuinely great date: four hours, zero awkward silences, a kiss goodnight. The next 48 hours?",
      options: opts(
        "Silence. Then, four days later: ‘hey stranger 👀’, like nothing happened.",
        "A dry ‘had fun’ at 11:45 PM two days later. No mention of a next time.",
        "A text the next day saying he loved it, plus an actual plan for next week.",
      ),
    },
    {
      id: 2,
      dimension: "commitment",
      prompt: "How do plans with him actually happen?",
      options: opts(
        "He makes a lovely plan, then cancels or shrinks it as the day gets close.",
        "They mostly don't. It's a 10:30 PM ‘wyd’ or a same-night ‘u up?’ text.",
        "He asks a few days ahead, picks a place, and turns up when he said he would.",
      ),
    },
    {
      id: 3,
      dimension: "stepback",
      prompt: "On the days you don't text first, what happens?",
      options: opts(
        "A day or two of nothing, then he pops up with a meme or ‘thinking of you’.",
        "Nothing. The chat sits there until you're the one who picks it back up.",
        "Same as usual. He starts chats too, so you've never had to keep score.",
      ),
    },
    {
      id: 4,
      dimension: "closeness",
      prompt: "When does he go quiet the hardest?",
      options: opts(
        "Right after the best moments: a great weekend, a deep talk, a sleepover.",
        "Whenever seeing you would mean planning ahead or getting off his couch.",
        "He doesn't, really. Busy weeks mean slower texts, never a vanishing act.",
      ),
    },
    {
      id: 5,
      dimension: "commitment",
      prompt: "You casually ask, “So… what are we doing?” He…",
      options: opts(
        "Gives the ‘I don't want to ruin it with labels’ speech, then goes quiet.",
        "Says ‘I'm just going with the flow,’ and the flow never reaches a Saturday.",
        "Answers straight away, says what he wants, and asks what you want too.",
      ),
    },
    {
      id: 6,
      dimension: "quiet",
      prompt: "His texting in a normal week looks like…",
      options: opts(
        "Chatty and sweet for days, then one-word replies right after you get close.",
        "Mostly after 10 PM, mostly ‘wyd’, mostly when his other plans fell through.",
        "Pretty steady. Some days are slower, but you never wonder if he's still alive.",
      ),
    },
    {
      id: 7,
      dimension: "closeness",
      prompt: "How is he when you're actually together?",
      options: opts(
        "Warm and all over you, which makes the silence afterwards even weirder.",
        "Half there. Phone out, one eye on the time, and it always ends at his place.",
        "Warm and present, and the texts afterwards feel just like the date did.",
      ),
    },
    {
      id: 8,
      dimension: "stepback",
      prompt: "When you stop being the one who makes the plans, what happens?",
      options: opts(
        "Quiet for a bit, then a sudden burst of plans once you've stopped asking.",
        "Nothing gets planned. Turns out you were the entire planning committee.",
        "Not much changes. He was already making about half the plans anyway.",
      ),
    },
    {
      id: 9,
      dimension: "quiet",
      prompt: "When he does go quiet, how does he explain it?",
      options: opts(
        "‘I just needed some me-time.’ Always right after the two of you got closer.",
        "‘I've been swamped.’ Not too swamped to post three stories that day, though.",
        "He rarely has to. When he's slammed, he gives you a heads-up before it happens.",
      ),
    },
    {
      id: 10,
      dimension: "closeness",
      prompt: "You've had an awful week at work and you tell him about it. He…",
      options: opts(
        "Goes stiff, offers a quick fix, then gets ‘super busy’ until it blows over.",
        "Sends ‘damn that sucks’ and steers the chat back to his own weekend plans.",
        "Calls, asks what happened, and checks in again a couple of days later.",
      ),
    },
    {
      id: 11,
      dimension: "stepback",
      prompt: "He asks to hang out tonight. You say, “Not tonight, but I'm free Saturday.” He…",
      options: opts(
        "Goes cool for a day, then comes back extra sweet and keen on Saturday.",
        "Says ‘all good’ and goes quiet until the next late-night ‘wyd’ comes in.",
        "Says ‘Saturday works’, suggests a place and a time, and actually shows up.",
      ),
    },
    {
      id: 12,
      dimension: "commitment",
      prompt: "Has he ever said out loud what he wants?",
      options: opts(
        "He said he wants to see where it goes, then got weird when it went somewhere.",
        "He literally said he's not looking for anything serious. You heard ‘yet’.",
        "He's been clear about what he wants, and his actions match it week after week.",
      ),
    },
  ],
  // Most telling first: his own words (Q12), the post-date 48 hours, when he goes quiet, the days you don't text first.
  tellPriority: [12, 1, 4, 3, 5, 2, 6, 11, 7, 8, 9, 10],
  milestones: {
    4: "3 down, 9 to go. Go with what usually happens, not the one best night.",
    7: "Halfway. Unsure? Pick what happened most recently.",
    10: "Last three. Number 12 is the big one.",
  },
  resolveResult: (counts) => avoidantResult(counts),
  scoreText: { template: "{A}/{total} pull-back · {B}/{total} low-effort · {C}/{total} steady" },
  results: [
    {
      id: "avoidant",
      bumpPreview: ["after-closeness", "labels", "hey-stranger"],
      title: "Avoidant Pattern: The Intimacy Allergy",
      label: "Close, Gone, Back, Repeat",
      blurb:
        "The great date. Then days of nothing. Then ‘hey stranger 👀’ like it never happened. In your answers, the quiet follows the good nights, not the bad ones. You're not imagining the whiplash.",
      summary:
        "Your answers show him pulling back right after closeness and coming back when you step away. That's the avoidant pattern, not the not-interested one.",
      teaser: "Which answers drove this result, and a calm 7-day test to see how he responds when you stop carrying it.",
      paywallHeadline:
        "You're not imagining it: the quiet comes right after the good nights. See every answer that shows it, plus a calm 7-day test to see how he responds.",
      receiptLetters: ["A"],
      receiptIntro: "Your biggest tell",
      shareLine: "Great date Saturday. Silence till Wednesday. ‘hey stranger 👀’ Thursday. 🙃",
    },
    {
      id: "low-investment",
      bumpPreview: ["wyd", "cancel", "swamped"],
      title: "Not That Into You",
      label: "Low Effort, Not a Mystery",
      blurb:
        "Good news: you don't need a psychology degree to decode him. Less good news: there isn't much to decode. Late texts and vague plans aren't a puzzle. They're the answer.",
      summary:
        "Most of your flags show effort that never rose in the first place, not pulling back after closeness. There's nothing to pull back from when he never leaned in.",
      teaser: "Where the effort is missing, the answers that show it, and a 7-day effort check that gives you a clear read without chasing.",
      paywallHeadline:
        "In your answers, it's not fear. It's effort. See the answers that gave it away, plus a calm 7-day check so your evenings stop waiting on an 11 PM “wyd”.",
      receiptLetters: ["B"],
      receiptIntro: "Your biggest tell",
      shareLine: "I've been decoding a man whose love language is ‘wyd’ at 11 PM. Case closed. 💀",
    },
    {
      id: "mixed",
      bumpPreview: ["hey-stranger", "wyd", "ask"],
      title: "The Hot-and-Cold Minimalist",
      label: "A Little Avoidant, Mostly Unbothered",
      blurb:
        "A bit of hot-and-cold, a lot of bare minimum, and way too many hours spent working out which one it is. Plot twist: whether it's fear or apathy, the effort you're getting is the same, so judge the effort.",
      summary:
        "Your answers show both: some pulling back right after closeness, and plenty of effort that never showed up in the first place.",
      teaser: "Which answers look like pulling back and which look like low effort, and a 7-day test that judges the effort instead of guessing why.",
      paywallHeadline:
        "You've reread his texts enough. Read this once: all 4 signals from your own answers, plus a calm 7-day test that judges the one thing you can see: effort.",
      receiptLetters: ["B", "A"],
      receiptIntro: "The answer that says it all",
      shareLine: "Fear or apathy? Doesn't matter. Same effort either way. 🫠",
    },
    {
      id: "interested",
      bumpPreview: ["ask", "feelings", "labels"],
      title: "Actually Interested",
      label: "No Decoding Required",
      blurb:
        "Close the 14 tabs about attachment styles. In your answers he texts, plans, turns up and stays warm after the good nights. That's not suspicious. That's what interested looks like.",
      summary: "Your answers show steady effort that doesn't drop after you get close. No pull-back pattern, no low-effort pattern.",
      teaser: "Where your answers show he's in, anything still worth watching, and a 7-day plan to enjoy it without overthinking.",
      paywallHeadline:
        "Steady can feel suspicious after hot-and-cold. See where your answers show he's in, what's still worth watching, and a 7-day plan to stop overthinking it.",
      receiptLetters: ["C"],
      receiptIntro: "His best sign",
      shareLine: "Closed all 14 attachment-style tabs. He's just… consistent? 🥹",
    },
  ],
  unlock: {
    id: "avoidant-breakdown",
    name: "The Avoidant-or-Not Scorecard",
    subtitle:
      "4 verdicts · your answers quoted back · 7 daily steps · a 10-point Day-7 checklist · 8 decoded lines. Reads the pattern in what you've seen, not his mind.",
    price: dollars("tactical"),
    bullets: [
      "Your verdict on all 4 signals that separate avoidant from not interested: when he goes quiet, after you get close, plans & “what are we”, and when you step back.",
      "Your receipts: every flagged answer quoted back in your own words, so you can stop second-guessing it at 2 AM.",
      "A calm 7-Day Test: one step a day, what to watch for, and word-for-word lines. No games, no jealousy tricks, no double texts. By Day 7 you'll have seen what he does, not just what he says.",
      "The Day-7 Stay-or-Walk Checklist: 10 yes-or-no questions about what actually happened this week, not what he said once.",
      "The Mixed-Signals Decoder: 8 lines like “I've been swamped” and “let's see where it goes”: what each one tells you, what it doesn't, and one calm reply.",
      "Plus one tool picked for your result: the Effort Ledger, What Helps vs What Backfires, or the “is it him or my anxiety?” check.",
    ],
  },
  orderBump: {
    id: "no-chase-scripts",
    name: "The No-Chase Text Pack",
    subtitle: "12 situations, a calm first text and a firmer one each",
    price: dollars("tacticalScripts"),
    pitch:
      "12 copy-paste texts for “hey stranger 👀”, “I've been swamped”, the last-minute cancel, “I'm not looking for anything serious” and a clean exit you won't cringe at later. Each has a calm first text, plus a firmer one if he dodges.",
    bullets: [
      "12 copy-paste replies: a calm first text, plus a firmer one if he dodges",
      "For “hey stranger 👀”, the 11 PM “wyd”, “I don't want to ruin it with labels”, the last-minute cancel, “I've been swamped” and a clean exit",
      "Plus the 4-question check before you hit send and 6 bonus one-liners",
    ],
  },
  // Paid content is served by /api/funnel/content after an entitlement check: lib/funnel/paid.ts.
  shareText:
    "Took the “is he avoidant or just not interested” quiz 💀 Got: {title} ({label}). {shareLine}\n\nYou've heard every update, so be honest: is it right? Take it about yours 👉 {url}",
  faq: [
    {
      q: "Is he avoidant or just not interested? How can you tell?",
      a: "Look at the timing. A pull-back pattern shows up right after closeness: a great date, a deep conversation, a weekend together. Then he goes quiet, and often reappears when you step back. Low interest looks flatter: effort that never really rises, plans that are late or last-minute, and silence that stays silent when you stop texting first. Plenty of guys show a bit of both, which is why this quiz has a mixed result. Either way, it reads the pattern in what you've seen. It can't read his mind or diagnose him.",
    },
    {
      q: "Do avoidants come back?",
      a: "Often, at least for a while. Coming back after distance is part of the pattern: closeness starts to feel like a lot, he pulls away, the pressure drops, and he reaches out again. So a comeback on its own doesn't tell you much. What matters is what comes with it: a real plan, and a change in what happens the next time you get close. Or just “hey stranger 👀” and the same loop. Judge the comeback by the week after it, not by the first text.",
    },
    {
      q: "Is he avoidant, or am I just anxious?",
      a: "Both can be true at once. Couples researchers have long described a pursue–withdraw pattern: one person reaches for closeness, the other pulls back, and each reaction sets off the other. A useful check is to write down facts, not meanings. Three silences after three good weekends is a pattern, whatever your anxiety adds on top. One slow reply after a month of steady plans probably isn't. If the facts look steady and you still feel on edge, that's worth working on for you, and it doesn't make you the problem.",
    },
    {
      q: "What does “I don't want labels” mean?",
      a: "On its own, only that he doesn't want to define things right now. It doesn't tell you why, or whether that will change. Watch what happens next. If he keeps acting like a partner, with plans, consistency and a place in his real life, the label may just be slow. If the effort drops after you ask, or the line comes back every time things get closer, it's showing you where the ceiling is. You're allowed to want a label. A calm reply: “What would ruining it look like to you?”",
    },
    {
      q: "Can he be avoidant and not interested at the same time?",
      a: "Yes. Some of your answers can show pulling back after closeness while others show effort that was never there, which is why this quiz has a result for exactly that: The Hot-and-Cold Minimalist. You don't have to work out which one is “really” going on. Whether it's fear or apathy, the effort you're getting is the same, so judge the effort.",
    },
    {
      q: "Is this quiz a diagnosis?",
      a: "No. It's 12 everyday scenarios, scored on two separate signals: pulling back after closeness, and low effort. It reads the pattern in what you've seen, which is useful, but it can't know what he thinks or feels, and it can't diagnose him or you. For fun and self-reflection. If a relationship is affecting your wellbeing, a licensed therapist is a good next step.",
    },
  ],
  related: {
    title: "Is My Boyfriend Dumb?",
    href: "/is-my-boyfriend-stupid",
    cta: "Done decoding his texts? Next: can he find the ketchup?",
  },
};
