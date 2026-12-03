import "server-only";

/**
 * THE ATTACHMENT BREAKDOWN: the paid part of /attachment-style-quiz.
 *
 * Everything here is chosen from her own scored answers: a style for each
 * of the five domains (each domain gets its own, not one for all), a
 * synthesis computed from the five, and a plan, decoder and scripts for
 * her romantic style. It replaces an AI pass that cost money per view,
 * could fail, and when it failed left the domain sections empty.
 *
 * Rules: describe patterns, never diagnose; "draws on", never "proven";
 * name the research; promise what she can do, not what anyone else will.
 */

export type Style = "secure" | "anxious" | "avoidant" | "fearful";
export const DOMAINS = ["romantic", "general", "mother", "father", "work"] as const;
export type Domain = (typeof DOMAINS)[number];

export const DOMAIN_LABEL: Record<Domain, string> = {
  romantic: "Romantic relationships",
  general: "Close relationships in general",
  mother: "Your mother",
  father: "Your father",
  work: "Work",
};

/** The same areas, as they read inside a sentence. */
const DOMAIN_IN: Record<Domain, string> = {
  romantic: "in romantic relationships",
  general: "in close relationships generally",
  mother: "with your mother",
  father: "with your father",
  work: "at work",
};

export const STYLE_LABEL: Record<Style, string> = {
  secure: "Secure",
  anxious: "Anxious",
  avoidant: "Avoidant",
  fearful: "Fearful-avoidant",
};

export const STYLE_LINE: Record<Style, string> = {
  secure: "Closeness and time apart both feel fine; you can ask for what you need.",
  anxious: "Distance sets off an alarm, and you work hard to close the gap.",
  avoidant: "Independence feels safest, and closeness can feel like pressure.",
  fearful: "You want closeness and fear it, so you move towards people and then away.",
};

/** The quiz's own classification, by domain. */
export function styleFromClassification(c: string | undefined): Style {
  if (c === "Anxious-Preoccupied") return "anxious";
  if (c === "Avoidant-Dismissive") return "avoidant";
  if (c === "Fearful-Avoidant") return "fearful";
  return "secure";
}

export interface DomainScore {
  domain: Domain;
  style: Style;
  anxiety: number;
  avoidance: number;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function domainScores(attachment: any): DomainScore[] {
  return DOMAINS.filter((d) => attachment?.[d]).map((d) => ({
    domain: d,
    style: styleFromClassification(attachment[d].classification),
    anxiety: Math.round(Number(attachment[d].anxietyScore) || 0),
    avoidance: Math.round(Number(attachment[d].avoidanceScore) || 0),
  }));
}

/** Plain sentences about her five domains, computed from her scores. */
export function synthesis(scores: DomainScore[]): string[] {
  if (!scores.length) return [];
  const out: string[] = [];
  const byName = (d: Domain) => DOMAIN_IN[d];
  const insecure = scores.filter((s) => s.style !== "secure");
  const romantic = scores.find((s) => s.domain === "romantic");
  const intensity = (s: DomainScore) => Math.max(s.anxiety, s.avoidance);
  const strongest = [...scores].sort((a, b) => intensity(b) - intensity(a))[0];
  const calmest = [...scores].sort((a, b) => intensity(a) - intensity(b))[0];

  if (!insecure.length) {
    out.push("You came out secure in all five areas. That is a real strength: it usually means you can ask for what you need, cope with time apart and repair after a disagreement.");
  } else if (insecure.length === scores.length) {
    out.push(`Your pattern shows up in every area we measured, most strongly ${byName(strongest.domain)} (${STYLE_LABEL[strongest.style].toLowerCase()}). That makes it something you carry everywhere, which also means progress in one area tends to help the others.`);
  } else {
    const where = insecure.map((s) => byName(s.domain));
    const secure = scores.filter((s) => s.style === "secure").map((s) => byName(s.domain));
    out.push(`Your pattern is not everywhere. It shows up ${listOf(where)}, and you came out secure ${listOf(secure)}. ${secure.length > 1 ? "Those secure areas are" : "That secure area is"} proof you already have the skills; the work is bringing them into the others.`);
  }

  if (strongest !== calmest && intensity(strongest) - intensity(calmest) >= 25) {
    out.push(`The biggest gap is between how you are ${byName(strongest.domain)} (your strongest reaction) and ${byName(calmest.domain)} (your calmest). The same person behaves very differently depending on who is involved, which is normal and worth knowing.`);
  }

  if (romantic && romantic.style !== "secure") {
    const parents = scores.filter((s) => (s.domain === "mother" || s.domain === "father") && s.style === romantic.style);
    if (parents.length) {
      out.push(`Your romantic pattern matches what your answers show ${listOf(parents.map((p) => byName(p.domain)))}. That is common: attachment research (John Bowlby called them "internal working models") finds that the first close relationships tend to set the template for later ones. A template can be updated; it is not a sentence.`);
    } else {
      out.push("Your romantic pattern does not simply copy either parent relationship. It may come from later experiences, such as earlier partners, as much as from childhood.");
    }
  }

  const avgAnx = Math.round(scores.reduce((n, s) => n + s.anxiety, 0) / scores.length);
  const avgAvo = Math.round(scores.reduce((n, s) => n + s.avoidance, 0) / scores.length);
  if (Math.abs(avgAnx - avgAvo) >= 15) {
    out.push(
      avgAnx > avgAvo
        ? `Across all five areas you lean more towards anxiety (${avgAnx} out of 100) than avoidance (${avgAvo}): when something feels uncertain, your instinct is to move closer, not further away.`
        : `Across all five areas you lean more towards avoidance (${avgAvo} out of 100) than anxiety (${avgAnx}): when something feels uncertain, your instinct is to step back and handle it alone.`
    );
  }
  return out;
}

function listOf(xs: string[]): string {
  if (xs.length <= 1) return xs[0] ?? "";
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

export interface PlanDay {
  day: string;
  action: string;
  why: string;
}

/** Seven days for her romantic style: one small thing a day and what to notice. */
export const PLAN: Record<Style, PlanDay[]> = {
  anxious: [
    { day: "Day 1", action: "Catch the alarm. Each time you want to check your phone, reread a message or ask \"are we okay?\", note the time and what set it off. Change nothing yet.", why: "Notice how often it fires and what sets it off: a slow reply, a changed plan, a tone." },
    { day: "Day 2", action: "The twenty-minute rule. When the alarm fires, wait twenty minutes before you text, check or ask. Do something with your hands meanwhile.", why: "Notice how many urgent feelings have shrunk by the time the twenty minutes are up." },
    { day: "Day 3", action: "Ask for one predictable thing, like a goodnight text on days apart or a standing Sunday. Use script 1.", why: "Notice whether regular, expected contact calms you more than reassurance after the fact." },
    { day: "Day 4", action: "Name the feeling, not the verdict: \"I'm feeling a bit wobbly today\" instead of \"you've been distant\".", why: "Notice how differently people respond to a feeling than to an accusation." },
    { day: "Day 5", action: "Soothe first. Before asking for reassurance, do one thing that calms your body: a walk, a shower, a call with a friend. Then decide if you still need to ask.", why: "Notice whether you still need to ask afterwards." },
    { day: "Day 6", action: "Look back at your Day 1 notes for the after-a-good-day spike.", why: "Anxious alarms often fire right after closeness, not after conflict. Seeing that turns it into something you can see coming." },
    { day: "Day 7", action: "Score the week: compare today's alarms with Day 1. Keep the one tool that helped most.", why: "You are looking for quieter and less often, not never." },
  ],
  avoidant: [
    { day: "Day 1", action: "Spot the exit. Note each time you want space right after closeness: a great date, a real talk, a \"we\" plan.", why: "Notice whether the urge follows closeness rather than conflict." },
    { day: "Day 2", action: "When you need space, give a return time: \"I need tonight to myself, I'll call you tomorrow.\" Script 1.", why: "Notice how differently people react to space that comes with a time." },
    { day: "Day 3", action: "In one close moment, stay ten minutes longer than feels comfortable.", why: "Notice what the discomfort feels like in your body, and that it passes." },
    { day: "Day 4", action: "Share one small real thing you would usually keep to yourself: a worry, or something you're proud of.", why: "Notice whether the closeness cost you as much as you expected." },
    { day: "Day 5", action: "Catch the fault-finding. If a sudden list of their flaws appears after a close moment, write it down and wait 48 hours.", why: "Notice how many of those flaws still matter two days later." },
    { day: "Day 6", action: "Ask for one small thing you need: help, company, a favour.", why: "Notice how it feels to rely on someone, and whether they come through." },
    { day: "Day 7", action: "Score the week: which of these felt least impossible? Keep that one.", why: "The question is not whether you enjoyed it, but whether closeness cost less than you predicted." },
  ],
  fearful: [
    { day: "Day 1", action: "Map the push and pull. Note each moment you reached towards someone and each moment you pulled away.", why: "Notice what happened just before each switch." },
    { day: "Day 2", action: "When you feel the flip from \"I need you\" to \"get away\", pause and name it to yourself: \"this is the switch\".", why: "Notice how much of the urgency drops once it has a name." },
    { day: "Day 3", action: "Learn one fast way to calm your body (breathing out longer than in, cold water on your wrists, a brisk walk) and use it once today.", why: "Notice whether your thinking changes once your body settles." },
    { day: "Day 4", action: "Say one need in one sentence, without testing them first. Script 2.", why: "Notice whether asking straight out gets you closer than a test would." },
    { day: "Day 5", action: "When you're sure someone is about to leave or hurt you, write down what they have actually done this week.", why: "Notice the gap between the fear and the record." },
    { day: "Day 6", action: "Tell one steady person, a friend or a sibling, what you're working on.", why: "Notice what it's like to be known by someone safe." },
    { day: "Day 7", action: "Score the week: compare the switches with Day 1 and keep the tool that helped most.", why: "If the swings feel overwhelming or come with very dark moods, talk to a professional. This pattern responds well to support." },
  ],
  secure: [
    { day: "Day 1", action: "Write down three things you do that keep relationships steady: you ask directly, you let small things go, you're fine on your own.", why: "These are skills, not luck, and worth knowing you have." },
    { day: "Day 2", action: "Look at your five areas above. If one isn't secure, that is where your work is.", why: "Notice which situations bring it out." },
    { day: "Day 3", action: "After any small friction this week, make the first repair move within a day.", why: "Notice how fast things settle when repair comes early." },
    { day: "Day 4", action: "Ask someone close a question you've never asked them.", why: "Secure relationships still grow when you keep getting to know each other." },
    { day: "Day 5", action: "Check who leaves you calm and who leaves you on edge.", why: "Secure people sometimes stay too long with partners who keep them guessing." },
    { day: "Day 6", action: "Protect one routine that keeps you steady: sleep, friends, time alone.", why: "Notice how much your steadiness rests on it." },
    { day: "Day 7", action: "Note how you feel about your relationships today, and retake this quiz in six months.", why: "Styles can shift, especially after big life events." },
  ],
};

export interface DecoderItem {
  moment: string;
  says: string;
  often: string;
  todo: string;
}

/** Six moments that set her pattern off: what it tells her, what is often going on, what to do. */
export const DECODER: Record<Style, DecoderItem[]> = {
  anxious: [
    { moment: "A reply takes hours.", says: "They're losing interest.", often: "They're busy, tired or just not a texter.", todo: "Use the twenty-minute rule, then decide if one message is worth sending." },
    { moment: "A plan changes at the last minute.", says: "I'm not a priority.", often: "Something came up. The pattern to watch is repeated, unexplained changes, not one.", todo: "Ask for a new time (script 3)." },
    { moment: "They seem quieter after a great day.", says: "I did something wrong.", often: "People come back down after a high.", todo: "Don't ask \"are we okay?\" tonight. See if it's still there tomorrow." },
    { moment: "They want a night alone or with friends.", says: "They'd rather be without me.", often: "Time apart is part of how people stay close.", todo: "Make your own plan for that night." },
    { moment: "You feel the urge to check their phone or socials.", says: "I need proof.", often: "Checking brings a moment of relief and then more doubt, so the urge grows.", todo: "Delay it, and if something specific is bothering you, ask about that directly." },
    { moment: "You reread a message for its tone.", says: "Something's off.", often: "Texts carry very little tone; most of what you're reading in is the alarm.", todo: "Read it once and reply to the words." },
  ],
  avoidant: [
    { moment: "They say \"I love you\" or \"I miss you\".", says: "Too much, too fast.", often: "It's affection, not a demand.", todo: "Say what's true for you, even if it's smaller." },
    { moment: "They want to talk about \"us\".", says: "I'm being trapped.", often: "They want to know where they stand.", todo: "Offer a time to talk (script 3)." },
    { moment: "You suddenly notice their flaws after a close weekend.", says: "They're not right for me.", often: "Closeness set off the urge to make distance.", todo: "Wait 48 hours before deciding anything." },
    { moment: "They ask you for help.", says: "They're needy.", often: "Relying on each other is how trust is built.", todo: "Help with one thing." },
    { moment: "You want to go quiet after an argument.", says: "Space will solve it.", often: "Silence without a return time feels like punishment to the other person.", todo: "Take the space, and say when you'll be back (script 4)." },
    { moment: "You keep plans vague.", says: "Keep my options open.", often: "Vague reads as not caring, even when you do.", todo: "Make one plan with a day and a time." },
  ],
  fearful: [
    { moment: "They're kind and steady.", says: "This can't be real, or it's a trap.", often: "Some people really are steady.", todo: "Let the kindness stay without testing it." },
    { moment: "They're slow to reply.", says: "They're leaving.", often: "They're busy.", todo: "Check this week's record, not the fear." },
    { moment: "Things get very close.", says: "Get out before they hurt you.", often: "Closeness is what you want, and it feels risky.", todo: "Name the switch and slow down rather than stop (script 1)." },
    { moment: "A small argument.", says: "This is the end.", often: "Most arguments can be repaired.", todo: "One sentence about what you need, and a time to talk." },
    { moment: "You go numb or shut down.", says: "Protect yourself.", often: "You're overwhelmed.", todo: "Calm your body first and say you need twenty minutes (script 4)." },
    { moment: "You want to test whether they care.", says: "If they really cared, they'd notice.", often: "Tests are hard to pass and push people away.", todo: "Ask the question straight out (script 3)." },
  ],
  secure: [
    { moment: "A partner keeps you guessing.", says: "Something's off.", often: "Your read is usually right.", todo: "Ask once, then watch what they do rather than what they say." },
    { moment: "Someone moves very fast.", says: "This is flattering.", often: "Speed skips the part where you'd have noticed things.", todo: "Keep your own pace." },
    { moment: "A small friction.", says: "It'll blow over.", often: "It often does, but early repair is cheaper.", todo: "Make the first repair move within a day." },
    { moment: "A partner pulls away after closeness.", says: "Give them room.", often: "That's right, as long as it has an end.", todo: "Give space and agree a time to reconnect; don't chase." },
    { moment: "A partner needs lots of reassurance.", says: "I'll just keep reassuring.", often: "Reassurance on demand rarely lasts.", todo: "Offer something predictable instead, like a regular check-in." },
    { moment: "You're unsure of your own feelings.", says: "I should know by now.", often: "Feelings often need time and evidence.", todo: "Give it a few weeks and watch actions, theirs and yours." },
  ],
};

export interface ScriptItem {
  situation: string;
  say: string;
  firmer: string;
  why: string;
}

/** Five word-for-word lines for her romantic style. */
export const SCRIPTS: Record<Style, ScriptItem[]> = {
  anxious: [
    { situation: "Asking for something predictable", say: "Something that would really help me: a quick goodnight text on days we don't see each other. Would that work for you?", firmer: "I'm not asking for more time, just one bit of contact I can count on.", why: "One small, regular thing calms the alarm more than reassurance on demand." },
    { situation: "When you feel wobbly", say: "I'm feeling a bit wobbly today. It's nothing you did. A quick call later would help.", firmer: "I'm working on not making my worries your job, but tonight a call would really help.", why: "A feeling invites closeness; an accusation invites defence." },
    { situation: "When a plan changes", say: "No worries. When works instead?", firmer: "That's the third change this month. I'd love to lock in something we both stick to.", why: "It asks for a new plan instead of reading the change as rejection." },
    { situation: "Instead of asking \"are we okay?\" again", say: "I can feel myself wanting reassurance again. I'm going to go for a walk and come back to it.", firmer: "Can we agree a regular time to check in, so I'm not asking all the time?", why: "It treats the alarm as yours to settle, and asks for a system, not a promise." },
    { situation: "Asking where it's going", say: "I like where this is going. I'm looking for something serious. Where are you at?", firmer: "I'd rather know now than guess for months. What are you looking for?", why: "One clear question replaces weeks of decoding." },
  ],
  avoidant: [
    { situation: "Asking for space", say: "I need a quiet night to recharge. Nothing's wrong. I'll call you tomorrow after work.", firmer: "I know space can feel like distance. It isn't. I'll call you at 7 tomorrow.", why: "Space with a return time feels safe to the other person; space without one feels like a door closing." },
    { situation: "Saying something you feel", say: "I really liked this weekend.", firmer: "I'm not great at saying this stuff, but I've been happy with you.", why: "Small and true beats big and forced." },
    { situation: "When they want to talk about \"us\"", say: "I want to talk about it properly. Can we do it Sunday morning, once I've had time to think?", firmer: "I'm not avoiding it. Sunday at 11, coffee?", why: "A time to talk answers the need without the pressure of right now." },
    { situation: "After an argument", say: "I need an hour to cool down. Then I'll come back and we'll sort it.", firmer: "I'm back. Sorry I went quiet. Here's how I see it.", why: "Space plus a return is repair, not withdrawal." },
    { situation: "Asking for help", say: "Could you help me with this? I'm usually stubborn about asking.", firmer: "I'd really appreciate it. Thank you.", why: "Letting someone help is one of the quickest ways to build trust." },
  ],
  fearful: [
    { situation: "Naming the switch", say: "I can feel myself wanting to pull away. It isn't about you. Can we slow down a bit, not stop?", firmer: "This is my old pattern, and I'm working on it. I'm still here.", why: "Saying the switch out loud stops it from acting for you." },
    { situation: "Asking for one clear thing", say: "I need to know where I stand. What do you want from this?", firmer: "A straight answer either way helps me more than kindness that isn't clear.", why: "Asking directly works better than a test." },
    { situation: "Asking instead of testing", say: "You were quiet tonight and my brain went to the worst case. Are you okay?", firmer: "I'm asking because I'd rather know than guess.", why: "It gives them a chance to answer the real question." },
    { situation: "When you're overwhelmed", say: "I'm overwhelmed and shutting down. Give me twenty minutes and I'll come back to this.", firmer: "I'm not leaving the conversation, I'm pausing it.", why: "A pause with a promise to return protects you both." },
    { situation: "Repairing after pushing away", say: "Earlier I pushed you away. That was my fear, not you. I'm sorry.", firmer: "I'd like to try that conversation again.", why: "Owning the pattern repairs more than explaining it." },
  ],
  secure: [
    { situation: "Saying what you want", say: "I'm looking for something steady. Is that what you want too?", firmer: "I'd rather know early whether we want the same thing.", why: "Clarity early saves both of you time." },
    { situation: "Repairing", say: "That came out wrong earlier. What I meant was this.", firmer: "I'd like us to get this right. Can we try again?", why: "Fast, small repairs keep things steady." },
    { situation: "Setting a boundary", say: "I'm not okay with that. Here's what I need instead.", firmer: "This one matters to me, so I'm going to hold it.", why: "Calm and specific is the boundary people hear." },
    { situation: "Supporting an anxious partner", say: "I'm not going anywhere. Want to set a regular time we check in?", firmer: "I'd rather give you something you can count on than reassure you all day.", why: "Predictability calms an anxious alarm better than repeated reassurance." },
    { situation: "Supporting an avoidant partner", say: "Take the space you need. Let me know when you want to talk; I'm around on Sunday.", firmer: "I'm happy to give space; I'd just like a rough time we'll pick it up.", why: "Space with an agreed end keeps both people secure." },
  ],
};

/** What each domain section says, by the style she has in that domain. */
export { WRITING as DOMAIN_WRITING } from "./domainWriting";
