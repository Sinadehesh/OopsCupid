import type { ExtraSection, Playbook, ScriptPack } from "../types";

// Products for "Is He a Mama's Boy… or Just Close to His Mom?" (Dec 7)
// The tactical breakdown (price: lib/pricing.ts) "The Mom-or-Me Scorecard" (id "mamas-boy-scorecard"): 4 verdicts + quoted answers (computed by
//   the engine) and one playbook per result below.
// The script add-on (lib/pricing.ts) "The “That's Just How She Is” Script Pack" (id "mom-scripts").
// Rules behind every line: being close to his mom is never the problem. Nothing here asks her to change
// or asks him to choose. It asks him to put the couple first in specific moments, and lets her see what
// he does. It promises what she will see and do, never what he or his mom will do.

/** In every playbook: the unlock bullets promise exactly 8 lines. */
const DECODER: ExtraSection = {
  title: "What His Reaction Means: 8 Things He Might Say",
  intro:
    "When you raise his mom, you'll probably hear one of these. None of them settles anything on its own. Notice what it tells you, what it leaves out, and what he does next. Then use the calm reply if you need one.",
  items: [
    {
      label: "“You just don't like her.”",
      text: "Tells you: he hears criticism of her, not a request from you. Doesn't tell you: whether he'd act on the request if it were framed differently. Watch: does he come back to what you actually asked, once he's calmer? Reply: “I do like her. This isn't about her, it's about how we decide things. Can we talk about that part?”",
    },
    {
      label: "“She means well.”",
      text: "Tells you: he's defending her intentions, which may be completely true. Doesn't tell you: whether he's willing to change what happens. Watch: whether “she means well” is the start of the conversation or the end of it. Reply: “I'm sure she does. I'm talking about what happens, not what she means.”",
    },
    {
      label: "“That's just how she is.”",
      text: "Tells you: he's used to it, and expects you to get used to it too. Doesn't tell you: whether he's ever tried asking her for something different. Watch: whether he'll try once, kindly. Reply: “Maybe it is. I'm asking how we handle it, not for her to be different.”",
    },
    {
      label: "“You're overreacting.”",
      text: "Tells you: it doesn't feel big to him. Doesn't tell you: whether he'll take it seriously because it's big to you. Watch: whether he asks why it matters, or keeps arguing about whether it should. Reply: “It might be small to you. It isn't to me, and I'd like you to take that seriously.”",
    },
    {
      label: "“She's my mom.”",
      text: "Tells you: the loyalty feels non-negotiable to him, which is understandable. Doesn't tell you: whether he understands you're not asking him to love her less. Watch: does he hear the difference between closeness and decisions? Reply: “I know. I'm not asking you to love her less. I'm asking for us to come first on the things that are ours.”",
    },
    {
      label: "“I'll talk to her.”",
      text: "Tells you: he agrees, in principle. Doesn't tell you: when, or whether he will. Watch: the next week, not the promise. If nothing changes and the topic is dropped, that's an answer. Reply: “Thank you. When do you think you'll be able to?”",
    },
    {
      label: "“Why does it bother you so much?”",
      text: "Tells you: he's genuinely puzzled, or deflecting. Both are possible. Doesn't tell you: which, until you answer. Watch: whether he listens to the answer. Reply: “Because it makes me feel like a guest in our relationship. That's the feeling I'd like to change.”",
    },
    {
      label: "“She's on her own, she's only got me.”",
      text: "Tells you: he feels responsible for her, which deserves respect. Doesn't tell you: whether there's room for you too. Watch: whether he can look after her and still make decisions with you. Reply: “I want you to look after her. I'd like us to plan how, together, so I'm part of it too.”",
    },
  ],
};

/** In every playbook: the unlock bullets promise 10 yes-or-no questions. */
const DAY7_CHECK: ExtraSection = {
  title: "The Day-7 Check",
  intro:
    "Run this on Day 7 of your plan. Answer from what happened this week, not from what he promised or how the best evening felt. Yes or no. “Kind of” is a no.",
  items: [
    { label: "1.", text: "He raised at least one thing with his mom himself, without you having to." },
    { label: "2.", text: "A plan that affects you both was made with you before anyone told his mom." },
    { label: "3.", text: "Something private between you two stayed between you two." },
    { label: "4.", text: "When his mom's wishes and yours were different, he talked to you first." },
    { label: "5.", text: "He did at least one job she used to do for him, himself." },
    { label: "6.", text: "He didn't compare you to his mom, out loud or in a joke." },
    { label: "7.", text: "When you raised it, he asked questions before defending her." },
    { label: "8.", text: "Something he does changed after that conversation, even something small." },
    { label: "9.", text: "You didn't have to manage his mom's feelings for him." },
    { label: "10.", text: "You felt more like a team this week than last week." },
    {
      label: "How to read it",
      text: "Count your yeses. If a question didn't come up this week, skip it. Mostly yes (7 to 10): it's moving, keep going. A split (4 to 6): run the same week once more, then check again; if it's still split, it's worth a conversation with a couples therapist, together. Mostly no (0 to 3): the pattern isn't shifting yet, and every step this week came from you. Believe the week.",
    },
  ],
};

/** Mom-first and both: what he can actually say to her. */
const BOUNDARY_LINES: ExtraSection = {
  title: "Boundary Lines He Can Use",
  intro:
    "Often he wants to back you and has no idea how, because saying no to his mom has never felt allowed. Share these if he asks. They're kind, short, and don't leave room for “your girlfriend made you say that”.",
  items: [
    { label: "For the key", text: "“Mom, we love seeing you. Can you text before you come round, so we can make sure we're in?”" },
    { label: "For holidays", text: "“We've decided to do Christmas Eve with you and Christmas Day with her family this year. We're really looking forward to it.”" },
    { label: "For big decisions", text: "“I know you mean well. This is something we're deciding together, and we'll tell you when we have.”" },
    { label: "For your fights", text: "“I'd rather not talk about our arguments. We're sorting it out between us.”" },
    { label: "For the digs", text: "“I love her cooking, Mom. Can we leave that one there?” Said lightly, then a change of subject." },
    { label: "For money", text: "“That's between the two of us, but thank you for asking.”" },
    {
      label: "The rule that makes them work",
      text: "He says them, not you, and he says them as “we”. A boundary from his partner sounds like a takeover; the same words from her son sound like a grown-up.",
    },
  ],
};

/** Looked-after: handing jobs back to him, not back to his mom. */
const HAND_IT_BACK: ExtraSection = {
  title: "The Hand-It-Back List",
  intro:
    "Jobs that often travel from a mom to a partner, and how to hand each one to him whole: the thinking as well as the doing. Pick three this week, not all of them.",
  items: [
    { label: "His laundry and ironing", text: "His clothes, his basket, his laundry. Show him the machine once if he asks. Then it's his." },
    { label: "His appointments", text: "Dentist, doctor, haircut, car service. He books them, he remembers them. No reminders from you." },
    { label: "His family's birthdays", text: "Cards and presents for his family are his to remember and buy, including his mom's." },
    { label: "Visits to his family", text: "He suggests the dates, checks them with you, and confirms with his mom." },
    { label: "His paperwork", text: "Passport, insurance, bills in his name. If his mom still pays one “because it's easier”, he takes it over." },
    { label: "Meals he expects", text: "If he misses his mom's cooking, he learns one recipe from her. That's a lovely thing to do together, and it's his." },
    { label: "Christmas logistics", text: "If you're going to his family's, he plans the travel, the presents for his side, and the timings." },
    {
      label: "If it slides back to her",
      text: "Name it kindly: “I meant yours, not your mom's.” The point isn't to move the job, it's to make it his.",
    },
  ],
};

/** Close: keep it good before the big moments. */
const KEEP_IT_GOOD: ExtraSection = {
  title: "The Keep-It-Good Check-In",
  intro:
    "Family usually gets tested at big moments, not ordinary weeks. Six questions to talk through on a relaxed evening, before any of them arrive.",
  items: [
    { label: "1. Holidays", text: "How will we split Christmas and other holidays between our families, and how do we decide each year?" },
    { label: "2. Visits", text: "How often feels right to see each family, and who sets it up?" },
    { label: "3. Money", text: "If either family ever needs money, how would we decide together?" },
    { label: "4. Care", text: "If one of our parents needed looking after, what would we want that to look like?" },
    { label: "5. Big decisions", text: "Moving, a wedding, children: what do we share with family before it's decided, and what after?" },
    { label: "6. Disagreements", text: "If one of our families upsets the other one of us, how do we want to handle it?" },
  ],
};

export const mamasBoyPlaybooks: Record<string, Playbook> = {
  "mom-first": {
    headline: "In your answers, it was never about how much he loves her. It's who comes first when you two disagree.",
    whatsHappening: [
      "Look at your scorecard below. The flags aren't about how often he calls her. They're about what happens when her wishes and yours pull different ways: plans made at hers before you were asked, your fights reaching her, a key he can't take back. That's the pattern couples therapists see most with in-laws, and it's about where the line sits between the family he grew up in and the one he's making with you.",
      "Family therapists call the healthy version “differentiation”, a term from Murray Bowen: staying close to your family while still making your own decisions. Some people learn it late, often because saying no to a parent never felt allowed. That's why it's his job, not yours. You can't set a boundary with his mom on his behalf, and trying usually makes you the villain in her story.",
      "So this week isn't about her at all. It's seven small steps that ask him to put the two of you first in specific, everyday moments, and let you see whether he can. No ultimatums, no making him choose between you, nothing he can fairly call an attack on his mom.",
    ],
    litmusName: "The 7-Day Team-First Plan",
    litmus: [
      {
        day: 1,
        title: "Facts, not feelings",
        action:
          "In your notes app, write down the last three times her wishes and yours clashed, as facts: “Christmas: decided at his mom's before we talked.” No meanings, no adjectives.",
        watch: "Whether it's three different things, or the same thing three times. The same thing is your example for Day 3.",
      },
      {
        day: 2,
        title: "Notice the good",
        action: "Tell him one thing you genuinely like about how he is with his mom: “I love how you look out for her.”",
        watch: "How he responds when his closeness to her is appreciated, not attacked. This is the ground the Day-3 conversation stands on.",
      },
      {
        day: 3,
        title: "Say it once, calmly",
        action:
          "On a calm day, not straight after a visit: “I love that you're close to your mom. I need us to decide things together first, and then tell her. Like [your example]. Can we try that?” Say it once. Don't explain it three times.",
        watch: "Does he ask what you mean, or defend her straight away? Questions are a good sign. If you hear “you just don't like her”, it's in the decoder below.",
      },
      {
        day: 4,
        title: "One small, specific ask",
        action: "Pick one concrete change from your example: “Next time she wants to come round, can you ask her to text first?”",
        watch: "Whether he does it himself, asks you to do it, or forgets. Doing it himself, even awkwardly, is the whole point.",
      },
      {
        day: 5,
        title: "Don't do his part",
        action: "If his mom calls you about something between her and him, pass it back kindly: “That's one for him, I'll tell him you called.”",
        watch: "Whether he picks it up, or lets it sit until you do.",
      },
      {
        day: 6,
        title: "Let him handle a moment",
        action: "If a clash comes up, step back and let him speak to his mom. Don't rescue it or script it unless he asks for the lines below.",
        watch: "What he does when it's his job and nobody else's.",
      },
      {
        day: 7,
        title: "Score the week",
        action: "Run the Day-7 Check below. Count the times he backed the two of you without being asked, and the times you had to ask.",
        watch: "How you feel as well as what happened: more like a team, or more like a guest?",
      },
    ],
    stayLabel: "Signs it's moving",
    walkLabel: "Signs it isn't",
    stay: [
      "He asked what you meant on Day 3, rather than defending her straight away.",
      "He did the Day-4 ask himself, even awkwardly.",
      "At least one decision this week was made with you first.",
      "He told you something his mom said, rather than telling his mom something you said.",
    ],
    walk: [
      "Every conversation about it turned into “you just don't like her”.",
      "Private things kept reaching his mom after you'd asked.",
      "He agreed on Day 3 and nothing had changed by Day 7.",
      "You were the one managing his mom's feelings, so he didn't have to.",
    ],
    closing:
      "A man can love his mom and still choose you. That's the whole ask. If he wants to learn it, you'll have seen small steps this week. If every step had to come from you, believe the week, and consider talking it through with a couples therapist, together.",
    extras: [BOUNDARY_LINES, DECODER, DAY7_CHECK],
  },
  "looked-after": {
    headline: "In your answers, this isn't loyalty. It's a lifetime of being looked after, now arriving at your door.",
    whatsHappening: [
      "Look at your scorecard below. Most of your flags aren't about whose side he's on. They're about care: shirts, meals, appointments and Christmas plans his mom used to handle, now drifting to you. He isn't scheming. He's simply never had to do them, so they don't feel like his.",
      "The sociologist Allison Daminger calls the planning side of housework “cognitive labor”: noticing what needs doing, remembering it, organizing it. It's invisible and it's tiring, and when one person has always been looked after, it tends to slide to whoever is nearest. The fix isn't doing it better or doing it with a sigh. It's handing it back, whole.",
      "So this week you hand over three jobs for good, the thinking as well as the doing. Not back to his mom: to him. You'll see what he does when a job is genuinely his, which tells you far more than any argument about it.",
    ],
    litmusName: "The 7-Day Hand-It-Back Plan",
    litmus: [
      {
        day: 1,
        title: "Make the list",
        action:
          "Write down every job of his that's landed on you since you met: appointments, birthdays, his laundry, Christmas, the grocery shopping. Mark the ones his mom used to do.",
        watch: "How long the list is, and how many of the jobs he'd even notice if you stopped.",
      },
      {
        day: 2,
        title: "Pick three",
        action: "Choose three whole jobs to hand back, thinking included. For example: his appointments, his own laundry, and planning the next visit to his family.",
        watch: "Which ones you feel nervous about dropping. That's usually where most of the load is.",
      },
      {
        day: 3,
        title: "Hand them over, once",
        action:
          "Calmly: “I've noticed I've taken on a lot of things your mom used to do for you. I don't want to be the replacement. From now on, [the three jobs] are yours, start to finish. I won't remind you.”",
        watch: "Does he ask how, laugh it off, or call his mom? All three are information.",
      },
      {
        day: 4,
        title: "Don't catch it",
        action: "If something slips, let it slip. No reminders, no quietly doing it, no “I'll just do it this once”.",
        watch: "What happens to a job when nobody catches it for him.",
      },
      {
        day: 5,
        title: "Not back to Mom",
        action: "If a job drifts back to his mom (“Mom said she'd book it”), name it kindly: “I meant yours, not hers. You've got this.”",
        watch: "Whether he takes it on, or finds someone else to hand it to.",
      },
      {
        day: 6,
        title: "Notice the effort",
        action: "If he does one of the three, even clumsily, say thank you once and leave it. No correcting how he folded it.",
        watch: "Whether he keeps going when nobody's checking.",
      },
      {
        day: 7,
        title: "Score the week",
        action: "Run the Day-7 Check below. Count which of the three jobs he did himself, start to finish.",
        watch: "How much lighter your week felt, or didn't.",
      },
    ],
    stayLabel: "Signs it's moving",
    walkLabel: "Signs it isn't",
    stay: [
      "He did at least one of the three jobs start to finish.",
      "He asked how something works, instead of asking you to do it.",
      "When a job slipped, he fixed it himself.",
      "He didn't hand the job back to his mom.",
    ],
    walk: [
      "All three jobs ended up back with you or with his mom.",
      "He laughed it off on Day 3 and nothing changed.",
      "You heard “you're better at it” or “just remind me”.",
      "You felt like his mom's replacement all week.",
    ],
    closing:
      "Being looked after his whole life isn't a crime. Staying looked after, by you, is a choice. If he wants an equal partnership, three jobs is a fair start, and this week has shown you whether he'll pick them up.",
    extras: [HAND_IT_BACK, DECODER, DAY7_CHECK],
  },
  both: {
    headline: "In your answers, she comes first and she still looks after him. Two problems that feel like one.",
    whatsHappening: [
      "Your scorecard shows two things at once: his mom coming first when your wishes clash, and her old jobs landing on you. They feel like one big tangle, but they're two separate patterns, and they need different conversations.",
      "Start with loyalty. Housework can be renegotiated any week; whether the two of you come first shapes every decision you'll make together, from Christmas and money to where you live. Family therapists call the healthy version “differentiation”, after Murray Bowen: staying close to your family while still making your own decisions. It's a skill, and it's his to learn.",
      "So this week focuses on the one conversation that matters most, with one job handed back on the side. You'll come out of it knowing whether he can put the two of you first, which tells you whether the laundry conversation is worth having next.",
    ],
    litmusName: "The 7-Day Loyalty-First Plan",
    litmus: [
      {
        day: 1,
        title: "Facts, not feelings",
        action: "Write down the last three times her wishes and yours clashed, as facts, and separately, the jobs of hers that moved to you.",
        watch: "Which list makes you angrier. That's usually the one to start with, and for most people it's the first one.",
      },
      {
        day: 2,
        title: "Notice the good",
        action: "Tell him one thing you genuinely like about how he is with his mom.",
        watch: "How he responds when his closeness to her is appreciated. It makes Day 3 easier to hear.",
      },
      {
        day: 3,
        title: "Say it once, calmly",
        action:
          "On a calm day: “I love that you're close to your mom. I need us to decide things together first, and then tell her. Like [your example]. Can we try that?”",
        watch: "Questions, or an instant defense of her. The decoder below covers what he might say.",
      },
      {
        day: 4,
        title: "One specific ask",
        action: "Ask for one concrete change from your example, for him to do himself: a text before visits, or a plan made with you first.",
        watch: "Whether he does it himself, asks you to, or forgets.",
      },
      {
        day: 5,
        title: "Hand back one job",
        action: "Pick the one job of hers you resent most and hand it to him, whole: “From now on this one's yours. I won't remind you.”",
        watch: "Whether it becomes his, or drifts back to you or to his mom.",
      },
      {
        day: 6,
        title: "Let him handle a moment",
        action: "If a clash with his mom comes up, step back and let him speak. Share the boundary lines below only if he asks.",
        watch: "What he does when it's his job and nobody else's.",
      },
      {
        day: 7,
        title: "Score the week",
        action: "Run the Day-7 Check below. Count the times he backed the two of you, and whether the handed-back job stayed his.",
        watch: "Whether you feel more like a team, or still like the referee and the cleaner.",
      },
    ],
    stayLabel: "Signs it's moving",
    walkLabel: "Signs it isn't",
    stay: [
      "He engaged with the Day-3 conversation instead of defending her.",
      "He made the Day-4 change himself.",
      "The job you handed back on Day 5 stayed his.",
      "At least once, he put the two of you first without being asked.",
    ],
    walk: [
      "Every conversation turned into a defense of his mom.",
      "Nothing changed after Day 3, and the topic quietly disappeared.",
      "The handed-back job went straight to his mom or back to you.",
      "You still felt like you were competing with her and covering for her.",
    ],
    closing:
      "One week can't untangle years of habit. It can show you which way he leans when you ask for the two of you to come first. If he leans toward you, the rest is practical. If he doesn't, the laundry was never the real problem.",
    extras: [BOUNDARY_LINES, DECODER, DAY7_CHECK],
  },
  close: {
    headline: "In your answers, he's close to his mom and still chooses you. That's the healthy version.",
    whatsHappening: [
      "Your scorecard shows a man who's close to his mom and still makes his own decisions with you. That's worth saying out loud, because people are quick to notice in-law problems and slow to notice the good.",
      "Family gets tested at big moments rather than ordinary weeks: moving in, a wedding, a baby, a parent getting older and needing more. Couples who talk about how they'll handle family before those moments tend to handle them better, because the decision is made calmly instead of under pressure.",
      "So this week is light: notice what's working, say it, and have one relaxed conversation about the big things ahead, before they arrive.",
    ],
    litmusName: "The 7-Day Keep-It-Good Check-In",
    litmus: [
      {
        day: 1,
        title: "Notice what works",
        action: "Write down three moments where he got the balance right: backed you kindly, made a plan with you first, handled his own life.",
        watch: "How often it happens without you asking. That's the habit worth protecting.",
      },
      {
        day: 2,
        title: "Tell him",
        action: "Pick one of the three and say it: “I really liked how you handled Sunday with your mom.”",
        watch: "Appreciation makes the good habits more likely to stay. It's one of the simplest things couples can do.",
      },
      {
        day: 3,
        title: "This year's holidays",
        action: "Over dinner, plan this year's Christmas together, early, before anyone else asks.",
        watch: "How easy it is. If it's easy now, you've got a good system.",
      },
      {
        day: 4,
        title: "Fair both ways",
        action: "Check your own side: does your family get the same treatment you'd want from his?",
        watch: "Whether anything there needs evening up. Fairness both ways keeps it good.",
      },
      {
        day: 5,
        title: "One check-in question",
        action: "Ask one question from the Keep-It-Good Check-In below. Just one, relaxed.",
        watch: "Whether you're on the same page. Small differences are much easier to settle now.",
      },
      {
        day: 6,
        title: "Ask what he needs",
        action: "Ask him: “Is there anything you'd like me to do differently with my family?”",
        watch: "It's a good sign when it goes both ways.",
      },
      {
        day: 7,
        title: "Check in",
        action: "Run the Day-7 Check below for fun. It should be mostly yeses.",
        watch: "How it feels to be on the same team. Enjoy it.",
      },
    ],
    stayLabel: "Keep doing",
    walkLabel: "Worth watching",
    stay: [
      "Deciding things together first, then telling family.",
      "Backing each other kindly when a parent says something hurtful.",
      "Both of you handling your own family's logistics.",
      "Saying out loud when the other one gets it right.",
    ],
    walk: [
      "Big decisions where his mom's view starts to outweigh yours.",
      "Private things beginning to reach either family.",
      "Jobs quietly drifting from one family to you, or from yours to him.",
      "Holidays defaulting to one side every year without a conversation.",
    ],
    closing:
      "Nothing to fix here. Keep noticing it, keep talking before the big moments, and enjoy having a partner who can love his family and choose you.",
    extras: [KEEP_IT_GOOD, DECODER, DAY7_CHECK],
  },
};

const HIS_LINES: ExtraSection = {
  title: "Three Lines He Can Say to His Mom",
  intro: "If he wants to back you but doesn't know how, these help. Kind, short, and said as “we”.",
  items: [
    { label: "For visits", text: "“Mom, we love seeing you. Can you text before you come round, so we can make sure we're in?”" },
    { label: "For holidays", text: "“We've decided to do Christmas Eve with you and Christmas Day with her family this year. We're really looking forward to it.”" },
    { label: "For big decisions", text: "“I know you mean well. This is something we're deciding together, and we'll tell you when we have.”" },
  ],
};

export const mumScriptPack: ScriptPack = {
  title: "The “That's Just How She Is” Script Pack",
  intro:
    "12 situations, each with a calm line to say to him and a firmer one for when it happens again. Every line is about the two of you, never about what's wrong with her.",
  rules: [
    "Talk to him, not to his mom. It's his family, so the boundary is his to set.",
    "Pick a calm moment, never straight after a visit.",
    "One example, one ask. Not a list of everything she's ever done.",
    "Say what you need, not what's wrong with her.",
  ],
  firstLabel: "Say this",
  firmerLabel: "If it happens again",
  scripts: [
    {
      id: "key",
      scenario: "She lets herself in with her key",
      why: "It asks for a habit, not a verdict on her.",
      first: "I love that your mom feels at home here. Can you ask her to text before she comes round, so I'm not caught off guard?",
      firmer: "We talked about the key and it happened again on Tuesday. I need you to ask her for it back, kindly. Would you rather do it this week or next?",
    },
    {
      id: "dig",
      scenario: "A dig at Sunday dinner",
      why: "You raise it with him in private, not with her in public, so nobody loses face.",
      first: "When your mom said that about my cooking, I felt a bit alone at the table. Next time, could you just say something kind about it?",
      firmer: "It happened again today and you laughed. I'm not asking you to tell her off. I'm asking you not to join in.",
    },
    {
      id: "she-means-well",
      scenario: "“She means well”",
      why: "It agrees with her intentions and still asks for the change.",
      first: "I'm sure she does. I'm not talking about what she means, I'm talking about what happens. Can we focus on that?",
      firmer: "She can mean well and it can still not work for us. Both are true. What are we going to do about the part that isn't working?",
    },
    {
      id: "overreacting",
      scenario: "“You're overreacting”",
      why: "It moves the conversation from whether you should feel it to what happened.",
      first: "Maybe. How would you feel if my mom did the same thing?",
      firmer: "I hear that you think it's small. It isn't small to me, and I'm asking you to take that seriously, not to agree with me.",
    },
    {
      id: "christmas",
      scenario: "Christmas is “always at Mom's”",
      why: "It treats the plan as something you two decide, and offers a fair default.",
      first: "Can we decide Christmas together this year, before we tell anyone? I'd love to split it: Christmas Eve with yours, Christmas Day with mine, or swap each year.",
      firmer: "Last year it was decided before I was asked. This year I'd like us to agree first. If it's hard to tell your mom, I'll be there with you when you do.",
    },
    {
      id: "fights",
      scenario: "He tells her about your fights",
      why: "It protects the relationship without banning him from talking to his mom.",
      first: "I don't mind you talking to your mom about life. Our arguments, I'd like to keep between us. Can we agree on that?",
      firmer: "Your mom brought up our fight again. It makes me feel ganged up on. I need what happens between us to stay between us.",
    },
    {
      id: "compare",
      scenario: "“My mom does it differently”",
      why: "It refuses the competition without insulting her.",
      first: "I'm sure she does! I'm not trying to be your mom, though. If you'd like it done her way, you're welcome to do it.",
      firmer: "I've noticed the comparisons a lot lately. I'm your partner, not her replacement, and I'd like them to stop.",
    },
    {
      id: "laundry",
      scenario: "Her old jobs landing on you",
      why: "It hands the whole job back, including the remembering.",
      first: "Your mom did your laundry for years, I get it. I'm not going to pick it up, though. From now on it's yours, start to finish.",
      firmer: "I said I wouldn't do your laundry and I meant it. If you'd like me to show you how the machine works, I'll do that once.",
    },
    {
      id: "admin",
      scenario: "His appointments and admin",
      why: "It stops you being his reminder service, kindly.",
      first: "I've noticed I've become your calendar. From now on your appointments are yours. I won't remind you, and I trust you to manage it.",
      firmer: "You missed the dentist and asked why I didn't remind you. That's exactly the bit I'm handing back. It's yours now.",
    },
    {
      id: "plans",
      scenario: "Her plans land on top of yours",
      why: "It makes him the one who sorts the clash, not you.",
      first: "Your mom's booked dinner on your birthday, and we'd already made plans. Can you talk to her and find a time that works for everyone?",
      firmer: "This is the third time a plan of ours has moved for one of hers. I need you to tell her we already have plans, and stick to it.",
    },
    {
      id: "big-decision",
      scenario: "A big decision she has opinions on",
      why: "It puts the two of you first and still gives her a part to play.",
      first: "I'd love your mom to be part of this. I'd like us to decide first, though, and then tell her together. Can we do that?",
      firmer: "It feels like your mom's view counts more than mine here. This is our decision. I need you to make it with me, not with her.",
    },
    {
      id: "money",
      scenario: "She knows about your finances",
      why: "It draws a privacy line around money without accusing anyone.",
      first: "I'd like our money to stay between the two of us. Is that OK with you?",
      firmer: "Your mom mentioned our savings again. I'm not comfortable with that. Can you keep our finances between us from now on?",
    },
  ],
  extras: [HIS_LINES],
};
