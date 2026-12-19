/**
 * THE HINGE PROFILE ROAST (Dec 18, 2026): a score out of 10 for her prompt
 * answers, with a roast line and a fix for every problem it finds.
 *
 * Runs in the browser, free, no AI and nothing sent anywhere: just checks
 * for the things that make an answer forgettable (clichés, rules, a shrug)
 * and the two that make one work (a specific detail, a hook to reply to).
 * The score is ours and playful; it never claims how many replies she'll get.
 *
 * Copy rules: British spelling, no em or en dashes, roast the answer, never
 * the person. tests/funnel/prompts.test.ts checks that none of our own
 * example answers trips a cliché below.
 */

export const HINGE_MAX = 150;

export interface RoastNote {
  good: boolean;
  /** The roast (or the compliment). */
  text: string;
  /** What to do instead. */
  fix?: string;
}

export interface RoastRow {
  prompt: string;
  answer: string;
  score: number;
  notes: RoastNote[];
}

export interface RoastResult {
  score: number;
  verdict: string;
  line: string;
  rows: RoastRow[];
}

interface Cliche {
  re: RegExp;
  text: string;
  fix: string;
}

const CLICHES: Cliche[] = [
  { re: /\b(love|loves|like|likes) to travel\b|\bwanderlust\b|\btravel(l)?ing is my\b/i, text: "You and every other profile. Where did you go, and what happened there?", fix: "Name one trip and one thing that went wrong on it." },
  { re: /\bfoodie\b/i, text: "\"Foodie\" means you eat. Congratulations.", fix: "Name the dish: \"I'd fight someone for the last dumpling.\"" },
  { re: /\bpartners? in crime\b/i, text: "\"Partner in crime\" has been on every app since apps began.", fix: "Say what the crime is: \"someone to split nachos with at 1am\"." },
  { re: /\bfluent in sarcasm\b/i, text: "Sarcasm isn't a language you can claim. Show it.", fix: "Write one actually sarcastic line instead." },
  { re: /\bwork hard,? play hard\b/i, text: "Work hard, play hard is a gym poster, not a personality.", fix: "Tell him what playing hard actually looks like for you." },
  { re: /\bmy (forever )?person\b/i, text: "\"My person\" is a TV quote, not a plan.", fix: "Say what that person does: \"texts back in full sentences\"." },
  { re: /\bthe office\b/i, text: "The Office. Of course. Everyone's seen The Office.", fix: "Pick a less obvious favourite, or name the episode and say why." },
  { re: /\bpineapple (on|belongs on|on a) pizza\b/i, text: "The pineapple debate has been done to death on every app.", fix: "Pick a fresher fight: \"cereal is soup\"." },
  { re: /\b(dog|cat|plant) mom\b/i, text: "Sweet, but it's on half the profiles he'll see today.", fix: "Tell him the pet's name and one ridiculous habit." },
  { re: /\badventur(e|ous)\b/i, text: "Adventurous how? Skydiving or trying the new taco place?", fix: "Name the last adventurous thing you actually did." },
  { re: /^(just )?ask( me)?[.!]*$|\bjust ask\b|\bask me (anything|later|in person)\b/i, text: "\"Just ask\" gives him homework. Answer the prompt.", fix: "Give one real answer and end on a question instead." },
  { re: /\bmakes? me laugh\b|\bsense of humou?r\b/i, text: "Everyone wants someone who makes them laugh. That's like wanting someone with a pulse.", fix: "Say what makes you laugh: \"someone who quotes Shrek at the wrong moment\"." },
  { re: /\bhere for a good time\b|\bnot a long time\b/i, text: "That line is a beer advert.", fix: "Say what a good time looks like for you, specifically." },
  { re: /\bno drama\b|\bdrama[- ]free\b/i, text: "Saying \"no drama\" is how drama introduces itself.", fix: "Say what calm looks like for you instead." },
  { re: /\bspontaneous\b/i, text: "Spontaneous, but you wrote it in advance.", fix: "Tell him the most spontaneous thing you've done." },
  { re: /\bnetflix\b|\bbinge[- ]?watch/i, text: "Netflix isn't a hobby, it's a subscription.", fix: "Name the show and your hot take on it." },
  { re: /\b(6 ?(ft|foot)|six foot|6'|height)\b/i, text: "Height rules read as a filter, not a flirt.", fix: "Leave height out of your prompts." },
  { re: /\bsapiosexual\b/i, text: "A big word for \"I like smart people\". So does everyone.", fix: "Say what you love talking about instead." },
  { re: /\blive,? laugh,? love\b/i, text: "Live laugh love belongs on a kitchen sign.", fix: "Write one sentence only you could have written." },
  { re: /\bgood vibes( only)?\b/i, text: "\"Good vibes\" tells him nothing about your vibes.", fix: "Describe your perfect Sunday instead. That's your vibe." },
  { re: /\bdown to earth\b|\beasy ?going\b|\blaid ?back\b|\bi'?m (pretty |super |very |really )?chill\b/i, text: "Everyone thinks they're down to earth. Show him instead.", fix: "Tell him what a lazy Sunday looks like for you." },
  { re: /\bswipe (left|right)\b/i, text: "Wrong app. Nobody swipes on Hinge.", fix: "Make it a question he can answer." },
  { re: /\b(entrepreneur|hustle|hustling|the grind|boss babe)\b/i, text: "Hustle talk reads like a LinkedIn post.", fix: "Say what you're building, in one line, and why you care." },
  { re: /\bcoffee (lover|addict|snob)\b|\bbut first,? coffee\b|\bcoffee is my\b/i, text: "Coffee lover. So, an adult.", fix: "Name your order and defend it." },
  { re: /\b(outgoing introvert|extroverted introvert|introverted extrovert|ambivert)\b/i, text: "The zodiac sign of dating apps.", fix: "Say what you're doing at a party at 11pm instead." },
  { re: /\bdelet(e|ing) (this|the) app\b/i, text: "Talking about deleting the app tells him you're halfway out the door.", fix: "Keep it about you, not the app." },
  { re: /\b(i )?(don'?t|do not) know what to (write|put)\b|\bidk what to (write|put)\b/i, text: "If you don't know what to write, he won't know what to reply.", fix: "The free writer on OopsCupid does it from your answers in 3 minutes." },
  { re: /\b(love|like) to cook\b/i, text: "Lovely. What's the dish?", fix: "Name your signature dish and who it's impressed." },
  { re: /\b(love|like) (reading|books)\b|\bbookworm\b/i, text: "Bookworm tells him nothing. What are you reading?", fix: "Name the book and one opinion about it." },
  { re: /\b(love|like) (music|concerts)\b/i, text: "Who doesn't? Give him a band to judge you by.", fix: "Name the last gig you went to." },
];

/** How many clichés the roast knows (shown on the page, so it is counted, never typed). */
export const CLICHE_COUNT = CLICHES.length;

/** A whole answer that is just everyone's favourite things in a row. */
const GENERIC_THING = "(hiking|brunch|coffee|wine|travel(l)?ing|travel|music|reading|movies|films|the gym|gym|yoga|food|dogs|tacos|pizza|netflix|concerts|the beach|beach|sushi|working out|dancing)";
const GENERIC_LIST = new RegExp(`^(i (like|love|enjoy) )?${GENERIC_THING}( ?(,|and|&) ?${GENERIC_THING})*[.!]*$`, "i");

const RULES = /\b(no|don'?t|do not|never) (hookups|hook ups|liars|players|fakes|games|time ?wasters|catfish|bad vibes|short guys|married men)\b|\bif you (can'?t|don'?t|aren'?t)\b|\bdon'?t (message|match|like) me if\b|\bmust (be|have|love)\b|\bswipe left if\b/i;
const ADJECTIVES = ["loyal", "honest", "kind", "funny", "caring", "genuine", "smart", "ambitious", "outgoing", "fun", "loving", "respectful", "chill", "sweet", "adventurous", "intelligent"];
const EX = /\bmy ex\b|\bex[- ]?(boyfriend|girlfriend|husband|wife)\b|\bexes\b/i;
const HOOK = /\?|\b(prove it|convince me|tell me|bet you|fight me|change my mind|wrong answers|loser buys|your turn|dare you|i dare|guess which|guess what|your move|say hi|test me|try me|you in)\b/i;
const EMOJI = /\p{Extended_Pictographic}/gu;
/** Little true stories: "once", "last summer", "every Sunday", "my grandma". */
const STORY = /\b(once|last (week|month|year|summer|spring|winter|fall|autumn|night)|every (sunday|saturday|morning|night|time|week|year)|my (grandma|grandad|grandpa|mum|mom|dad|sister|brother|niece|nephew|roommate|flatmate|best friend|friends|dog|cat)|i still|i've never|i once)\b/i;

function clamp(n: number) {
  return Math.max(1, Math.min(10, n));
}

const half = (n: number) => Math.round(n * 2) / 2;

/** Roast one prompt answer. */
export function roastAnswer(prompt: string, answer: string): RoastRow {
  const a = answer.replace(/\s+/g, " ").trim();
  const notes: RoastNote[] = [];
  let score = 6.5;
  // Long enough to say something, short enough to read at a glance.
  if (a.length >= 40 && a.length <= HINGE_MAX) score += 0.5;

  if (a.length < 15) {
    score -= 2;
    notes.push({ good: false, text: "Short is good. This is a shrug.", fix: "Add one detail he can ask about: a place, a number, a name." });
  }
  if (a.length > HINGE_MAX) {
    score -= 1;
    notes.push({ good: false, text: `That's ${a.length} characters. Hinge stops you at ${HINGE_MAX}.`, fix: "Cut it to one idea." });
  }

  let clicheHit = 0;
  for (const c of CLICHES) {
    if (!c.re.test(a)) continue;
    clicheHit++;
    if (clicheHit <= 3) notes.push({ good: false, text: c.text, fix: c.fix });
  }
  if (GENERIC_LIST.test(a)) {
    clicheHit++;
    notes.push({ good: false, text: "A list of things everyone likes. He's read this exact answer today.", fix: "Pick one and make it specific: \"the dive bar with the good jukebox\" beats \"music\"." });
  }
  score -= Math.min(4, clicheHit * 1.5);

  if (RULES.test(a)) {
    score -= 2;
    notes.push({ good: false, text: "Rules before hello. It reads like terms and conditions.", fix: "Turn it around: say what you want, not what you don't." });
  }
  const adjectives = ADJECTIVES.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(a)).length;
  if (adjectives >= 3) {
    score -= 1.5;
    notes.push({ good: false, text: "A list of nice adjectives is a job reference, not a flirt.", fix: "Pick one and prove it with a tiny story." });
  }
  if ((a.match(EMOJI) ?? []).length > 3) {
    score -= 1;
    notes.push({ good: false, text: "That many emojis reads like a ransom note.", fix: "Keep one, if it earns its place." });
  }
  if (/!!!/.test(a) || (a.match(/\b[A-Z]{3,}\b/g) ?? []).length >= 3) {
    score -= 0.5;
    notes.push({ good: false, text: "Indoor voice, please.", fix: "Let the words do the shouting." });
  }
  if (EX.test(a)) {
    score -= 1.5;
    notes.push({ good: false, text: "Your ex, on your dating profile. Brave. Not in a good way.", fix: "Keep your ex out of it." });
  }
  if (/two truths/i.test(prompt)) {
    const parts = a.split(/[.;!?\n]|,\s(?=I\b)/).filter((x) => x.trim().length > 2);
    if (parts.length < 3) {
      score -= 1;
      notes.push({ good: false, text: "Two truths and a lie needs three things. Count again.", fix: "Three short sentences: a wild truth, a normal truth, a believable lie." });
    }
  }

  // What works: a real detail (a number, a name, a person, a habit) and a hook.
  // A cliché earns no credit for its capital letter or its number ("Netflix", "6ft").
  const number = /\d/.test(a);
  const name = /(?:^|[^.!?]\s)(?!I\b)[A-Z][a-z]+/.test(a.slice(1));
  const story = STORY.test(a);
  const details = [number, name, story].filter(Boolean).length;
  if (details && !clicheHit && a.length >= 15) {
    score += details > 1 ? 1.5 : 1;
    notes.push({ good: true, text: "A specific detail. This is what gets replies." });
  }
  if (HOOK.test(a)) {
    score += 1;
    notes.push({ good: true, text: "Ends on something he can reply to." });
  }
  // Nothing wrong with it earns a little on its own.
  if (notes.every((n) => n.good)) score += 0.5;
  if (!notes.length) {
    notes.push({ good: true, text: "No clichés. Solid.", fix: "Add a number, a name or a question to push it higher." });
  }

  return { prompt, answer: a, score: half(clamp(score)), notes };
}

const VERDICTS: { max: number; verdict: string; line: string }[] = [
  { max: 4, verdict: "Left-swipe energy 💀", line: "Harsh, but every problem here is fixable in three minutes." },
  { max: 6, verdict: "Mid. Respectfully. 😐", line: "Nothing wrong, nothing memorable. Specific details fix that." },
  { max: 8, verdict: "Cute, could be iconic 💅", line: "You're close. One more real detail per answer." },
  { max: 10, verdict: "Main character energy ✨", line: "These are good. Go get your likes." },
];

/** Roast up to three answers; empty ones are skipped. */
export function roastProfile(items: { prompt: string; answer: string }[]): RoastResult | null {
  const rows = items.filter((i) => i.answer.trim()).slice(0, 3).map((i) => roastAnswer(i.prompt, i.answer));
  if (!rows.length) return null;
  const score = half(rows.reduce((n, r) => n + r.score, 0) / rows.length);
  const v = VERDICTS.find((x) => score <= x.max) ?? VERDICTS[VERDICTS.length - 1];
  return { score, verdict: v.verdict, line: v.line, rows };
}

/** True when an answer trips any cliché, rule or generic-list check (for tests of our own copy). */
export function tripsRoast(answer: string): string[] {
  const hits: string[] = [];
  for (const c of CLICHES) if (c.re.test(answer)) hits.push(c.text);
  if (GENERIC_LIST.test(answer)) hits.push("generic list");
  if (RULES.test(answer)) hits.push("rules");
  if (EX.test(answer)) hits.push("ex");
  return hits;
}
