import "server-only";
import { infidelityQuestions } from "@/lib/psychometrics/infidelity/questions";

/**
 * THE CHEATING BREAKDOWN: the paid part of /is-he-cheating.
 *
 * The quiz adds up what SHE has seen across five areas. It cannot see him,
 * so nothing here says he is or isn't cheating. Each area says what her
 * answers describe, what else could explain it, and what would make it
 * clearer; the plan, decoder and scripts are about what she can do.
 */

export const AREAS = ["Digital", "Schedule", "Emotion", "Defensive", "Physical"] as const;
export type Area = (typeof AREAS)[number];

export const AREA_LABEL: Record<Area, string> = {
  Digital: "Phone and online habits",
  Schedule: "Time and whereabouts",
  Emotion: "Closeness and affection",
  Defensive: "How he reacts when you ask",
  Physical: "Appearance and things you've found",
};

export type Band = "few" | "some" | "several" | "many";

export function bandOf(score: number): Band {
  if (score >= 75) return "many";
  if (score >= 50) return "several";
  if (score >= 25) return "some";
  return "few";
}

export const BAND: Record<Band, { label: string; lead: string; colour: string }> = {
  few: {
    label: "Few warning signs",
    colour: "#0d9488",
    lead: "Your answers describe few of the behaviours this quiz looks for. That doesn't make your worry less real; it means that, as far as these questions go, it isn't coming from what he's doing. A strong worry with few signs often comes from somewhere else: an old betrayal, an anxious attachment pattern, or a relationship that doesn't feel secure for other reasons.",
  },
  some: {
    label: "Some warning signs",
    colour: "#6366f1",
    lead: "Your answers describe some of the behaviours this quiz looks for, but not a strong pattern. This is the most common result and the hardest to read: it fits a relationship under strain as well as early secrecy. Time, notes and one calm conversation usually make it clearer.",
  },
  several: {
    label: "Several warning signs",
    colour: "#d97706",
    lead: "Your answers describe several of the behaviours this quiz looks for, in more than one area. That is worth taking seriously, and worth a direct conversation. It isn't proof: the quiz can only add up what you have seen, not what is behind it.",
  },
  many: {
    label: "Many warning signs",
    colour: "#e11d48",
    lead: "Your answers describe many of the behaviours this quiz looks for, in most areas. That is a lot to be living with. It still isn't proof, but you don't need proof to act: you are allowed to ask for honesty, and to decide what you need, based on how things are now.",
  },
};

type Tier = "low" | "mid" | "high";
export function tierOf(score: number): Tier {
  return score >= 65 ? "high" : score >= 35 ? "mid" : "low";
}

export interface AreaText {
  means: Record<Tier, string>;
  otherReasons: string[];
  clearer: string[];
}

export const AREA_TEXT: Record<Area, AreaText> = {
  Digital: {
    means: {
      low: "Your answers don't describe much phone secrecy. Whatever is worrying you, it isn't coming from here.",
      mid: "Some phone privacy, but not a wall. Plenty of people keep their phone close or face down out of habit. What matters is whether it changed, and whether it changed at the same time as other things.",
      high: "Your answers describe a lot of phone guarding: keeping it on him, hiding the screen, deleting things, reacting when you're near it. That is a real pattern. It suggests he is protecting something on that phone; it doesn't tell you what.",
    },
    otherReasons: [
      "A private conversation with a friend or relative he hasn't mentioned",
      "Work confidentiality, a side project or a job search",
      "Money worries, debt or gambling",
      "Something he's embarrassed about, such as porn",
    ],
    clearer: [
      "Whether it started suddenly, and when",
      "Whether he guards everything or only certain apps or people",
      "What happens when you ask about it, calmly, once",
    ],
  },
  Schedule: {
    means: {
      low: "By your answers, his time mostly adds up.",
      mid: "Some gaps and changes in his time. On their own these are common: work, a new routine, friends. Watch whether the explanations stay the same when they come up again.",
      high: "Your answers describe a lot of time you can't account for: late nights, long errands, vague or over-rehearsed explanations, cancelled plans. Unexplained time is one of the more meaningful signs, because it is where other things can happen. It still isn't proof.",
    },
    otherReasons: [
      "A heavier workload, or a job he's worried about",
      "A new routine (gym, sport, friends) he hasn't thought to explain",
      "Needing time alone because he's struggling",
      "Avoiding home because of tension between you",
    ],
    clearer: [
      "Whether his stories match when they come up again later",
      "Whether the gaps follow a pattern: the same evenings, the same friend",
      "Whether he's happy for you to come along when you ask",
    ],
  },
  Emotion: {
    means: {
      low: "By your answers, he still seems engaged with you.",
      mid: "Some drift: less interest, less affection, more irritation. That is the most common sign of a relationship under strain, for any reason.",
      high: "Your answers describe him pulling away: less affection, less interest in your life, more irritation, the future said as \"I\" rather than \"we\". This hurts, and it is real whether or not anyone else is involved. On its own, withdrawal like this is more often about stress, low mood or a relationship drifting apart than about an affair.",
    },
    otherReasons: [
      "Depression or burnout, which in men often shows as irritability and withdrawal",
      "Stress about work or money",
      "Resentment about something unresolved between you",
      "Falling out of love, with nobody else involved",
    ],
    clearer: [
      "Whether he has withdrawn from everyone, or only from you",
      "Whether he talks if you ask how he is doing, rather than about the relationship",
      "Whether the change arrived together with changes in other areas",
    ],
  },
  Defensive: {
    means: {
      low: "By your answers, he doesn't react badly to questions. That's a good sign.",
      mid: "Some defensiveness when you ask. That can come from guilt, but also from feeling accused, especially if the questions have become frequent.",
      high: "Your answers describe strong reactions to ordinary questions: calling you crazy or paranoid, turning it back on you, saying your memory is wrong. Whatever else is going on, this way of handling a partner's worry is a problem in its own right, and you can raise it whether or not he is cheating.",
    },
    otherReasons: [
      "Feeling checked on all the time, if questions have become daily",
      "A habit of shutting hard conversations down",
      "Shame about something unrelated",
    ],
    clearer: [
      "Whether he reacts the same way to one calm question, asked once",
      "Whether he ever offers reassurance without being asked",
      "Whether you've started doubting your own memory (your notes will help)",
    ],
  },
  Physical: {
    means: {
      low: "Few physical changes or finds, by your answers.",
      mid: "Some changes in how he looks after himself, or small things you've noticed. People change their appearance for lots of reasons: a birthday, health, a new job.",
      high: "Your answers describe several physical signs: a new focus on his looks, new clothes or scents, receipts or things that don't add up. Concrete finds are the closest this quiz gets to evidence, so write down exactly what you found and when.",
    },
    otherReasons: [
      "A health kick, a milestone birthday or a confidence push",
      "Wanting to feel attractive again, sometimes to you",
      "Things that belong to a friend or colleague",
    ],
    clearer: [
      "Whether there are concrete things (a receipt, a message), or only changes in mood and looks",
      "Whether his explanation can be checked",
      "Whether your gut feeling came before or after the concrete signs",
    ],
  },
};

export interface StrongAnswer {
  text: string;
  answer: string;
}

/** Her answers in one area that sit in the top quarter of the scale, strongest first. */
export function strongAnswers(raw: Record<string, number | string> | undefined, area: Area, n = 3): StrongAnswer[] {
  if (!raw) return [];
  const out: { text: string; answer: string; pos: number }[] = [];
  for (const q of infidelityQuestions) {
    if (q.subscaleKey !== area) continue;
    const v = raw[q.id];
    if (v === undefined || v === null) continue;
    const lead = (s: string) => parseInt(/^(\d+)/.exec(s)?.[1] ?? "0", 10);
    const val = typeof v === "number" ? v : lead(String(v));
    const min = lead(q.options[0]);
    const denom = q.options.length - 1;
    let idx = Math.min(Math.max(val - min, 0), denom);
    const option = q.options[idx] ?? "";
    if (q.reverseScore) idx = denom - idx;
    const pos = idx / denom;
    if (pos >= 0.75) out.push({ text: q.text.replace(/^Rate the change:\s*/, ""), answer: option.replace(/^\d+\s*-\s*/, ""), pos });
  }
  return out.sort((a, b) => b.pos - a.pos).slice(0, n).map(({ text, answer }) => ({ text, answer }));
}

/** Answers that describe fear, threats or being made to look unstable: shown with the safety note. */
const SAFETY_ITEMS = ["I_Def_8", "I_Def_10", "I_Def_17"];

export function safetyFlag(raw: Record<string, number | string> | undefined): boolean {
  if (!raw) return false;
  return SAFETY_ITEMS.some((id) => {
    const v = raw[id];
    const n = typeof v === "number" ? v : parseInt(/^(\d+)/.exec(String(v ?? ""))?.[1] ?? "0", 10);
    return n >= 4; // "Often" or "Very often" / "Agree" or "Strongly agree"
  });
}

export interface PlanDay {
  day: string;
  action: string;
  why: string;
}

export const PLAN: Record<"calm" | "clarify" | "protect", PlanDay[]> = {
  calm: [
    { day: "Day 1", action: "Write down what's worrying you in two columns: things you have seen, and things you fear.", why: "Notice how much is in each column." },
    { day: "Day 2", action: "Pick one thing from the \"seen\" column and ask about it, calmly, once (script 1).", why: "Notice whether his answer settles it." },
    { day: "Day 3", action: "No checking today: not his phone, his location or his socials. When the urge comes, wait twenty minutes.", why: "Checking brings a moment of relief and then more doubt, so the urge grows." },
    { day: "Day 4", action: "Ask yourself when the worry started, and what was happening then: a past betrayal, a change in you, something someone said.", why: "Worry often has a start date that isn't about him." },
    { day: "Day 5", action: "Ask for one thing that would help you feel secure, like more time together or a goodnight text (script 4).", why: "Asking for closeness tends to work better than looking for proof." },
    { day: "Day 6", action: "Take the free attachment style quiz.", why: "If the worry is loud and the signs are few, your attachment pattern may explain why." },
    { day: "Day 7", action: "Reread your two columns. Has anything moved?", why: "If the fear column has shrunk, keep doing what helped. If the seen column has grown, take this quiz again in a month." },
  ],
  clarify: [
    { day: "Day 1", action: "Start a private note: date, what happened, what was said. Facts only, no guesses.", why: "Notes stop your memory from being argued with, including by you." },
    { day: "Day 2", action: "Write down what \"normal\" looked like for him six months ago.", why: "A change from his normal matters more than any single behaviour." },
    { day: "Day 3", action: "Pin down when it started: a date, an event, a new job, a new friend.", why: "The timing often points to the reason." },
    { day: "Day 4", action: "Ask how he's doing, not about the relationship. Listen for stress, money, work.", why: "Withdrawing from everyone is different from withdrawing from you." },
    { day: "Day 5", action: "Raise it directly and calmly, once (script 1 or 2). Then stop talking and listen.", why: "His first reaction tells you more than his words." },
    { day: "Day 6", action: "Tell one person you trust the whole picture.", why: "Someone outside it helps you keep your own judgement." },
    { day: "Day 7", action: "Choose your next step: it's settled, a follow-up talk, or asking for more openness (script 4).", why: "Judge by what he does over the next few weeks, not by what he promises tonight." },
  ],
  protect: [
    { day: "Day 1", action: "Start a private note of facts: dates, times, what was said, anything you found. Keep it where he can't see it.", why: "If he says your memory is wrong, your notes aren't." },
    { day: "Day 2", action: "Tell one person you trust everything.", why: "Doubt grows in isolation." },
    { day: "Day 3", action: "If you've been sleeping together, book a routine sexual health check.", why: "It's sensible whatever the truth turns out to be, and you don't have to explain it to anyone." },
    { day: "Day 4", action: "Check your own footing: your own money, your own bank account, somewhere you could stay if you needed space.", why: "Not because you're leaving, but so fear doesn't make the decision for you." },
    { day: "Day 5", action: "Have the conversation (script 2). Say what you've seen, ask one clear question, then stop talking.", why: "Notice whether he engages with what you saw, or attacks you for seeing it." },
    { day: "Day 6", action: "Write down your line: what needs to happen for you to stay, and what you'll do if it doesn't.", why: "Deciding before the next argument keeps the decision yours." },
    { day: "Day 7", action: "Compare what he said on Day 5 with what he has done since.", why: "Promises are easy. Changed behaviour is the real answer." },
  ],
};

export function planFor(band: Band): PlanDay[] {
  return band === "few" ? PLAN.calm : band === "many" ? PLAN.protect : PLAN.clarify;
}

export interface DecoderItem {
  moment: string;
  could: string;
  todo: string;
}

/** Six things people say or do when asked. None of them proves anything either way. */
export const DECODER: DecoderItem[] = [
  { moment: "\"Why are you interrogating me?\"", could: "He feels accused, or he wants the questions to stop. Either way it doesn't prove guilt.", todo: "Ask one question, once, calmly. If a calm question gets the same reaction, note it (script 3)." },
  { moment: "\"You're crazy, paranoid, insecure.\"", could: "He believes your worry is unfounded, or it's a way of making the question about you instead of him.", todo: "Don't argue about whether you're crazy. Go back to the specific thing you saw (script 3)." },
  { moment: "\"It's just work.\"", could: "It may well be work.", todo: "Ask one simple follow-up, then watch whether the story stays the same over the coming weeks." },
  { moment: "\"You're the one who's cheating.\"", could: "His own insecurity, or sometimes guilt turned outwards. It proves neither.", todo: "Answer simply (\"No, I'm not\"), then come back to your question." },
  { moment: "Lots of detail you didn't ask for", could: "Nerves, or a story that has been prepared.", todo: "Make a note of the details and see whether they match next time it comes up." },
  { moment: "Sudden gifts or extra niceness", could: "He's trying to reconnect, or he feels guilty.", todo: "Enjoy it, and keep an eye on the other areas. One kind gesture doesn't cancel a pattern, or prove one." },
];

export interface ScriptItem {
  situation: string;
  say: string;
  firmer: string;
  why: string;
}

export const SCRIPTS: ScriptItem[] = [
  {
    situation: "Opening the conversation",
    say: "I've been feeling distant from you lately and I'd like to talk about it. Is something going on for you?",
    firmer: "I'm not trying to start a fight. Something has changed and I'd rather hear it from you.",
    why: "Starting with how you feel, not an accusation, gives him room to be honest.",
  },
  {
    situation: "Asking about one specific thing",
    say: "I noticed [what you saw]. Can you help me understand it?",
    firmer: "I'm asking once, calmly, and I'd like a straight answer.",
    why: "One specific, checkable thing is harder to brush off than a general feeling.",
  },
  {
    situation: "When he turns it on you",
    say: "I'm not accusing you, and I'm not crazy. I'm asking about [the thing].",
    firmer: "If we can't talk about this without it becoming about me, that's a problem too.",
    why: "It takes you back to the question without arguing about your state of mind.",
  },
  {
    situation: "Asking for more openness",
    say: "To feel okay, I need more openness for a while: knowing roughly where you are, and you not hiding your phone. Can you do that?",
    firmer: "I'm not asking for your passwords. I'm asking you to stop hiding things.",
    why: "Asking for openness is fair. Demanding passwords tends to backfire.",
  },
  {
    situation: "If he admits something",
    say: "Thank you for telling me. I need time to take this in, and I'm not deciding anything tonight.",
    firmer: "I need the whole truth now, not in pieces.",
    why: "Shirley Glass, who researched affairs for decades (Not \"Just Friends\", 2003), found that truth coming out bit by bit does more damage than the whole truth at once.",
  },
  {
    situation: "If you need space",
    say: "I need some time to think. I'll tell you by [day] where I am.",
    firmer: "I'm not asking you to fix it tonight. I'm asking for space.",
    why: "Space with a date on it is easier for both of you than an open-ended threat.",
  },
];

export const STAY = [
  "He answers your questions, even uncomfortable ones, without attacking you",
  "The change has a reason he'll talk about (stress, low mood, work), and he's willing to get help",
  "If he admits something, he tells the whole truth, ends contact and takes on the work of rebuilding trust",
  "On ordinary days you still feel like a team",
];

export const WALK = [
  "He calls you crazy for asking, and you've started doubting your own memory",
  "The stories keep changing and new evidence keeps turning up",
  "He admits it but blames you, or won't end contact",
  "You've asked for honesty for months and nothing changes",
  "You feel afraid of him, or of how he'll react",
];
