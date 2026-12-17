import type { ExtraSection, Playbook, ScriptPack } from "../types";

// Products for "Is He Avoidant or Just Not Interested?"
// The tactical breakdown (price: lib/pricing.ts) "The Avoidant-or-Not Scorecard" (ids kept as "avoidant-breakdown" so past purchases still unlock):
//   4 verdicts + quoted answers (computed by the engine) and one playbook per result below.
// The script add-on (lib/pricing.ts) "The No-Chase Text Pack" (id "no-chase-scripts").
// Rules behind every line here: it reads the pattern in what SHE has seen and never claims to know his
// intent. It promises what she will see and do, never what he will do. No games: no jealousy bait, no fake
// unavailability, no tests designed to provoke him. She stops over-functioning, asks once, and watches.

/** In every playbook: the unlock bullets promise exactly 8 lines. */
const DECODER: ExtraSection = {
  title: "The Mixed-Signals Decoder: 8 Lines He Might Say",
  intro:
    "You can't know what he means by a line, and neither can anyone on TikTok. You can notice what it tells you, what it leaves out, and what happens next. Read each one by his actions, then use the calm reply if you need one.",
  items: [
    {
      label: "“I don't want to ruin it with labels.”",
      text: "Tells you: he doesn't want to define it right now. Doesn't tell you: why, or whether that changes. Watch: does he keep acting like a partner (plans, consistency, his real life), or does the effort drop after you ask? Reply: “What would ruining it look like to you?”",
    },
    {
      label: "“Let's see where it goes.”",
      text: "Tells you: he isn't committing to a direction. Doesn't tell you: whether he hopes it grows or likes it exactly where it is. Watch: whether it goes anywhere in the next month: more plans, more of his life, more consistency. If it stays exactly where it is, that's where it's going. Reply: “Love that. Where would you like it to go?”",
    },
    {
      label: "“I'm not looking for anything serious right now.”",
      text: "Tells you: exactly what it says, so take it at face value. Doesn't tell you: when “right now” ends, or if it ever does. It isn't a promise of later, and believing it the first time saves you months. Watch: whether he still wants girlfriend-level time from you on his schedule. Reply: “Thanks for being honest. I am, so I'll take that at face value.”",
    },
    {
      label: "“I've been swamped.”",
      text: "Tells you: something else took priority. Doesn't tell you: for how long, or where you'll be on the list after. Watch: real busy usually comes with a heads-up, or a rain check with an actual date. Vague busy doesn't. Reply: “Totally get it. What does a realistic week look like for you?”",
    },
    {
      label: "“hey stranger 👀”",
      text: "Tells you: he's thinking about you right now. Doesn't tell you: why he went quiet, or whether it'll happen again. Watch: does the comeback come with a plan, or just attention? Reply: “Hey! You went quiet for a bit. If you'd like to see me, ask me out properly 🙂”",
    },
    {
      label: "“wyd” (after 10 PM)",
      text: "Tells you: he's free right now. Doesn't tell you: whether he'd plan around you. Watch: has he ever asked you out before Wednesday for the weekend? Reply: “Not tonight! Free Saturday afternoon if you want to make a plan.”",
    },
    {
      label: "“I'm just bad at texting.”",
      text: "Tells you: texting isn't where his effort goes. Doesn't tell you: where it does go. Fair enough, but then plans, calls and follow-through should be carrying it. Watch: is he good at any of those? Reply: “No stress, I'm good at plans. Thursday at 7?”",
    },
    {
      label: "“I'm not ready for a relationship.”",
      text: "Tells you: he isn't, right now. Doesn't tell you: when, or if. Watch: whether he keeps acting like a boyfriend whenever it suits him. That combination is the one to step back from. Reply: “Thanks for telling me. I'm looking for one, so I'm going to step back.”",
    },
  ],
};

/** In every playbook: the unlock bullets promise 10 yes-or-no questions. */
const DAY7_CHECKLIST: ExtraSection = {
  title: "The Day-7 Stay-or-Walk Checklist",
  intro:
    "Run this on Day 7 of your plan. Answer from what happened this week, not from what he said once or how the best night felt. Yes or no. “Kind of” is a no.",
  items: [
    { label: "1.", text: "He started at least two conversations without you going first." },
    { label: "2.", text: "He suggested at least one plan with a day and a time." },
    { label: "3.", text: "The plan happened, or he rescheduled it himself with a new date." },
    { label: "4.", text: "After a close moment (a great date, a real talk), he stayed in touch within a day or two." },
    { label: "5.", text: "When you stepped back, he reached out with a plan, not just a meme or a 👀." },
    { label: "6.", text: "When you said what you want, he answered it clearly instead of changing the subject." },
    { label: "7.", text: "Something he does changed after that conversation, even something small." },
    { label: "8.", text: "You didn't have to reread a single text to work out what he meant." },
    { label: "9.", text: "You felt calmer this week than last week." },
    { label: "10.", text: "You'd be happy if the next month looked exactly like this week." },
    {
      label: "How to read it",
      text: "Count your yeses. If a question didn't come up this week, skip it and judge the rest the same way. Mostly yes (7–10): stay, and keep enjoying it with your eyes open. A split (4–6): run the same calm week once more, then this checklist again; if it's still split, the inconsistency is the answer. Mostly no (0–3): you gave it a fair, calm week, and he showed you what he has to give right now. You're allowed to want more.",
    },
  ],
};

/** Pull-back results: the do's and don'ts that keep her out of the loop. */
const HELPS_VS_BACKFIRES: ExtraSection = {
  title: "With a Pull-Back Pattern: What Helps, What Backfires",
  intro: "You can't fix his pattern. You can stop feeding the loop and give yourself a clear read.",
  items: [
    {
      label: "✅ Helps: space without punishment",
      text: "Let quiet stretches be quiet. When he comes back, be warm, not frosty and not overjoyed. Then raise the pattern once, calmly, on a good day, not in the middle of a silence.",
    },
    {
      label: "✅ Helps: one clear ask, said once",
      text: "“I'm looking for someone who stays consistent after we get close.” One sentence on a calm afternoon beats ten paragraphs at 1 AM.",
    },
    {
      label: "✅ Helps: noticing repair",
      text: "If he comes back and picks up the thread, even clumsily, say so: “Thanks for coming back to that. It means a lot.” Repair is the behavior you want more of.",
    },
    {
      label: "❌ Backfires: chasing the silence",
      text: "Double texts, “are we okay?” and long paragraphs tend to land as pressure, and in a pull-back pattern more pressure usually brings more distance, not less. You end up doing all the work and getting less clarity.",
    },
    {
      label: "❌ Backfires: tests and jealousy",
      text: "Mentioning other guys, pretending to be busy or going cold to see if he notices might get a burst of attention, but it teaches you both that distance is what gets results. That's the loop, with you running it.",
    },
    {
      label: "❌ Backfires: doing his part",
      text: "You can be patient, but you can't carry both sides. If the only progress happens when you push it, it isn't progress yet.",
    },
    {
      label: "📅 Decide your line while you're calm",
      text: "Pick it now, in writing: “If the silences still follow every good weekend by the end of next month, I'm out.” Deciding when you're calm protects you from deciding when you're hooked.",
    },
  ],
};

/** Low-effort and mixed results: count it, don't feel it. */
const EFFORT_LEDGER: ExtraSection = {
  title: "The Effort Ledger: Count It, Don't Feel It",
  intro:
    "Feelings blur, counts don't. Scroll back 14 days and fill these in honestly in your notes app. Then fill them in again on Day 7.",
  items: [
    { label: "Conversations he started", text: "Only the ones he opened. Replies to your messages don't count." },
    { label: "Plans he suggested with a day and a time", text: "“We should hang out sometime” doesn't count. “Friday at 8?” does." },
    { label: "Plans that actually happened", text: "And next to it, how many he cancelled or shrank at the last minute." },
    { label: "Texts before 10 PM vs after", text: "If most land late, you're getting his free time, not his planned time." },
    { label: "Times he followed up on something you told him", text: "“How did the interview go?” is effort. It means he was listening and remembered." },
    { label: "Who restarted it after a quiet patch", text: "If the answer is almost always you, write that down too." },
    {
      label: "How to read it",
      text: "If most of the numbers are yours, most of the effort is yours. That's true whether the reason is fear, a busy job or not being that into it.",
    },
  ],
};

/** Interested result: the work is on overthinking, not on him. */
const OVERTHINKING_CHECK: ExtraSection = {
  title: "Is It Him, or Is It My Anxiety? A 6-Step Check",
  intro: "For the moment a slow reply starts turning into a story. Run it before you text, not after.",
  items: [
    { label: "1. What actually happened?", text: "Facts only: “He replied 4 hours later than usual.” Not “he's losing interest.”" },
    { label: "2. Pattern or one-off?", text: "Once is a busy afternoon. Three times in similar moments is worth noticing." },
    { label: "3. What has he done this month?", text: "Weigh one slow reply against four weeks of plans kept. The month wins." },
    { label: "4. Would I read it this way if I'd slept?", text: "Tired, hungry or two drinks in, everything looks worse. Decide in the morning." },
    { label: "5. Can I ask instead of guess?", text: "“Hey, everything okay? You seemed quiet today.” Asking is cheaper than spiraling." },
    {
      label: "6. What calms me that isn't him?",
      text: "A walk, a friend, a show. If the only thing that settles you is his reply, that's worth working on for you, not because of him.",
    },
  ],
};

export const avoidantPlaybooks: Record<string, Playbook> = {
  avoidant: {
    headline: "In your answers, showing up isn't the problem. Staying close after the good nights is.",
    whatsHappening: [
      "Look at the timing in your scorecard below. The silences don't come after the bad dates. They come after the good ones: the great weekend, the deep talk, the first sleepover. And when you step back, he reappears. Low interest looks different: effort that never rises at all. In your answers it rises, then drops right after closeness.",
      "Attachment researchers call moves like this “deactivating strategies” (Mario Mikulincer and Phillip Shaver's work on adult attachment is the classic reference): when closeness starts to feel like a lot, some people create distance by going quiet, getting busy or finding something to criticize, until they feel steady again. It describes behavior, not a diagnosis. Your answers show the pattern; they can't show what's going on inside his head, and neither can his texts.",
      "What you can control is how much of it you carry. Chasing tends to feed the loop, because pursuit is exactly what can feel like pressure. So this week is seven calm steps, one a day: no games, no jealousy tricks, no tests designed to provoke him. By Day 7 you'll have made one clear invitation, named one need, and seen how he responds when you stop doing all the work.",
    ],
    litmusName: "The 7-Day Calm Test",
    litmus: [
      {
        day: 1,
        title: "Facts, not stories",
        action:
          "In your notes app, write his last five messages as facts (“Replied after 2 days. Said he'd been slammed.”), not meanings. Then mute the chat for the rest of the day.",
        watch: "How much of your day was going into decoding him. That's the headspace you're taking back this week.",
      },
      {
        day: 2,
        title: "Match, don't chase",
        action: "Reply when it suits your day, at roughly his length. No double texts, no questions whose only job is to keep the chat alive.",
        watch: "Whether the conversation keeps going when you stop carrying it. If it dies the moment you stop asking questions, write that down.",
      },
      {
        day: 3,
        title: "One clear, warm invitation",
        action: "Send one specific plan, then put your phone down: “I'd love to see you. Dinner Thursday at 8?”",
        watch: "A yes, or a real alternative with a day attached. “Maybe, let's see” with no follow-up is an answer too.",
      },
      {
        day: 4,
        title: "Keep your own week",
        action:
          "Make plans with friends and keep them. Don't hold evenings open in case he texts. This isn't playing hard to get. It's the life you'd be living anyway.",
        watch: "Whether he reaches out more when you're less available. Note it. A burst of attention when you're busy is the loop, not a change.",
      },
      {
        day: 5,
        title: "Name one need, once",
        action:
          "In person or by text, calmly: “I like you. I'm looking for someone who stays consistent after we get close. Is that something you want too?” Say it once. Don't explain it three times.",
        watch: "Does he ask a question, engage, or reassure you with something concrete? Or does he joke it away, change the subject or go quiet?",
      },
      {
        day: 6,
        title: "Let the quiet sit",
        action:
          "If he pulls back after Day 5, don't fill the gap with reassurance or a “sorry if that was a lot”. You said something reasonable. Let it stand.",
        watch: "Whether he comes back to it on his own, even clumsily. Repair, picking the thread back up without being chased, is one of the best signs you can get in this pattern.",
      },
      {
        day: 7,
        title: "Score the week",
        action:
          "Count three things: plans he started, plans he kept, and times he came back to repair without you prompting. Then run the Day-7 checklist above and read the two lists below.",
        watch: "Your body as well as his texts. Do you feel calmer than a week ago, or more anxious? That's data too.",
      },
    ],
    stayLabel: "Signs worth staying for",
    walkLabel: "Signs it's time to walk",
    stay: [
      "He took your Day-3 plan, or offered a real alternative with a day and a time.",
      "After your Day-5 message he asked about it, reassured you with something concrete, or changed something, even a little.",
      "He came back to repair after pulling away, without you prompting him.",
      "Good moments were followed by contact within a day or two, not a disappearing act.",
    ],
    walk: [
      "Every plan and every restart this week came from you.",
      "He went quiet after your Day-5 message, then came back with small talk as if you'd said nothing.",
      "He was most attentive when you were busy, and pulled away again as soon as you were warm.",
      "You spent more of the week anxious than happy, even on the good days.",
    ],
    closing:
      "A pull-back pattern isn't a life sentence, and it isn't your job to fix. If he wants to stay close, it will show in small, repeated steps toward you. If this week shows none, believe the week.",
    extras: [HELPS_VS_BACKFIRES, DECODER, DAY7_CHECKLIST],
  },
  "low-investment": {
    headline: "In your answers, this isn't a closeness problem. It's an effort problem dressed up as a mystery.",
    whatsHappening: [
      "Your answers don't show the push-pull of a pull-back pattern. Where they raise a flag, it's effort that never rose in the first place: late texts, last-minute plans, contact on his schedule. A pull-back needs a lean-in to pull back from, and in your answers the lean-in never really happened.",
      "So why does it feel so confusing? Inconsistent attention is more gripping than steady attention. Psychologists call it intermittent reinforcement: when a reward arrives unpredictably, we keep checking for it, the same principle B.F. Skinner described in his work on reward schedules, and the reason slot machines are hard to walk away from. The unpredictability, not the guy, is a big part of what keeps you refreshing the chat.",
      "The move isn't to try harder, and it isn't to play hard to get. It's to stop filling in the effort for him and look at what's left. Seven days, one calm step a day, no games. By Day 7 you'll have offered one real plan, said what you want once, and seen with your own eyes what's left when you stop filling in the gaps.",
    ],
    litmusName: "The 7-Day Effort Check",
    litmus: [
      {
        day: 1,
        title: "A day off from carrying it",
        action:
          "Don't start a conversation today. It's not a game or a test, just one day off from being the one who keeps it going. If he writes, reply kindly and briefly.",
        watch: "Whether he starts anything on his own, and how much lighter your day feels when you're not the engine.",
      },
      {
        day: 2,
        title: "Fill in the ledger",
        action: "Open the Effort Ledger above and fill it in for the last 14 days: who started what, what time, and whether a plan came with it.",
        watch: "If most of his texts land after 10 PM, or right before a free evening, you're getting his free time, not his planned time.",
      },
      {
        day: 3,
        title: "Offer a daytime plan",
        action: "Suggest something in daylight with a day and a time: “Coffee Saturday at 11? I know a good place.”",
        watch: "Does he lock it in, counter with a real alternative, or steer it back to late and last-minute?",
      },
      {
        day: 4,
        title: "Answer the 11 PM ask with what you want",
        action:
          "If a late “wyd” or a same-night invite arrives and it's not what you want, say so honestly: “Not tonight. I'd love to see you Saturday afternoon though.” No apology, no essay.",
        watch: "Does he take Saturday, or go quiet until the next late-night ping? If no late ask comes this week, note that too: it means the 11 PM texts weren't the whole story.",
      },
      {
        day: 5,
        title: "Say what you want",
        action: "Once, plainly: “I'm looking for something with real plans and real effort. Is that what you want too?”",
        watch: "A straight answer, or “let's see where it goes”? Treat vague as a no until his actions say otherwise.",
      },
      {
        day: 6,
        title: "Let it be quiet",
        action: "No follow-up, no “just checking you saw my message”. Spend the evening on something you'd do if he didn't exist.",
        watch: "Whether he fills the space or lets it stay empty.",
      },
      {
        day: 7,
        title: "Run the numbers",
        action: "Fill in the Effort Ledger again for this week, run the Day-7 checklist above, then read the two lists below.",
        watch: "If he started nothing, planned nothing and kept nothing this week, the week has answered the question for you.",
      },
    ],
    stayLabel: "Signs the effort is real",
    walkLabel: "Signs to stop waiting",
    stay: [
      "He started conversations on his own this week, and not just late at night.",
      "He took a daytime plan and showed up.",
      "He gave you a clear answer about what he wants, even if it wasn't the one you hoped for, and his actions matched it.",
    ],
    walk: [
      "Contact only happened late, last-minute, or when you started it.",
      "He answered “what do you want?” with “let's see where it goes”, and nothing changed.",
      "He went quiet after you said no to a late-night plan.",
      "Your ledger for this week looks exactly like the last two.",
    ],
    closing:
      "Someone who wants to see you makes it easy to see you. If this week made it obvious that he doesn't, that's not a verdict on you. It's information, and it frees up your Saturdays for someone who does.",
    extras: [EFFORT_LEDGER, DECODER, DAY7_CHECKLIST],
  },
  mixed: {
    headline: "Fear or apathy? You don't have to solve that. Judge the effort.",
    whatsHappening: [
      "Your answers show two things at once. Some of the time he pulls back right after you get close and turns up again when you step away. The rest of the time, the effort just isn't there to begin with: late texts, vague plans, you doing most of the work. That's why every article you've read about him fits a little and none of them fit completely.",
      "Here's the plot twist: you don't need to know which one it is. Whether it's fear of closeness or plain low interest, the effort you're getting is the same, and effort is the only part you can actually see. Working out his reasons keeps you up at night. Counting what he does gets you an answer.",
      "So this week is about effort, not diagnosis. Seven calm steps, one a day: no games, no jealousy tricks, no tests designed to provoke him. By Day 7 you'll have offered one real plan, said what you want once, and counted what came back. Whatever the reason behind it, you'll have seen what he does when you stop carrying it.",
    ],
    litmusName: "The 7-Day Effort Test",
    litmus: [
      {
        day: 1,
        title: "Stop solving him",
        action:
          "Close the attachment-style tabs. Write down the one question you actually need answered this week: “Does he make consistent effort with me?” That's the only question.",
        watch: "How often you catch yourself guessing his reasons. Each time, swap the guess for one fact: what did he actually do?",
      },
      {
        day: 2,
        title: "Fill in the ledger",
        action: "Open the Effort Ledger above and fill it in honestly for the last 14 days.",
        watch: "Whether the numbers match the story you've been telling your friends. Often there's less there than it felt like.",
      },
      {
        day: 3,
        title: "Match his pace",
        action: "Reply at the length and speed he texts. No double texts, no paragraphs in answer to a “lol”.",
        watch: "Whether the conversation keeps going when you're not carrying it, and how much headspace you get back. Either way, you learn something.",
      },
      {
        day: 4,
        title: "One real plan",
        action: "One specific invitation, then leave it: “I'd like to see you. Drinks Thursday at 7?”",
        watch: "A yes, a real counter-offer with a date, or something vague. A last-minute cancel counts as vague.",
      },
      {
        day: 5,
        title: "Say what you want, once",
        action: "Plainly, no speech: “I'm looking for something consistent, where we both make plans. Is that what you want too?”",
        watch: "A clear answer plus a change in effort is the only combination that counts. Nice words with the same effort is still the same effort.",
      },
      {
        day: 6,
        title: "Don't fill the gap",
        action: "If it goes quiet, let it. Make plans with people who are easy to make plans with.",
        watch: "Whether he picks the thread back up with a plan or just a meme. A meme is attention, not effort.",
      },
      {
        day: 7,
        title: "Count, then decide",
        action:
          "Fill in the Effort Ledger for this week, run the Day-7 checklist above and read the two lists below. Decide from the count, not from the best night you've had.",
        watch: "If the count is low, it's low whether the reason is fear or apathy. You're allowed to want more than that.",
      },
    ],
    stayLabel: "Signs the effort is rising",
    walkLabel: "Signs it's the same as always",
    stay: [
      "He suggested a plan with a day and a time, and kept it.",
      "After you said what you want, his effort changed in a way you could count.",
      "When he went quiet, he came back with a plan or a real apology, not just a meme.",
    ],
    walk: [
      "Your ledger is mostly you: you started it, planned it and restarted it.",
      "He said the right things on Day 5, and nothing else changed.",
      "The only bursts of attention came when you were busy.",
    ],
    closing:
      "You don't need to know whether it's fear or apathy to know whether it's enough. Judge the effort, and let the effort decide.",
    extras: [EFFORT_LEDGER, DECODER, DAY7_CHECKLIST],
  },
  interested: {
    headline: "He's showing up. The work now is letting yourself enjoy it.",
    whatsHappening: [
      "Your answers describe steady effort that doesn't drop after you get close: contact you don't have to decode, plans that actually happen, and warmth after the good nights instead of silence. No pull-back pattern, no low-effort pattern. That's what interested looks like, even if it feels unfamiliar.",
      "If you've dated hot-and-cold people before, steady can feel boring, or even suspicious, at first. When you're used to waiting and wondering, the uncertainty can start to feel like chemistry, so calm feels like something's missing. It isn't. That feeling usually fades when you let consistency be consistency.",
      "The risk in a result like yours usually isn't him. It's overthinking turning a good thing into a project: rereading, testing, pulling back first so you can't be left. This week is a secure week: seven small steps to stay yourself, say what you want, and enjoy someone who's showing up. No tests required.",
    ],
    litmusName: "The 7-Day Secure Week",
    litmus: [
      {
        day: 1,
        title: "Catch the stories",
        action: "Each time you start writing a story about a delay or a short text, run the 6-step check above, then compare the story with what he actually did.",
        watch: "How often the story turned out to be true. Probably rarely.",
      },
      {
        day: 2,
        title: "Text like yourself",
        action: "Reply when you want to, how you want to. No strategic waiting, no drafting in your notes app.",
        watch: "How he responds when you're relaxed. Usually, more of the same.",
      },
      {
        day: 3,
        title: "Say one specific appreciation",
        action: "Tell him one thing you liked, specifically: “I loved that you remembered my interview and asked how it went.”",
        watch: "Whether he receives it warmly. Steady people usually do.",
      },
      {
        day: 4,
        title: "Share something small and real",
        action: "One honest feeling or story you'd normally keep to yourself.",
        watch: "Does he meet it with curiosity? That's the base everything else gets built on.",
      },
      {
        day: 5,
        title: "Make the plan yourself",
        action: "Be the one to suggest the plan this time. Interest goes both ways.",
        watch: "How easy it feels when both people are invested. That ease is the point.",
      },
      {
        day: 6,
        title: "State a small need early",
        action: "Something small, said simply: “I like a quick text when plans change.”",
        watch: "Whether he adjusts. Small adjustments now are a good sign for bigger conversations later.",
      },
      {
        day: 7,
        title: "Check in with yourself",
        action: "Ask: am I calmer around him than with past partners? Am I more myself, or less? Then run the Day-7 checklist above.",
        watch: "Calm is a good sign, not a boring one.",
      },
    ],
    stayLabel: "You're in good shape if",
    walkLabel: "Keep an eye on",
    stay: [
      "You feel more like yourself around him, not less.",
      "He responds to small needs with small, real changes.",
      "Disagreements end in repair, not days of silence.",
    ],
    walk: [
      "Consistency quietly turning into excuses over the coming weeks.",
      "Your needs being met with defensiveness instead of curiosity.",
      "You shrinking or going quiet to keep the peace.",
    ],
    closing:
      "Good relationships rarely feel like a rollercoaster. If this one feels like solid ground, that's not a lack of chemistry. It's what steady feels like.",
    extras: [OVERTHINKING_CHECK, DECODER, DAY7_CHECKLIST],
  },
};

export const noChaseScriptPack: ScriptPack = {
  title: "The No-Chase Text Pack",
  intro:
    "Twelve moments, two replies each. Send the first one: it's calm, warm and complete on its own. Only use the firmer one if he dodges, jokes it away or pushes back. Every line is written so you never have to explain yourself twice, and none of them involve a game.",
  firstLabel: "Send this",
  firmerLabel: "If he dodges or pushes back",
  rules: [
    "One message, then wait. Don't follow your own text, and don't explain it twice.",
    "Send the firmer one only if he dodges the first. Silence isn't a dodge. Silence is an answer.",
    "Nothing angry, tipsy or after midnight. Draft it, sleep, decide at lunch.",
    "These are for clarity, not games: no jealousy bait, no fake unavailability, no tests. Only send what you mean.",
  ],
  // The first three are previewed at checkout (scenarios + the full first reply of #1): keep the strongest here.
  scripts: [
    {
      id: "hey-stranger",
      scenario: "He's back with “hey stranger 👀” after days of silence",
      why: "Warm enough to keep the door open, specific enough that disappearing doesn't become the new normal. The next move, a real plan, is his.",
      first: "Well hey, stranger yourself 👀 You went quiet for a few days there. If you'd like to see me, ask me out properly: a day, a time, a place.",
      firmer:
        "I like you, but disappearing for days and coming back with “hey stranger” doesn't work for me. If you want to see me, make a plan. If not, no hard feelings.",
    },
    {
      id: "wyd",
      scenario: "The 11 PM “wyd”",
      why: "Turns a late-night ping into a daytime invitation. If he wants to see you, he now knows how. If he doesn't take it, you have your answer without an argument.",
      first: "Not tonight 😴 But I'm free Saturday afternoon if you want to actually hang out.",
      firmer: "I'm not really a late-night-text person. If you'd like to see me, ask me earlier in the week and make a plan. I'm happy to say yes to that.",
    },
    {
      id: "labels",
      scenario: "“I don't want to ruin it with labels”",
      why: "Asks what he means instead of debating him. A curious question gets you more information than any argument would.",
      first: "I hear you. What would “ruining it” look like to you? Genuinely asking.",
      firmer:
        "Not wanting a label right now is okay. Not wanting to talk about where this is going at all doesn't work for me. I'd rather know than guess.",
    },
    {
      id: "cancel",
      scenario: "He cancels last minute (again)",
      why: "No anger, and no rescheduling on his behalf. You hand the next move back, so you find out whether he makes it.",
      first: "No worries. When you've got a day you're sure about, let me know.",
      firmer:
        "Plans have fallen through last minute a few times now, and I'm not going to keep holding evenings open. If you want to see me, pick a day you can commit to.",
    },
    {
      id: "swamped",
      scenario: "“I've been swamped” (after five days of nothing)",
      why: "Takes busy at face value and asks a practical question. Real busy has a shape you can plan around. Vague busy usually doesn't.",
      first: "Totally get busy. What does a realistic week look like for you once it calms down?",
      firmer:
        "Busy I get. Five days without a single text doesn't work for me, though. I'm looking for someone who makes a little room, even in busy weeks.",
    },
    {
      id: "after-closeness",
      scenario: "He goes quiet right after a really good weekend",
      why: "One warm message with nothing to answer, then nothing. You don't chase the silence, and you don't punish it. If it keeps happening, the firmer one names it with curiosity instead of blame.",
      first: "Had a really good time this weekend. Hope your week's going well.",
      firmer: "I've noticed things go quiet right after we get close. I'm not upset, I'd just like to understand it. Do you notice it too?",
    },
    {
      id: "ask",
      scenario: "You want to ask where this is going, without a speech",
      why: "Short, light and impossible to misread. It asks about direction, not for a label tonight, which makes an honest answer easier to give.",
      first: "Quick one, no pressure: I'm enjoying this, and I'm looking for something that's going somewhere. Are we on the same page?",
      firmer: "I'm not asking for a label tonight, just a straight answer. If you're not looking for the same thing, that's okay. I'd just rather know now.",
    },
    {
      id: "not-serious",
      scenario: "“I'm not looking for anything serious right now”",
      why: "Believes him the first time, which is the most respectful thing you can do for both of you. The firmer one is for when he wants to keep things exactly as they are.",
      first: "Thanks for being straight with me. I am looking for something serious, so I think we want different things.",
      firmer: "I hear that you like me. But “nothing serious” and what I want don't fit, and I'm not going to wait around for a “yet”.",
    },
    {
      id: "step-back",
      scenario: "He's suddenly all in the moment you step back",
      why: "Welcomes the effort without joining the push-pull. You point it at a real plan and see whether it holds.",
      first: "Ha, look who's chatty 😄 I'm free Saturday if you want to make a plan.",
      firmer: "I've noticed you show up most when I step back. I'm not going to play hot-and-cold. I want someone who shows up either way.",
    },
    {
      id: "feelings",
      scenario: "You share something real and he goes cold or changes the subject",
      why: "Asks to be heard, not fixed. That's a much smaller ask, and how he handles a small ask tells you a lot.",
      first: "I'm not asking you to fix anything. I just wanted you to know what's going on with me.",
      firmer:
        "When I share something real and it gets brushed off, I end up feeling alone in this. I need someone who can sit with the hard stuff for a minute too.",
    },
    {
      id: "exit",
      scenario: "You're done, and you want to leave with your dignity intact",
      why: "Clear, kind and final. No list of everything he did, nothing to argue with, nothing you'll cringe at later. If he pushes back or promises to change, the firmer one closes it without reopening the debate.",
      first: "I've really enjoyed getting to know you, but I'm looking for something more consistent than this. I'm going to step back. I wish you well.",
      firmer: "I hear you, and I appreciate it. My answer's the same, though. Take care of yourself.",
    },
    {
      id: "comeback",
      scenario: "He's back weeks after you ended it",
      why: "Polite and warm without reopening the whole debate. If something has really changed, a paragraph isn't the proof. What he does next is.",
      first: "Good to hear from you. Hope you're doing well.",
      firmer: "I'm glad you're well. My answer hasn't changed: I'm looking for something consistent, and I don't think that's us.",
    },
  ],
  extras: [
    {
      title: "Before You Hit Send: The 4-Question Check",
      items: [
        { label: "1. Is it about something he did?", text: "Not what you think it means, not a list of everything since March. One thing he did." },
        { label: "2. Am I asking for a plan, or for reassurance?", text: "A plan has a yes or no answer. “Do you even like me?” doesn't, and usually gets a non-answer." },
        { label: "3. Would I be fine if he screenshotted it?", text: "Assume he might. If it still reads calm and fair, send it." },
        { label: "4. Is it after midnight, or after two drinks?", text: "Draft it, sleep, decide at lunch. Nothing in this pack expires overnight." },
      ],
    },
    {
      title: "6 Bonus One-Liners",
      intro: "Smaller moments, one line each.",
      items: [
        { label: "“We should go to Lisbon sometime.” (No plan this week.)", text: "“Love that. Let's start smaller: dinner next week?”" },
        { label: "A heart on your story after a week of silence", text: "Nothing. A reaction isn't a conversation. If he wants one, he can start it." },
        { label: "“I miss you” at 1 AM", text: "Reply the next morning, not at 1 AM: “That's sweet. I'm free Saturday if you'd like to see me.”" },
        { label: "“Why are you being distant?”", text: "“Not distant, just matching the pace. Happy to see more of each other if you'd like that too.”" },
        { label: "“Can't we just keep things how they are?”", text: "“I've liked how things are. I'm also looking for them to grow. If that's not on the table, I'd rather know.”" },
        { label: "“You deserve someone better than me.”", text: "“Thanks for being honest. I'll take your word for it.”" },
      ],
    },
  ],
};
