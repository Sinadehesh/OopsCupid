import "server-only";
import type { Domain, Style } from "./breakdown";

/**
 * One section per area of her life, chosen by the style SHE scored in that
 * area (not one style for all five). "roots" says where research usually
 * finds a pattern like this begins; it is a likelihood, never a claim about
 * her particular family. The three steps are the playbook: today, this week,
 * this month.
 */
export interface DomainText {
  shows: string;
  roots?: string;
  today: string;
  week: string;
  month: string;
}

export const WRITING: Record<Style, Record<Domain, DomainText>> = {
  anxious: {
    romantic: {
      shows:
        "In relationships your system treats distance as a warning. A short reply, a changed plan, a quieter evening, and the alarm goes off: checking, needing it settled tonight, reading tone into a text. That is an alarm, not neediness. The catch is that reassurance doesn't switch it off for long, so the same conversation keeps coming back.",
      today: "Next time the alarm fires, wait twenty minutes before acting on it. Most of what feels urgent has changed shape by then.",
      week: "Ask for one small, predictable thing instead of general reassurance: a message at a known time, or a standing evening together. Predictable contact calms this system better than reassurance after the fact.",
      month: "Watch the 24 hours after a really good stretch. Anxious alarms often spike right after closeness, not after conflict. Spotting that is what lets you see it coming.",
    },
    general: {
      shows:
        "With friends and the people close to you, you are attentive, loyal and quick to notice when something shifts. The cost is that other people's moods can set yours: an unanswered message turns into a question about you rather than about their day.",
      today: "Write one line tonight about something you did well that nobody else knows about.",
      week: "Notice how quickly a slow reply becomes a story about you. Just notice; that is the first step.",
      month: "Keep one weekly commitment that is purely yours, whatever kind of week it has been.",
    },
    mother: {
      shows:
        "Your answers about your mother show the same watchfulness: tuning in to her mood, wanting to keep things smooth, feeling it when she is distant.",
      roots:
        "Research on attachment (Mary Ainsworth's work, and the studies built on it) links this pattern with care that was loving but hard to predict. A child can't control an unpredictable supply, so she learns to watch it closely. That watching made sense then. It is the same machinery you may now run with partners.",
      today: "Write down one thing you learned to watch for as a child. Naming it turns an instinct into information.",
      week: "Catch yourself scanning someone's mood for a change that hasn't happened yet. That scan is the old habit running.",
      month: "Have one ordinary, unplanned conversation with her and notice whether the watching is still needed.",
    },
    father: {
      shows:
        "Your answers about your father lean anxious: wanting his approval, and feeling unsure of where you stand with him.",
      roots:
        "A common root for this is approval that felt earned rather than given. The adult version is being very good at being useful and less practised at being ordinary and still wanted.",
      today: "Do one thing this week that achieves nothing, and enjoy it anyway.",
      week: "Notice when you list your usefulness in a conversation. Try the sentence without it.",
      month: "Let one person see you on an ordinary day instead of at your best, and notice that it costs you nothing.",
    },
    work: {
      shows:
        "At work this can show up as taking feedback as rejection and finding it hard to leave anything unfinished. You end up reliable and over-stretched, and the people who benefit most rarely notice.",
      today: "Leave one task at 90% today, on purpose, and go home.",
      week: "Say no to one request without explaining why. \"I can't take that on\" is a full sentence.",
      month: "Ask for something (a review, a change, a clearer brief) before you feel you've earned it.",
    },
  },
  avoidant: {
    romantic: {
      shows:
        "In relationships you keep something in reserve. The trigger is closeness, not conflict, which is why pulling back often follows a good week rather than a bad one, and why it can look random to a partner. It isn't random: from the inside it feels like needing air.",
      today: "When you feel the pull to withdraw, give a return time out loud: \"I need tonight, let's talk tomorrow.\" That turns distance into something safe for both of you.",
      week: "Share one small, real thing earlier than feels comfortable. Not a confession, just something true. The discomfort is usually smaller than expected.",
      month: "Track the 48 hours after closeness. If pulling away reliably follows connection, seeing it written down is what makes it a choice.",
    },
    general: {
      shows:
        "With friends and the people close to you, you are independent and low-maintenance, and you would rather handle things yourself. The cost is that people may not know when you need them, and may read your distance as judgement.",
      today: "Tell one person, as it happens, that you are pulling back for a bit.",
      week: "Stay in one conversation ten minutes past the point you wanted to leave.",
      month: "Let one friendship get a little closer than usual and notice what you feel. That reaction is useful information.",
    },
    mother: {
      shows:
        "Your answers about your mother lean avoidant: keeping some distance, sorting things out yourself, not leaning on her much.",
      roots:
        "Research links this pattern with care that came at a cost, such as closeness that felt like pressure or feelings that weren't welcome. Learning to rely on yourself was a sensible answer. The price now is that needing someone can feel like exposure rather than something ordinary.",
      today: "Ask one person for something small this week and let them do it, without paying them back straight away.",
      week: "Notice the moment you decide to handle something alone. That decision usually comes before you've considered asking.",
      month: "Let one job be done less well by someone else instead of perfectly by you.",
    },
    father: {
      shows:
        "Your answers about your father lean avoidant: a relationship that runs more on doing than on talking about feelings.",
      roots:
        "A common root is a home where competence counted and feelings weren't discussed. The adult version is being fluent about what you think and much less about what you feel.",
      today: "Answer one \"how are you?\" with a feeling instead of an update.",
      week: "Notice how often you meet someone's upset with a solution. Once, just listen.",
      month: "Say one true thing about how you feel to someone you trust. It doesn't have to be him.",
    },
    work: {
      shows:
        "At work you are independent and self-directed. You may under-communicate rather than over-commit, and colleagues can read your distance as judgement more often than you'd expect.",
      today: "Send one update nobody asked for.",
      week: "Share one idea in a meeting before it's finished.",
      month: "Ask a colleague for help with something you could do alone. The point is the asking.",
    },
  },
  fearful: {
    romantic: {
      shows:
        "In relationships you want closeness and fear it at the same time, so you can move towards someone and then away, and both feel real. This is exhausting to live inside and it isn't indecision: the same person feels like both safety and risk.",
      today: "When the push and pull starts, make no big decisions for 72 hours: no chasing, no leaving. The swing runs on action.",
      week: "Make one thing in the relationship predictable and keep it whatever the week is like. Predictability helps here more than intensity.",
      month: "Write down the sequence: what happened, then what, then what. Seeing it as a cycle rather than a string of separate crises is the shift that matters.",
    },
    general: {
      shows:
        "With friends and the people close to you, you can swing between leaning in hard and pulling right back. Running both at once is tiring, and it also tends to improve when life gets steadier around you.",
      today: "When the switch happens, change nothing for a day.",
      week: "Pick one fixed, predictable thing (a weekly call, a regular plan) and keep it whatever your mood.",
      month: "Think about talking this through with a trained professional. This pattern often shifts most with an outside view, and that is a practical suggestion, not a verdict.",
    },
    mother: {
      shows:
        "Your answers about your mother show both pulls: wanting her closeness and also wanting distance from her.",
      roots:
        "Research links this pattern with growing up where the person who comforted you could also be a source of worry. A child then has no strategy that works every time, so she learns to run both. That can make adult relationships feel like two people deciding at once.",
      today: "Notice the push and pull without judging yourself for it. You don't have to solve it to live well.",
      week: "Find one situation that reliably sets off the switch. One is enough to start.",
      month: "If this feels heavy, consider working on it with a professional. This pattern is easier to see with someone alongside you.",
    },
    father: {
      shows:
        "Your answers about your father show both pulls: wanting to be close and wanting to keep your distance.",
      roots:
        "A common root is warmth that couldn't be predicted. The adult version can be watching someone's mood closely and also wanting to disengage, sometimes in the same conversation.",
      today: "Notice the switch as it happens. Naming it is the first step.",
      week: "Track what comes just before it. It is often not what the conversation is about.",
      month: "Invest in one steady relationship with no drama in it, and let it be pleasantly boring.",
    },
    work: {
      shows:
        "At work this can look like big swings in how engaged you feel: all in, then suddenly detached. Colleagues may notice the change without ever mentioning it.",
      today: "Set one routine that doesn't depend on how motivated you feel today.",
      week: "Notice the day your interest drops. It is often a few days after a high point, not after a setback.",
      month: "Pick one project to stay steady on for a month. Building steadiness is the skill.",
    },
  },
  secure: {
    romantic: {
      shows:
        "In relationships you can be close without alarm and apart without pulling away, and a disagreement doesn't put the whole relationship in question. The one risk is that you may give the benefit of the doubt for too long to someone whose pattern isn't secure.",
      today: "Notice whether difficult moments with your partner get repaired. Repair is the measure, not whether you argue.",
      week: "Say one thing you've been letting slide. Secure doesn't mean always accommodating.",
      month: "Check whether you're doing more of the emotional work than you'd noticed. Capable people often absorb an imbalance without registering it.",
    },
    general: {
      shows:
        "With friends and the people close to you, you can rely on people and be relied on without it feeling heavy. If something is hard right now, it probably isn't coming from your attachment pattern.",
      today: "Take the result at face value instead of looking for a hidden problem.",
      week: "If something specific made you take this quiz, look at that on its own terms.",
      month: "Treat this as your baseline and retake it in six months.",
    },
    mother: {
      shows:
        "Your answers about your mother sit in the secure range.",
      roots:
        "In research, this usually goes with care that felt available and fairly predictable. Whatever friction there is now is more likely about the present than about an old pattern, and this is a strength the other areas can draw on.",
      today: "Nothing here needs fixing.",
      week: "If there is friction, ask whether it is about now rather than about the past.",
      month: "Use this relationship as a picture of what secure feels like, for the areas that aren't there yet.",
    },
    father: {
      shows:
        "Your answers about your father sit in the secure range.",
      roots:
        "This usually means that whatever difficulty exists with him is about the relationship itself rather than an insecure pattern in you.",
      today: "Nothing to act on here.",
      week: "Keep separating \"we disagree\" from \"something is wrong with me\". Your answers suggest you already do.",
      month: "Use this as the benchmark for the areas that came out less secure.",
    },
    work: {
      shows:
        "At work you can take feedback as information and disagree without it escalating. The main risk is picking up other people's chaos because you can cope with it.",
      today: "Say no to one thing this week.",
      week: "Notice what you're carrying that isn't yours.",
      month: "Protect your capacity. It is what everyone will keep asking for.",
    },
  },
};
