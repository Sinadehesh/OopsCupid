import "server-only";

/**
 * SERVER ONLY. The written plan in the paid self-sabotage report, one per
 * driver. It is here so the plan she paid for never depends on an AI answer:
 * the AI adds six short readings of her scores, this is the part she can do.
 */
export interface DriverPlan {
  steps: { when: string; title: string; detail: string }[];
  say: { moment: string; line: string }[];
}

export const DRIVER_PLAN: Record<string, DriverPlan> = {
  fear_of_closeness: {
    steps: [
      { when: "Today", title: "Find the order", detail: "Write down the last three times things got close and then you went cold. Next to each, write what you did in the two days after. Seeing the order (close, then cold) is what lets you catch it next time." },
      { when: "Days 2-6", title: "Do nothing after a good moment", detail: "After one good evening or one honest talk, change nothing for a day. No finding faults, no sudden busy week, no cooling your texts. The urge to pull back is often strongest right after, and it often fades if you don't act on it." },
      { when: "Days 7-10", title: "Say one true, small thing", detail: "Tell them something you'd normally keep to yourself. Pick one you could bear them not reacting to perfectly. Small and regular builds more ease with closeness than one big confession." },
      { when: "Days 11-14", title: "Look back", detail: "Read your notes from day one. Did the pulling away come later than usual, or feel weaker? That is the progress to look for. It doesn't have to be gone." },
    ],
    say: [
      { moment: "When you want to disappear after a good time", line: "I had a lovely time, and now I want to hide a bit. That's me, not you. Can we talk tomorrow?" },
      { moment: "When they ask what's wrong", line: "Nothing you did. I get jumpy when things go well, and I'm working on it." },
      { moment: "When you really do need space", line: "I need tonight to myself. I'll call you tomorrow at six." },
    ],
  },
  rejection_alarm: {
    steps: [
      { when: "Today", title: "List three false alarms", detail: "Think of the late text, the flat tone, the short reply. For three of them, write what you feared and what it turned out to be." },
      { when: "Days 2-6", title: "Wait until morning", detail: "When the alarm goes off, write the message you want to send in your notes, not to them. Read it again tomorrow. If it's still true and still fair, then send it." },
      { when: "Days 7-10", title: "Ask once, plainly", detail: "Pick one thing you need and ask for it in one sentence. No hints, no checking their phone or their last seen. One clear question gets you a real answer." },
      { when: "Days 11-14", title: "Count them", detail: "How many alarms went off in two weeks, and how many came true? Keep that number somewhere you'll see it next time one goes off." },
    ],
    say: [
      { moment: "When a reply is late", line: "I'm in my head today. Nothing's wrong, I'd just love to hear from you when you're free." },
      { moment: "When their tone felt off", line: "You seemed quiet earlier. Is it about us, or was it just a long day?" },
      { moment: "When you've already overreacted", line: "I read that as you pulling away, and I reacted to it. I'm sorry. Can I start again?" },
    ],
  },
  worthiness_wounds: {
    steps: [
      { when: "Today", title: "Finish the sentence", detail: "Write this three times and finish it each time: \"If they really knew me, they'd see that...\" Next to each, write the name of one person who already knows it and stayed." },
      { when: "Days 2-6", title: "Take the compliment", detail: "When someone says something kind, say \"thank you\" and stop there. No joke, no correction, no compliment back. It will feel odd. That's the point." },
      { when: "Days 7-10", title: "Let someone give", detail: "Let one person do something for you without paying it back the same day. Notice that they still like you tomorrow." },
      { when: "Days 11-14", title: "Read it again", detail: "Go back to your three sentences. Cross out any you now have some proof against, however small." },
    ],
    say: [
      { moment: "When someone says something kind", line: "Thank you. I'm going to try to just believe that." },
      { moment: "When you feel like a burden", line: "I'm having a hard week and I'd like some company. You don't need to fix it." },
      { moment: "When you want to end it before they do", line: "I'm scared you'll see something and leave. I'd rather tell you that than start a fight about it." },
    ],
  },
  protest_testing: {
    steps: [
      { when: "Today", title: "Find the question", detail: "Write down your last three tests: the silence, the \"I'm fine\", the mention of someone else. Next to each, write the question you really wanted answered." },
      { when: "Days 2-6", title: "Swap one test for its question", detail: "Next time you feel a test coming, ask the question instead, out loud, once. \"Are we okay?\" is allowed." },
      { when: "Days 7-10", title: "Own up mid-test", detail: "If you catch yourself halfway through one, say so. \"I'm doing the thing where I go quiet.\" Ending it early counts." },
      { when: "Days 11-14", title: "Compare", detail: "What did the question get you that the test never did? Write down one example and keep it." },
    ],
    say: [
      { moment: "Instead of going silent", line: "I'm upset, and I'd like you to ask me about it." },
      { moment: "Instead of \"I'm fine\"", line: "I'm not fine yet. Give me ten minutes and I'll tell you why." },
      { moment: "Instead of making them jealous", line: "I'd like to feel wanted this week. Can we plan something, just us?" },
    ],
  },
  withdrawal_exit: {
    steps: [
      { when: "Today", title: "Name your way out", detail: "Write down how you usually leave: going quiet, getting busy, breaking up in your head. Circle the one that comes first. That's your early warning." },
      { when: "Days 2-6", title: "Ten minutes longer", detail: "Stay in one uncomfortable talk ten minutes longer than you want to. Then you may take a break, as long as you say when you'll be back." },
      { when: "Days 7-10", title: "Make one plan ahead", detail: "Plan one small thing with them for three weeks from now and put it in your calendar. Small is fine. It's practice at expecting to still be there." },
      { when: "Days 11-14", title: "Check your warning sign", detail: "Look at the one you circled. How many times did you notice it before you did it? Even once is new." },
    ],
    say: [
      { moment: "When you need a break from a talk", line: "I'm not leaving. I need twenty minutes, then I'll come back to this." },
      { moment: "When you've gone quiet for days", line: "I went quiet because it got big, not because I stopped caring. Can we pick it up again?" },
      { moment: "When you want to end it in the heat of it", line: "I'm too wound up to decide anything today. Can we talk on Sunday?" },
    ],
  },
};

/** Her strongest driver's plan. Unknown keys fall back to the first, so a report is never without one. */
export function driverPlan(key: string | undefined): DriverPlan {
  return DRIVER_PLAN[key ?? ""] ?? DRIVER_PLAN.fear_of_closeness;
}
