import type { Counts, QuizDefinition } from "../types";
import { pickMePlaybooks, clapbackScriptPack } from "./pick-me-products";

// Quiz: "Is My Friend a Pick Me? The Pick-Me Girl Test"
// Taken ABOUT a friend: "she" is the friend, "you" is the quiz-taker. Nothing identifies the friend,
// and shareMode "about-friend" keeps her score and quoted answers off the share card and share text.
// Fairness rule: only behavior toward women (including you) is scored. Hobbies, food and guy friends never are.
//
// Copy rules for this file:
// - Option texts never use double quotes: the engine wraps receipts in “…”, so speech inside an option uses ‘…’.
// - Option letters are shuffled on screen, so copy never says "the A answer" or "mostly C".
// - Dimension verdicts must be true for every answer mix that makes that letter dominant, including a
//   1-1-1 tie (ties go to the flag) and a C verdict with one flagged answer beside it. No "every time".
//
// Points: A = 3 (pick-me move), B = 1 (spotlight-seeking), C = 0 (girl's girl). Max 36.
// Result (pickMeResult, unit-tested in tests/pick-me.test.ts):
//   "pick-me"           24+ points, OR 7+ A answers (a majority of put-downs is a pattern whatever the B/C mix)
//   "girls-girl"        at most 1 A answer AND at least 7 C answers (a "certified" result needs a clean majority)
//   "validation-seeker" everything else (the mixed, "Part-Time Pick-Me" result)
// Without the two guards, plain bands would call 10 B answers, or 3 put-downs + 9 clean answers, a
// "Certified Girl's Girl", and 7 put-downs + 5 clean answers "mixed".

const opts = (a: string, b: string, c: string) => [
  { key: "A" as const, text: a, points: 3 },
  { key: "B" as const, text: b, points: 1 },
  { key: "C" as const, text: c, points: 0 },
];

export function pickMeResult(counts: Counts): "pick-me" | "validation-seeker" | "girls-girl" {
  const points = counts.A * 3 + counts.B;
  if (points >= 24 || counts.A >= 7) return "pick-me";
  if (counts.A <= 1 && counts.C >= 7) return "girls-girl";
  return "validation-seeker";
}

export const pickMeQuiz: QuizDefinition = {
  id: "is-my-friend-a-pick-me",
  title: "Is My Friend a Pick Me? The Pick-Me Girl Test",
  shortName: "The Pick-Me Girl Test",
  subtitle:
    "12 moments you've probably already lived: the night out, the group photo, the dinner where your boyfriend was in the room. Certified pick-me, part-time, or a girl's girl worth keeping? Free result in about 2 minutes.",
  seo: {
    titleTag: "Pick Me Girl Test: Is My Friend a Pick-Me? Free Quiz",
    metaDescription:
      "Is she a pick me, or just chasing the spotlight? 12 real moments: nights out, the group photo, your boyfriend in the room. Free result, no sign-up.",
  },
  introBadge: "12 real moments · about 2 min · free result",
  introNote:
    "Liking sports, burgers or having guy friends doesn't count here. We only score how she treats other women, including you. There's no name field, and nothing is ever sent to her.",
  startLabel: "Start: a guy just joined your group →",
  basis:
    "Inspired by social comparison theory (Leon Festinger, 1954): we size ourselves up by comparing ourselves with the people around us. When male attention becomes the scoreboard, other women can start to look like competition. The questions score behavior toward women only, never hobbies, food or guy friends.",
  patternNames: { A: "Pick-me pattern", B: "Spotlight-seeking", C: "Girl's girl" },
  dimensions: [
    {
      id: "shapeshifting",
      name: "Who she is around guys",
      verdicts: {
        A: "Add a guy and the dial turns: new laugh, new voice, and the friends she came with become the material. In your answers, the room changes her more than it should.",
        B: "She turns the volume up for a male audience. In your answers it's mostly a performance, not an attack: you lose some of her attention, not your dignity.",
        C: "Same girl, guy or no guy. In your answers she mostly stays herself when the room changes, which is rarer than it should be.",
      },
    },
    {
      id: "solidarity",
      name: "How she talks about women",
      verdicts: {
        A: "Women are fair game when guys are listening. In your answers she doesn't just let the put-downs slide, she adds her own.",
        B: "She rarely trashes women herself, but she won't stick her neck out for them either. When it might cost her the vibe, she goes quiet or makes it about her.",
        C: "Team Women, out loud. In your answers she mostly pushes back on the digs, even when a guy is the one making them.",
      },
    },
    {
      id: "competition",
      name: "Competing with you",
      verdicts: {
        A: "Your wins seem to land like her losses. In your answers, your big moments (good news, a guy you like, the group photo) get topped, crashed or cropped.",
        B: "Your spotlight makes her restless. In your answers she edges into it, but she doesn't try to knock you out of it.",
        C: "Your wins don't threaten her. In your answers she mostly celebrates them like they're half hers.",
      },
    },
    {
      id: "loyalty",
      name: "Having your back",
      verdicts: {
        A: "Add an audience and your back is uncovered. In your answers you end up left at the bar, talked over, or turned into her best anecdote.",
        B: "Distracted, not disloyal. Her attention drifts toward the room, but in your answers it mostly drifts back to you.",
        C: "In your answers she has your back in real time, even with a guy watching. That's the whole job, and she mostly nails it.",
      },
    },
  ],
  questions: [
    {
      id: 1,
      dimension: "shapeshifting",
      prompt: "A guy joins your group at the bar. Within a minute, she…",
      options: opts(
        "Switches on a new laugh and a new voice, and starts roasting her friends for him.",
        "Gets louder and steers every topic back to herself, but doesn't drag you into it.",
        "Stays exactly the same person she was sixty seconds before he pulled up a chair.",
      ),
    },
    {
      id: 2,
      dimension: "shapeshifting",
      prompt: "Someone compliments your outfit in front of the guys. She says…",
      options: opts(
        "Omg I could NEVER spend an hour getting ready. I literally rolled out of bed.",
        "You look so good! I'm so low-maintenance, I don't even own makeup haha.",
        "Right?? I told her that outfit was a ten before we even left the apartment.",
      ),
    },
    {
      id: 3,
      dimension: "competition",
      prompt: "You share good news at dinner (a promotion, a new guy, a new apartment). She…",
      options: opts(
        "Instantly tops it with a bigger story of her own, and the table follows her.",
        "Says ‘congrats!’ fast, then changes the subject before anyone asks questions.",
        "Screams, asks for every single detail and orders a round to toast you.",
      ),
    },
    {
      id: 4,
      dimension: "solidarity",
      prompt: "Ask about her female friends and she says…",
      options: opts(
        "Honestly? I get along better with guys. Girls are so much drama.",
        "I love my girls, but I'm not like most girls. I'm way more chill.",
        "My girls are my whole support system. I'd be lost without them.",
      ),
    },
    {
      id: 5,
      dimension: "shapeshifting",
      prompt: "Your boyfriend tells a joke at dinner. She…",
      options: opts(
        "Laughs the hardest, then ‘jokingly’ teams up with him against you all night.",
        "Laughs a little extra and gets chatty with him, then backs off and includes you.",
        "Laughs like a normal person and treats him like your boyfriend, not her audience.",
      ),
    },
    {
      id: 6,
      dimension: "solidarity",
      prompt: "A guy in the group makes a “women be crazy” joke. She…",
      options: opts(
        "Laughs the loudest, then tops it with her own ‘most girls are crazy’ story.",
        "Gives a small awkward laugh so she doesn't kill the vibe, then goes quiet.",
        "Gives him a flat look, says ‘wow, so original’ and changes the subject.",
      ),
    },
    {
      id: 7,
      dimension: "loyalty",
      prompt: "Girls' night starts strong, until a group of guys walks in. She…",
      options: opts(
        "Vanishes with one of them without a word, and you end up getting home alone.",
        "Stays with the group, but spends the night scanning the room for who's looking.",
        "Sticks with the group all night, and nobody goes home without telling everyone.",
      ),
    },
    {
      id: 8,
      dimension: "solidarity",
      prompt: "You're venting about a guy who ghosted you. She…",
      options: opts(
        "Takes his side: ‘Maybe you were too clingy?’ Then explains how guys think.",
        "Listens for two minutes, then pivots to the guy who's obsessed with her.",
        "Says he's an idiot, reminds you who you are, and asks what you need tonight.",
      ),
    },
    {
      id: 9,
      dimension: "competition",
      prompt: "A guy you like is finally talking to you at the bar. She…",
      options: opts(
        "Joins in with an embarrassing story about you, then takes over the conversation.",
        "Hovers nearby, laughing a bit loudly, and keeps finding reasons to join in.",
        "Gives you a subtle thumbs-up from across the room and keeps the group busy.",
      ),
    },
    {
      id: 10,
      dimension: "loyalty",
      prompt: "You're mid-story and a guy talks over you. She…",
      options: opts(
        "Turns to him, laughs at his take, and never circles back to let you finish.",
        "Laughs at his interruption first, then glances back at you, a bit guilty.",
        "Says ‘wait, let her finish, this is the good part’ and turns back to you.",
      ),
    },
    {
      id: 11,
      dimension: "competition",
      prompt: "She posts the group photo from Saturday night. It's…",
      options: opts(
        "The one where she looks great and everyone else is mid-blink. No retakes.",
        "Cropped so she's the focus, and she's fishing in the comments all night.",
        "One that everyone approved in the group chat before it went anywhere.",
      ),
    },
    {
      id: 12,
      dimension: "loyalty",
      prompt: "You told her something private (a text from your ex, a bad date). Out with guys later, she…",
      options: opts(
        "Tells them the whole story for a laugh, and offers to show the screenshots.",
        "Drops a hint, then says ‘never mind, it's not my story’ and grins at you.",
        "Never mentions it. Your private stuff stays private, audience or not.",
      ),
    },
  ],
  // Most telling first: the boyfriend moment, getting ditched, the good-news one-up, private stuff shared.
  tellPriority: [5, 7, 3, 12, 9, 8, 6, 4, 2, 10, 11, 1],
  checkoutNote: "For adults 18+.",
  milestones: {
    4: "3 down, 9 to go 💅",
    7: "Halfway there 🍸",
    10: "Last three. Her verdict is almost ready.",
  },
  resolveResult: (counts) => pickMeResult(counts),
  scoreText: { template: "{A} pick-me · {B} spotlight · {C} girl's-girl answers" },
  results: [
    {
      id: "pick-me",
      title: "Certified Pick-Me",
      label: "Handle With Boundaries",
      blurb:
        "Maybe she's a blast one-on-one. Add a guy and an audience, and suddenly you're the punchline, the third wheel and one of the ‘other girls’ she's not like. Your answers say it's not a one-off.",
      summary: "In your answers this isn't one bad night: it shows up in different rooms, and some of it lands on you.",
      teaser: "Where the pattern shows up most, the answers behind it, and a drama-free week to decide how close she stays.",
      paywallHeadline:
        "Noticing a pattern doesn't make you dramatic. See where your answers flag it hardest, every answer it's built on, and what to do next time without starting a war.",
      receiptLetters: ["A"],
      receiptIntro: "Her biggest tell",
      shareLine: "No names. Just protecting my peace. 🤐",
    },
    {
      id: "validation-seeker",
      title: "Part-Time Pick-Me",
      label: "Depends Who's Watching",
      blurb:
        "At brunch she's your biggest fan. Put a guy in the room and it's a coin toss. Your answers aren't all bad, but they're not all safe either.",
      summary: "A mixed pattern: she holds up in some moments and slips in others, usually depending on who's watching.",
      teaser: "Where she holds up, where it costs you, and a plan built around the friend you actually like.",
      paywallHeadline:
        "Some nights she's your girl. Some nights it's ‘where did she go?’ See where she holds up, where it costs you, the answers behind each, and a 7-day plan that gives the good version of her more room.",
      receiptLetters: ["A", "B"],
      receiptIntro: "The answer that stood out",
      shareLine: "No names. Just figuring out who's on my team. 🤐",
    },
    {
      id: "girls-girl",
      title: "Certified Girl's Girl",
      label: "Protect At All Costs",
      blurb:
        "She hypes you with or without an audience, lets you finish your story, and would fight a bouncer for your lost earring. Rare. Keep her.",
      summary: "Your answers describe a friend who stays herself when men walk in and has your back when it counts.",
      teaser: "What makes her a keeper in your answers, and how to make sure the loyalty runs both ways.",
      paywallHeadline:
        "She passed. See how she scored in all 4 areas, the answers that make her a keeper, and a 7-day plan to make sure the loyalty runs both ways.",
      receiptLetters: ["C"],
      receiptIntro: "Her keeper move",
      shareLine: "No names, but she knows who she is. 💛",
    },
  ],
  unlock: {
    id: "pick-me-report",
    name: "The Frenemy Decoder",
    subtitle:
      "4 verdicts · every flagged answer quoted back · 7 daily steps · 8 lines decoded. A pattern check from your answers, not a verdict on her as a person.",
    price: 1.99,
    bullets: [
      "All 4 verdicts, not just the free one: who she is around guys, how she talks about women, whether she competes with you, and whether she has your back.",
      "Your receipts: every flagged answer quoted back in the words you picked, so you're looking at what happened instead of second-guessing yourself at 2am.",
      "The 7-Day Friendship Week: 7 small, drama-free steps, each with what to notice and the exact words where you need them. No callouts, no ultimatums, no tests. By Day 7 you'll know which circle she belongs in.",
      "Inner circle, fun-at-parties or slow fade? A checklist with the signs for each tier and how to move her quietly, so you can decide without the guilt.",
      "The Line Decoder: 8 classic lines (“girls are so much drama”, “you're just jealous”) with what to notice and the one line to say back.",
    ],
  },
  orderBump: {
    id: "clapback-scripts",
    name: "The Classy Clapback Pack",
    price: 2.99,
    pitch:
      "12 word-for-word lines for the moments you replay in the shower afterwards, including “She says you're just jealous” and “The group-chat message that doesn't start drama”. Each has a light line to say with a smile and a firmer one if she keeps going.",
    bullets: [
      "12 two-tier scripts: a light line to say with a smile, and a firmer one if she keeps going",
      "Covers the good-news one-up, the boyfriend moment, “you're just jealous”, getting ditched at the bar and the group chat",
      "Plus the 4-question check before you send anything, and 5 calm replies for when she pushes back (“it was just a joke!”)",
    ],
  },
  playbooks: pickMePlaybooks,
  scriptPack: clapbackScriptPack,
  shareMode: "about-friend",
  shareText: "Took the Pick-Me Girl Test about a friend (no names 🤐). Verdict: {title}. Take it about yours (or yourself, if you're brave): {url}",
  faq: [
    {
      q: "What is a pick me girl?",
      a: "Slang for a woman who goes after men's approval at other women's expense: the “I'm not like other girls” act, laughing hardest at jokes about women, or putting her friends down when guys are around. The label blew up on TikTok in 2021 (Distractify reported the #PickMeGirl tag at almost 700 million TikTok views that July). It describes behavior, not a type of person, and plenty of us have done a pick-me thing at least once.",
    },
    {
      q: "Is liking sports, burgers or having guy friends pick-me behavior?",
      a: "No. Liking sports, burgers or video games, or having mostly guy friends, is just having preferences. It only turns into pick-me behavior when it comes with a put-down, like “I'm not like those girls who order a salad.” That's why this test only scores how she treats other women, including you.",
    },
    {
      q: "My friend is a pick me. What do I do?",
      a: "Start small and private. Name one specific moment, one-on-one, without the label (“when you told that story in front of the guys, it stung”), then notice how she responds. Calling her a pick-me, or raising it in the group chat, usually turns it into a fight about the word instead of the behavior. If nothing changes after you've said it once, you can move her from inner circle to fun-at-parties without announcing anything.",
    },
    {
      q: "Am I just jealous?",
      a: "Maybe a little, and that's human. Jealousy and a real pattern can exist at the same time. A useful check: are you upset about what she has, or about what she does to you? If what stings is her getting attention, that's worth sitting with. If it's being put down, ditched or made the joke, that's about her behavior, and you're allowed to want it to stop.",
    },
    {
      q: "How accurate is this pick me test?",
      a: "It's as accurate as your answers. It reads 12 real moments you've seen and scores only how she treats other women, including you. It can show you a pattern in those moments. It can't read her mind, and it isn't a diagnosis of anyone. If the result surprises you, look again at the moments behind it.",
    },
    {
      q: "Will she know I took this?",
      a: "No. There's no name field, nothing is sent to her, and your answers stay on your phone. If you share your result, the share card and text show only the verdict and a no-names caption, never your answers or a score about her.",
    },
    {
      q: "What's in the €1.99 Frenemy Decoder?",
      a: "The free result gives you her verdict and one of the 4 areas. The Frenemy Decoder adds all 4 area verdicts with every flagged answer quoted back, a 7-day drama-free plan with word-for-word lines, the Inner Circle / Fun-at-Parties / Slow Fade checklist, and a decoder for 8 classic lines. It's a one-time payment: no subscription, no account.",
    },
    {
      q: "Can I take the pick me test about myself?",
      a: "Yes. Read every “she” as “I” and answer honestly. Certified Girl's Girl means you're doing great. If a few of the put-down answers sound like you, you're in good company, and noticing it is the whole first step.",
    },
  ],
  related: {
    title: "Am I the Therapist Friend?",
    href: "/are-you-the-therapist-friend",
    cta: "Friendships feeling like a second job? Take this next",
  },
};
