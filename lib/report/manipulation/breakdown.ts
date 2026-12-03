import "server-only";
import { MANIPULATION_QUESTIONS } from "@/lib/psychometrics/manipulation/questions";
import { ANSWER_LABEL, type Area, type Band } from "@/lib/psychometrics/manipulation/areas";

/**
 * THE MANIPULATION BREAKDOWN: the paid part of /is-he-manipulative.
 *
 * The quiz asks about behaviours she has experienced. It can't diagnose
 * him and never claims to know what he intends. Where her answers touch
 * her safety, safety comes first: the plan and scripts stop sending her
 * to confront him, as domestic abuse services advise.
 */

export const BAND: Record<Band, { label: string; colour: string; lead: string }> = {
  few: {
    label: "Few of these behaviours",
    colour: "#0d9488",
    lead: "Your answers describe few of the controlling behaviours this quiz asks about. Something still made you take it, and that is worth listening to: the plan below helps you name what's bothering you and raise it.",
  },
  some: {
    label: "Some of these behaviours",
    colour: "#6366f1",
    lead: "Your answers describe some controlling behaviours, but not most of them, or not often. That can be a hard place to be, because each moment is easy to explain away. What matters is whether they are becoming more frequent, and how he responds when you hold your ground.",
  },
  many: {
    label: "Many of these behaviours",
    colour: "#d97706",
    lead: "Your answers describe many of the controlling behaviours this quiz asks about, more than occasionally. When several of these happen together and keep happening, researchers call it coercive control: a pattern that slowly shrinks your freedom, rather than a string of bad days.",
  },
  most: {
    label: "Most of these behaviours",
    colour: "#e11d48",
    lead: "Your answers describe most of the controlling behaviours this quiz asks about, often. That is a lot to be living with, and none of it is your fault. You don't need to be certain of anything to get support, and the plan below puts your safety first.",
  },
};

type Tier = "low" | "mid" | "high";
export const tierOf = (n: number): Tier => (n >= 50 ? "high" : n >= 20 ? "mid" : "low");

export const AREA_TEXT: Record<Area, { means: Record<Tier, string>; effect: string; helps: string }> = {
  threats: {
    means: {
      low: "Your answers don't describe threats to your safety, home, children or pets.",
      mid: "Your answers describe some threats or moments of fear. Even occasional threats are serious: they work by making you afraid of what could happen, so you adjust before anything does.",
      high: "Your answers describe threats and fear as a regular part of the relationship. That is the most serious finding in this report, whatever else is true.",
    },
    effect: "Fear makes \"no\" feel dangerous, so you start agreeing in advance.",
    helps: "Talking to a domestic abuse advocate, who can help you plan for your safety without you having to decide anything.",
  },
  putdowns: {
    means: {
      low: "Your answers don't describe much shouting, name-calling, silent treatment or being made to feel crazy.",
      mid: "Your answers describe some put-downs, angry outbursts, silent treatment or moments where you were made to doubt yourself. On their own these can happen in hard patches; as a habit, they wear down your confidence.",
      high: "Your answers describe regular put-downs, anger used to make you back down, punishing silences, and being made to feel crazy. Over time this teaches you to doubt yourself and to apologise to end the tension.",
    },
    effect: "You start editing yourself before you speak, and trusting your own memory less.",
    helps: "Keeping private, dated notes of what happened and what was said, so your memory has something to stand on.",
  },
  isolation: {
    means: {
      low: "Your answers don't describe him cutting you off from people or keeping tabs on you.",
      mid: "Your answers describe some pressure on your time with friends or family, jealousy, or needing to know where you are. Watch what it costs you to make plans without him.",
      high: "Your answers describe him cutting you off from people and keeping track of you. Isolation matters because every other behaviour gets stronger when there's nobody outside the relationship to compare notes with.",
    },
    effect: "With fewer people around you, his version of events becomes the only one you hear.",
    helps: "Keeping at least one friendship or family tie going, even if it's just a regular message.",
  },
  money: {
    means: {
      low: "Your answers don't describe control over your money, job or studies.",
      mid: "Your answers describe some control over money or interference with your work or studies. Money control is easy to overlook because it can look like \"handling the finances\".",
      high: "Your answers describe strong control over money and your work. Financial control is one of the main reasons people find it hard to leave a controlling relationship, so it's worth protecting your own access now.",
    },
    effect: "Without your own money, every choice runs through him.",
    helps: "Having some money and important documents of your own, somewhere he can't reach.",
  },
};

export interface StrongAnswer {
  text: string;
  answer: string;
}

/** Her answers in one area at Sometimes or above, strongest first. */
export function strongAnswers(raw: Record<string, unknown> | undefined, area: Area, n = 3): StrongAnswer[] {
  if (!raw) return [];
  const sub = { threats: "severe_psych_abuse", putdowns: "coercive_emotional", isolation: "restrictive_isolating", money: "financial_abuse" }[area];
  return (MANIPULATION_QUESTIONS as { id: string; subscale: string; stem: string; premiumOnly?: boolean }[])
    .filter((q) => !q.premiumOnly && q.subscale === sub)
    .map((q) => ({ q, v: parseInt(String(raw[q.id] ?? ""), 10) }))
    .filter(({ v }) => v >= 3 && v <= 5)
    .sort((a, b) => b.v - a.v)
    .slice(0, n)
    .map(({ q, v }) => ({ text: q.stem, answer: ANSWER_LABEL[v - 1] }));
}

export interface PlanDay {
  day: string;
  action: string;
  why: string;
}

export const PLAN: Record<"notice" | "steady" | "safety", PlanDay[]> = {
  notice: [
    { day: "Day 1", action: "Write down the moments that made you take this quiz: what happened, what was said.", why: "Naming it is the first step to deciding whether it's a one-off or a habit." },
    { day: "Day 2", action: "Next to each one, note how you felt afterwards: heard, or smaller.", why: "How you feel after a disagreement says a lot about how safe it is to disagree." },
    { day: "Day 3", action: "Raise one small thing calmly, once (script 2).", why: "Notice whether he engages with what happened, or turns it into a conversation about you." },
    { day: "Day 4", action: "Make one plan with a friend, just for you.", why: "Notice whether it's easy, or whether it costs you something at home." },
    { day: "Day 5", action: "Say no to one small thing you'd normally go along with.", why: "A healthy partner can hear a small \"no\"." },
    { day: "Day 6", action: "Tell one person you trust what you've noticed this week.", why: "An outside view helps you check your own read." },
    { day: "Day 7", action: "Reread your notes. Were these one-offs, or is there a pattern?", why: "If there's a pattern, retake the quiz in a month and compare." },
  ],
  steady: [
    { day: "Day 1", action: "Start private, dated notes: what happened and what was said. Keep them somewhere he can't see, not on a shared device.", why: "When your memory is questioned, your notes aren't." },
    { day: "Day 2", action: "Tell one person you trust what's been happening (script 4).", why: "Control works best in isolation. One person who knows changes that." },
    { day: "Day 3", action: "Make or keep one plan with friends or family, and go (script 3).", why: "Outside relationships are the strongest protection you have." },
    { day: "Day 4", action: "Check your own money: your own account, your own card, a little set aside.", why: "Not because you're leaving, but so you always have a choice." },
    { day: "Day 5", action: "Hold one small boundary, using script 1 or 2, then stop talking.", why: "Notice whether he respects it, or punishes it with anger or silence." },
    { day: "Day 6", action: "Call or text a domestic abuse line just to talk it through (script 5).", why: "You don't need to be in danger, or to have decided anything, to call." },
    { day: "Day 7", action: "Reread your notes. Write one sentence: \"What I've noticed is…\"", why: "Seeing it written down makes it harder to talk yourself out of." },
  ],
  safety: [
    { day: "Day 1", action: "Call or text a domestic abuse line (script 5). In the US: 1-800-799-7233, or text START to 88788.", why: "Advocates help you think through your safety, whatever you decide. It's free and confidential." },
    { day: "Day 2", action: "Tell one person you trust what's been happening, and agree a code word that means \"call for help\".", why: "Someone outside who knows is one of the most important safety steps." },
    { day: "Day 3", action: "Put copies of key documents (ID, passport, bank details) and some money somewhere he can't reach, such as with a trusted friend.", why: "If you ever need to leave quickly, you won't have to go back for them." },
    { day: "Day 4", action: "Keep notes of incidents, dated, somewhere safe: not on a shared phone, laptop or cloud account.", why: "Notes can matter later, and only if he can't find or delete them." },
    { day: "Day 5", action: "Think through where you could go at short notice, and how you'd get there.", why: "Having a plan doesn't mean you have to use it." },
    { day: "Day 6", action: "Check your phone: location sharing, linked accounts, and who knows your passcode.", why: "Some controlling partners track phones. An advocate can help you check safely." },
    { day: "Day 7", action: "Don't announce plans to leave or confront him if you're afraid of his reaction.", why: "Advocates say the time around leaving can be the most dangerous. Plan it with support." },
  ],
};

export function planFor(band: Band, safety: boolean): PlanDay[] {
  if (safety || band === "most") return PLAN.safety;
  return band === "few" ? PLAN.notice : PLAN.steady;
}

export interface DecoderItem {
  phrase: string;
  does: string;
  todo: string;
}

/** Six things controlling partners commonly say: what each one does, whatever he means by it. */
export const DECODER: DecoderItem[] = [
  { phrase: "\"You're too sensitive.\"", does: "Turns your reaction into the problem, so the thing that upset you never gets discussed.", todo: "Your feelings are information. You can say \"Maybe, and it still upset me.\"" },
  { phrase: "\"That never happened.\"", does: "Said once, it can be a genuine different memory. Said whenever you raise something, it puts your memory on trial instead of his behaviour.", todo: "Don't debate it. Your notes are for you, not for winning the argument (script 1)." },
  { phrase: "\"After everything I do for you.\"", does: "Turns past kindness into a debt, so saying no feels ungrateful.", todo: "Kindness isn't a loan. You can be grateful and still say no." },
  { phrase: "\"No one else would put up with you.\"", does: "Makes leaving, or even being treated better, feel impossible.", todo: "Notice who in your life does treat you well. Spend time with them." },
  { phrase: "\"Why do you need to see them?\"", does: "Makes time with other people something you have to justify.", todo: "You don't need a reason to see people you love (script 3)." },
  { phrase: "\"Look what you made me do.\"", does: "Hands you responsibility for his anger or actions.", todo: "Nobody makes another adult shout, threaten or break things. That choice is his." },
];

export interface ScriptItem {
  situation: string;
  say: string;
  firmer: string;
  why: string;
}

export const SCRIPTS: ScriptItem[] = [
  { situation: "When he denies something you remember", say: "We remember it differently. I'm not going to argue about it.", firmer: "I know what happened. I'm leaving it there.", why: "Trying to prove your memory keeps the argument about you. Declining to debate it ends that." },
  { situation: "When your reaction becomes the topic", say: "We can talk about how I said it after we've talked about what happened.", firmer: "I'll come back to this when we can talk about what happened.", why: "It doesn't dismiss his point, it puts it second, so the original issue doesn't vanish." },
  { situation: "When he objects to you seeing people", say: "I'm going. I'll be back by ten.", firmer: "I'm not asking permission. I'll see you later.", why: "Short and calm, with nothing to argue against. Friendships are kept by turning up, not by debating." },
  { situation: "Telling someone you trust", say: "Can I tell you something that's been going on? I'm not asking you to fix it, I just need someone to know.", firmer: "I need you to take this seriously. I'm not okay.", why: "Being believed by one person makes it easier to believe yourself." },
  { situation: "Calling a support line", say: "I'm not sure if this counts, but my partner does some things that worry me. Can I talk it through?", firmer: "I'd like help making a safety plan.", why: "Support lines take calls from people who aren't sure. You don't have to be in crisis." },
];

export const CHANGE_REAL = [
  "He admits what he did, fully, without blaming you",
  "The behaviour stops, not just the worst of it",
  "He gets help on his own, from someone trained in controlling behaviour",
  "He doesn't demand credit, or your trust back on a schedule",
  "Over time you feel less afraid and freer, not more careful",
];

export const CHANGE_NOT = [
  "Apologies, then the same behaviour again",
  "He'll change \"if you change too\"",
  "Things get worse when you set a limit",
  "You still feel you're walking on eggshells",
  "Threats about you, children, pets, or himself if you leave",
];
