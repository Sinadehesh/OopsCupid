import type { Week } from "../types";

/**
 * AFTER THE DOUBT
 * Suspicion, checking, and deciding what you will do.
 *
 * For the "is he cheating" quiz. The programme never tells anyone their
 * partner is or is not cheating: nobody can know that from a quiz, and
 * pretending to would be exactly the kind of cheap certainty this site is
 * trying to stop selling. What it can do is help her separate what she
 * has seen from what she fears, break the checking loop (which research
 * shows makes doubt worse, not better), ask directly, and decide what she
 * will do with the answer.
 *
 * It does not teach surveillance. Tracking, going through a phone and
 * testing traps are the checking loop, and in some places they are also
 * illegal. The partner is "your partner" or "they" in the exercises.
 */

export const AFTER_THE_DOUBT: Week[] = [
  /* ═════════════════════════════ WEEK 1 ═════════════════════════════ */
  {
    week: 1,
    theme: "See it",
    goal: "Separate what you have seen from what you fear, see the checking loop, and take an honest baseline.",
    sessions: [
      {
        day: 1,
        title: "What you have actually noticed",
        minutes: 15,
        technique: "Evidence log",
        intro:
          "Suspicion blurs everything together: things you saw, things you heard, things you imagined at 2am. Today you start separating them, calmly, on paper.",
        blocks: [
          {
            id: "log-read",
            kind: "read",
            title: "Write down what happened, not what it means",
            body: [
              "When you are suspicious, every detail gets filed as evidence. A late reply, a new password, a smile at their phone. After a few weeks it feels like a mountain, but when you look closely much of the mountain is the same two or three things, remembered many times.",
              "An evidence log is simple. Only what you directly saw or heard. Dates, plain facts, no interpretation. It is not a case against anyone. It is a way of getting your own head clear.",
              "Some of what you write may genuinely be worrying. Some may shrink on paper. Either way, you will know more than you do now.",
            ],
            why: "Separating observations from interpretations is a basic step in cognitive behavioural therapy. It matters here because people are poor at judging deception from behaviour in the moment: a large 2006 review by Charles Bond and Bella DePaulo found people detect lies at about 54% accuracy, barely better than chance.",
          },
          {
            id: "log-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena is 34 and has lived with Dan for four years. She wrote her log on a Thursday morning, after a Wednesday night spent awake waiting for him to come home.",
            steps: [
              {
                label: "First try",
                text: "He's been weird since January. Always \"working late\". Glued to his phone. Lying about where he goes. Doesn't fancy me any more.",
              },
              {
                label: "Facts only, with rough dates",
                text: "Since mid-January: home after ten most Wednesdays, says it's the new project. February: talked about a colleague, Nina, a lot; since March, not once. March: takes his phone from room to room and puts it face down on the table. Late March: said he'd been at the pub with Chris; a week later Chris's girlfriend mentioned Chris had been in Leeds that weekend. Since about February: fewer hugs, and he's snapped at me twice when I asked about work.",
              },
            ],
            note: "Her first try was all readings: \"weird\", \"glued\", \"lying\". The facts were in there, buried. On paper, three months of dread came down to five things she had actually seen. Some of them may still be worth asking about. Now she can see which.",
          },
          {
            id: "noticed",
            kind: "reflect",
            prompt: "List what you have actually seen or heard that worries you. Only facts, with rough dates. No interpretation yet.",
            placeholder: "Early March: started taking their phone into the bathroom.\nLate March: said they were at their brother's, brother later mentioned he hadn't seen them...",
            rows: 7,
          },
          {
            id: "changed-when",
            kind: "reflect",
            prompt: "Looking at your list, when did things seem to change? Was there a point where it began?",
          },
          {
            id: "log-check",
            kind: "check",
            question: "Which of these belongs in an evidence log?",
            options: [
              { text: "\"They're obviously hiding something.\"", because: "That is a conclusion. It may even be right, but it goes in a different column." },
              { text: "\"Changed their phone passcode in April and didn't mention it.\"", correct: true, because: "Yes. A specific, observed change with a date. You can think about what it means separately." },
              { text: "\"They seemed off with me on Tuesday.\"", because: "Close, but \"seemed off\" is a reading. What did they actually do or say?" },
            ],
          },
        ],
        takeaway: "Write what happened, not what it means. The meaning comes later, on a calmer day.",
      },
      {
        day: 2,
        title: "The checking spiral",
        minutes: 14,
        technique: "Pattern recognition",
        intro:
          "Checking feels like doing something about the doubt. Today you look honestly at what it actually does.",
        blocks: [
          {
            id: "checking-read",
            kind: "read",
            title: "Relief for ten minutes",
            body: [
              "You check their location, their followers, when they were last online, the bank statement. For a moment there is relief, or a new clue. Then the doubt comes back, often stronger, and you check again.",
              "Checking rarely settles anything. If you find nothing, the doubt says you did not look hard enough. If you find something ambiguous, the doubt has new material. Either way, the loop tightens.",
              "Naming your checking is not about shame. Almost everyone in this situation does it. It is about seeing the loop you are in.",
            ],
            why: "Research on checking in anxiety has repeatedly found that checking increases doubt rather than reducing it. In experiments by Marcel van den Hout, Merel Kindt and later Adam Radomsky, people who checked something repeatedly became less confident in their own memory of it, not more.",
          },
          {
            id: "my-checks",
            kind: "choose",
            prompt: "Which of these do you do?",
            options: [
              "Checking when they were last online",
              "Looking at who they follow or who likes their posts",
              "Checking their location",
              "Looking through their phone",
              "Going through bank or card statements",
              "Asking the same questions to catch them out",
              "Asking friends what they think, over and over",
              "Searching their name or a contact's name online",
            ],
            after: {
              few: "These are your checks. From now on, noticing the urge before you act on it counts as progress.",
              many: "That is a lot of your time and energy going into checking. It makes sense that you are exhausted. None of it is making you surer.",
            },
          },
          {
            id: "checks-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena kept a tally in her notes app for one ordinary Tuesday, before deciding anything about it.",
            steps: [
              {
                label: "How many times a day",
                text: "Twenty-three. Mostly his last seen, a few times who's liked his photos, and once Nina's page. Wednesdays are worse. I'd have guessed five.",
              },
              {
                label: "Five minutes after a check",
                text: "If there's nothing, relief for a minute, then \"that doesn't prove anything\". If there's something, like him being online late, a sick feeling and a new question. Either way I'm checking again within the hour.",
              },
            ],
            note: "Her guess was five and the tally said twenty-three, which is why it is worth counting rather than guessing. And look at the second line: finding nothing and finding something both ended in the next check. That is the loop.",
          },
          {
            id: "check-count",
            kind: "reflect",
            prompt: "Roughly how many times a day do you check something? How do you feel five minutes after a check?",
          },
        ],
        takeaway: "Checking buys ten minutes of relief and sells you tomorrow's doubt.",
      },
      {
        day: 3,
        title: "Suspicion in your body",
        minutes: 13,
        technique: "Interoception",
        intro:
          "Suspicion is not only thoughts. It lives in your stomach and chest and hands, and it often drives the checking before you have decided anything.",
        blocks: [
          {
            id: "body-read",
            kind: "read",
            title: "Your body on high alert",
            body: [
              "Suspecting a betrayal puts your body into threat mode. Racing heart, knot in the stomach, poor sleep, a need to do something right now. In that state the brain is built to scan for danger, which is why everything starts to look like evidence.",
              "You cannot think clearly in threat mode. Calming the body first is not avoiding the problem. It is how you get enough of your head back to deal with it.",
            ],
            why: "Researchers who study infidelity, including the psychologist Shirley Glass, observed that people who suspect or discover betrayal often show trauma-like symptoms: hypervigilance, intrusive thoughts and checking. Body-based calming skills, such as slow breathing with a long out-breath, are standard first steps for that kind of arousal.",
          },
          {
            id: "body-signals",
            kind: "choose",
            prompt: "Where do you feel it?",
            options: [
              "Knot in my stomach",
              "Racing heart",
              "Can't sleep, or wake at 3am",
              "Hands on the phone before I've decided",
              "Can't eat, or can't stop eating",
              "Tight chest",
              "Can't concentrate on anything else",
            ],
          },
          {
            id: "breath",
            kind: "timer",
            title: "Out of threat mode",
            seconds: 90,
            cues: [
              "Put the phone face down, out of reach.",
              "Breathe in through your nose for four.",
              "Out through your mouth for six. The long out-breath is what calms the body.",
              "Again. In for four, out for six.",
              "Notice your feet on the floor.",
              "Nothing needs checking in the next two minutes.",
            ],
          },
          {
            id: "calm-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first answer for the signal was \"when I get anxious\". By then her phone is already in her hand, so she looked for something earlier.",
            steps: [
              { label: "Your earliest signal", text: "the heat in my face when a \"running late x\" message comes in" },
              { label: "What you'll do first", text: "put my phone on the hall shelf, go out to the back step and do the breathing" },
            ],
            note: "A signal that comes before the checking gives her a few seconds to choose. \"When I get anxious\" was true, but it arrived too late to use.",
          },
          {
            id: "calm-plan",
            kind: "script",
            prompt: "Your first move, next time it hits.",
            template: ["When I notice {signal},", "I'll {action}", "before I check anything."],
            fields: [
              { key: "signal", label: "Your earliest signal", placeholder: "my stomach dropping when their phone lights up" },
              { key: "action", label: "What you'll do first", placeholder: "put my phone in another room and do the breathing" },
            ],
          },
        ],
        takeaway: "Calm the body first. You think more clearly out of threat mode.",
      },
      {
        day: 4,
        title: "Facts, fears and stories",
        minutes: 16,
        technique: "CBT · separating",
        intro:
          "Every suspicion is a mix of three things: what happened, what you fear, and the story that joins them up. Today you pull them apart.",
        blocks: [
          {
            id: "sep-read",
            kind: "read",
            title: "Three columns",
            body: [
              "A fact: they came home an hour late and did not say why. A fear: they are seeing someone. A story: the complete film in your head, with a name, a place and a plan.",
              "The story feels most real because it is the most detailed. But detail is something your mind supplies, not something you observed. Pulling the three apart does not mean the fear is wrong. It means you can see what you actually know.",
            ],
            why: "Thought records from Aaron Beck's cognitive therapy separate the situation from the automatic thought and the evidence. In suspicion, doing this on paper is one of the few ways to stop your mind presenting a guess as a memory.",
          },
          {
            id: "sep-belief-before",
            kind: "belief",
            statement: "I feel it so strongly, it must be true.",
            phase: "before",
          },
          {
            id: "sep-sort",
            kind: "sort",
            prompt: "Fact, fear or story? Tap each one, then tap where it goes.",
            buckets: ["Fact", "Fear", "Story"],
            items: [
              { text: "They got home at 11 instead of 10", answer: "Fact" },
              { text: "They're losing interest in me", answer: "Fear" },
              { text: "They were with someone from work, laughing about me", answer: "Story" },
              { text: "They deleted a message thread", answer: "Fact" },
              { text: "Something is going on", answer: "Fear" },
              { text: "They've been planning to leave since Christmas", answer: "Story" },
            ],
            after: "Only the facts are things you know. The fears are worth taking seriously as feelings. The stories are worth noticing as stories, however vivid.",
          },
          {
            id: "sep-record",
            kind: "thoughts",
            prompt: "Take your biggest worry and pull it apart.",
            example: {
              situation: "They were on their phone a lot last weekend and turned the screen away when I walked past.",
              thought: "They're messaging someone. It's happening again, like with my ex.",
              evidence: "For: they turned the screen away, they've been distant. Against: they told me on Friday a friend is going through a breakup. They left the phone on the table all evening. My ex did this, not them.",
              balanced: "Something might be going on, and I don't know what. Turning a screen away is worth asking about. It isn't proof of anything by itself.",
            },
          },
          {
            id: "sep-belief-after",
            kind: "belief",
            statement: "I feel it so strongly, it must be true.",
            phase: "after",
            pair: "sep-belief-before",
          },
        ],
        takeaway: "Only the facts are things you know. Keep them separate from the story.",
      },
      {
        day: 5,
        title: "Where you stand now",
        minutes: 10,
        technique: "Baseline measure",
        intro:
          "Three quick measures to close the week. You will take them again in week 4.",
        blocks: [
          {
            id: "baseline-read",
            kind: "read",
            title: "Why measure",
            body: [
              "When you are consumed by doubt, it can feel as if nothing ever changes. Numbers you write now let you see, later, whether the grip has loosened, whatever the truth turns out to be.",
            ],
            why: "Structured therapies measure at the start and repeat the measure later, partly to see what is working and partly because seeing change written down helps people keep going.",
          },
          {
            id: "check-baseline",
            kind: "scale",
            better: "lower",
            prompt: "How strong is the urge to check (their phone, location, social media, statements)?",
            low: "none",
            high: "overwhelming",
          },
          {
            id: "doubt-baseline",
            kind: "scale",
            better: "lower",
            prompt: "How much of your day does the suspicion take over?",
            low: "none of it",
            high: "all of it",
          },
          {
            id: "clarity-baseline",
            kind: "scale",
            prompt: "How clear are you about what you will do next?",
            low: "no idea",
            high: "completely clear",
          },
          {
            id: "week1-notice",
            kind: "reflect",
            prompt: "What did you notice this week about your suspicion, and about yourself, that you had not seen before?",
          },
        ],
        takeaway: "You have a starting point. Whatever happens next, you will be able to see what moved.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 2 ═════════════════════════════ */
  {
    week: 2,
    theme: "Understand it",
    goal: "Understand where the suspicion comes from, why checking never settles it, and what you really need to know.",
    sessions: [
      {
        day: 1,
        title: "Where the suspicion comes from",
        minutes: 15,
        technique: "Formulation",
        intro:
          "Suspicion has two possible sources, and often both are at work: something real in this relationship, and something old in you. Today you look at both, fairly.",
        blocks: [
          {
            id: "source-read",
            kind: "read",
            title: "Now, and before",
            body: [
              "Sometimes suspicion is a response to real changes: more secrecy, less closeness, stories that do not add up. That deserves to be taken seriously.",
              "Sometimes it is amplified by the past: a parent who cheated, an ex who lied, a long history of being let down. The old hurt makes the alarm louder and faster, so ordinary things can set it off.",
              "Most people have some of both. Seeing which is which is not about deciding you are being silly. It is about knowing how much of the volume is this relationship, and how much is history.",
            ],
            why: "A formulation, the map a therapist builds with a client, looks at both present triggers and older experiences that shape how a situation is read. Attachment research also shows that people who have been betrayed before tend to be more vigilant for signs of it again.",
          },
          {
            id: "past-betrayal",
            kind: "choose",
            prompt: "Has any of this happened to you before?",
            options: [
              "A previous partner cheated",
              "A parent cheated, or I saw it happen in my family",
              "I was lied to a lot growing up",
              "A close friend betrayed me",
              "This partner has cheated before",
              "None of these",
            ],
          },
          {
            id: "source-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first answer was one line: \"All of it is him. He's the one acting differently.\" Then she tried again, splitting it in two.",
            steps: [
              {
                label: "What this partner has actually done",
                text: "The Wednesdays, every week since January, and the weekend he said he was with Chris. Those are real, and I'm allowed to ask about them.",
              },
              {
                label: "What might be turning up the volume",
                text: "When I was twelve my dad had an affair and our whole house went quiet for a year. Then Marco, my ex, was seeing someone else for most of a year and told me I was paranoid whenever I asked. So when Dan is late, my body goes straight to \"here we go again\".",
              },
              {
                label: "My honest split",
                text: "About half and half. The facts are Dan's. How loud they are is partly Dad and Marco.",
              },
            ],
            note: "Neither half cancels the other. Her history does not make the Wednesdays imaginary, and the Wednesdays do not make her history irrelevant. Seeing both is what lets her ask Dan about Dan.",
          },
          {
            id: "source-split",
            kind: "reflect",
            prompt: "Honestly: how much of your suspicion comes from what this partner has actually done, and how much might be amplified by what happened before?",
            hint: "There is no right answer. Both can be real at once.",
          },
        ],
        takeaway: "Some of the volume is now. Some may be history. Both deserve to be heard, separately.",
      },
      {
        day: 2,
        title: "Why checking never settles it",
        minutes: 15,
        technique: "Reassurance cycle",
        intro:
          "If checking worked, you would have checked once and been done. Today you look at why it never settles the question.",
        blocks: [
          {
            id: "cycle-read",
            kind: "read",
            title: "The loop",
            body: [
              "Doubt rises. You check. For a short while you feel better, which teaches your brain that checking is what helps. Then the doubt returns, and the brain reaches for the thing that helped last time.",
              "Each check also chips at your confidence in what you already know. You looked yesterday and found nothing, but did you look properly? So you look again.",
              "The only thing that breaks this loop is not checking, and letting the doubt rise and fall on its own. That is hard, and it is next week's work.",
            ],
            why: "This is the reassurance cycle described in cognitive models of anxiety and obsessive doubt. Adam Radomsky and colleagues found in 2006 that repeated checking \"really does cause memory distrust\", to quote the title of their study.",
          },
          {
            id: "cycle-belief-before",
            kind: "belief",
            statement: "If I check one more time, I'll finally feel sure.",
            phase: "before",
          },
          {
            id: "cycle-check",
            kind: "check",
            question: "You checked their phone last night and found nothing. This morning the doubt is back. What is the most accurate reading?",
            options: [
              { text: "I must have missed something.", because: "That is exactly what the loop says every time. It is the doubt talking, not new information." },
              { text: "Checking relieves doubt briefly and then feeds it. The doubt coming back is the loop, not a clue.", correct: true, because: "Yes. The return of the doubt tells you about the loop. It does not tell you about them." },
              { text: "I should check somewhere else too.", because: "More checking is the loop getting wider. It will not bring the certainty you are looking for." },
            ],
          },
          {
            id: "last-check-example",
            kind: "example",
            person: "Elena",
            situation: "Elena wrote this on a Thursday morning, about the night before.",
            steps: [
              { label: "What set it off", text: "A \"don't wait up\" message at 9pm." },
              { label: "What I found", text: "Nothing. He'd last been online at quarter past eight, before the meeting he'd mentioned." },
              {
                label: "How long the relief lasted",
                text: "About ten minutes. Then I thought: that doesn't mean anything, he could just be careful. I checked again at eleven, at midnight and at one, and I was more wound up at one than at nine.",
              },
            ],
            note: "Finding nothing did not settle anything. The doubt just moved the goalposts, which is what Radomsky's experiments found: the more you check, the less you trust what you saw. She is not writing it down to tell herself off, only to see the loop.",
          },
          {
            id: "last-check",
            kind: "reflect",
            prompt: "Describe your last check: what set it off, what you found, and how long the relief lasted.",
          },
          {
            id: "cycle-belief-after",
            kind: "belief",
            statement: "If I check one more time, I'll finally feel sure.",
            phase: "after",
            pair: "cycle-belief-before",
          },
        ],
        takeaway: "The doubt coming back is the loop, not a clue.",
      },
      {
        day: 3,
        title: "When your gut is right",
        minutes: 16,
        technique: "Evidence weighting",
        intro:
          "Sometimes the gut is right. Sometimes it is fear. Today you learn which kinds of signs deserve more weight, and which deserve less.",
        blocks: [
          {
            id: "gut-read",
            kind: "read",
            title: "Patterns over moments",
            body: [
              "Single moments are weak evidence. A nervous face, a pause before answering, a smile at a message: people are very poor at reading guilt from demeanour, and anxious people are especially likely to see it where it is not.",
              "Stronger signs are changes in pattern that last and that you have seen directly. New, unexplained secrecy. Time that cannot be accounted for, more than once. Stories that do not match what other people say. A sustained drop in closeness, together with defensiveness when asked ordinary questions.",
              "None of these are proof. But a cluster of them, lasting months, deserves to be taken seriously, and a direct conversation.",
            ],
            why: "Reviews of lie-detection research, including Bond and DePaulo's 2006 analysis of over two hundred studies, found that people judge deception from behaviour barely better than chance. Verifiable inconsistencies over time are much more informative than how someone looks when answering.",
          },
          {
            id: "gut-belief-before",
            kind: "belief",
            statement: "I can tell when they're lying by watching their face.",
            phase: "before",
          },
          {
            id: "weight-sort",
            kind: "sort",
            prompt: "Stronger sign or weaker sign? Tap each one, then tap where it goes.",
            buckets: ["Stronger sign", "Weaker sign"],
            items: [
              { text: "They looked nervous when I asked about their day", answer: "Weaker sign" },
              { text: "Their account of where they were didn't match what their friend said, twice", answer: "Stronger sign" },
              { text: "They smiled at a message", answer: "Weaker sign" },
              { text: "A new password, a new phone habit and new late nights, all since March", answer: "Stronger sign" },
              { text: "They paused before answering", answer: "Weaker sign" },
              { text: "Unexplained charges on a joint account, more than once", answer: "Stronger sign" },
            ],
            after: "Weaker signs are worth noticing but not building on. Stronger signs, especially together and over time, are worth a direct conversation.",
          },
          {
            id: "weights-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena went back to her log from week 1 and split it. It got shorter, and more serious, at the same time.",
            steps: [
              {
                label: "Stronger signs",
                text: "Home after ten most Wednesdays, for three months now, never explained beyond \"the project\". The Chris weekend: his story didn't match what Chris's girlfriend said, though that was only once. Less closeness since February.",
              },
              {
                label: "Weaker signs",
                text: "His face when I asked about Nina. The phone face down. Snapping when he's tired. Him smiling at something on his phone on the sofa.",
              },
            ],
            note: "Her weaker list was the one keeping her up at night: faces, pauses, smiles. Her stronger list is shorter, and it is about patterns she has seen over months. That is the list worth a direct conversation, and that is what week 3 is for.",
          },
          {
            id: "my-weights",
            kind: "reflect",
            prompt: "Go back to your evidence log from day 1. Which items are stronger signs, and which are weaker?",
          },
          {
            id: "gut-belief-after",
            kind: "belief",
            statement: "I can tell when they're lying by watching their face.",
            phase: "after",
            pair: "gut-belief-before",
          },
        ],
        takeaway: "Trust patterns you have seen over time more than moments you have read into.",
      },
      {
        day: 4,
        title: "Need to know versus want to know",
        minutes: 14,
        technique: "Clarifying",
        intro:
          "When you are suspicious, you want to know everything: who, when, where, how often. Today you work out what you actually need to know to make your decision.",
        blocks: [
          {
            id: "need-read",
            kind: "read",
            title: "The questions that help you decide",
            body: [
              "The questions that burn at 2am are often about detail: exactly what was said, what they look like, where they went. Those answers rarely change what you will do, and they often become images you cannot get rid of.",
              "The questions that help are fewer. Is something going on? Is it still going on? Are you willing to be honest with me and to work on this? Those are the answers your decision rests on.",
            ],
            why: "Clarifying what matters for a decision is a core step in motivational interviewing and decision support. Couples therapists who work with infidelity often caution against chasing every detail early on, because the detail can deepen the injury without helping anyone decide.",
          },
          {
            id: "need-sort",
            kind: "sort",
            prompt: "Need to know, or want to know? There is no wrong answer, it is about what matters for you.",
            buckets: ["Need to know", "Want to know"],
            items: [
              { text: "Is something going on?" },
              { text: "What do they look like?" },
              { text: "Is it still going on?" },
              { text: "Exactly what did they say to each other?" },
              { text: "Will you be honest with me from now on?" },
              { text: "Where did they go together?" },
              { text: "Do you want to be in this relationship?" },
            ],
          },
          {
            id: "need-example",
            kind: "example",
            person: "Elena",
            situation: "Elena's first list ran to eleven questions, most of them written at 2am. These are the first six.",
            steps: [
              {
                label: "First go",
                text: "Who is she? What does she look like? How did they meet? What do they talk about? Has he said things about me? Where do they go?",
              },
              {
                label: "The one to three I truly need",
                text: "Is there someone else? If there was, is it over? Does he want to be in this with me, and work on it?",
              },
            ],
            note: "None of the first list would change what she does next, and several would leave pictures she could not unsee. All three on the second list would. Notice, too, that the first list assumes the answer. The second does not.",
          },
          {
            id: "my-need",
            kind: "reflect",
            prompt: "What are the one to three things you truly need to know to decide what to do?",
          },
        ],
        takeaway: "You need a few answers to decide. The rest can wait, or may never help.",
      },
      {
        day: 5,
        title: "The cost ledger",
        minutes: 13,
        technique: "Behavioural audit",
        intro:
          "Living in suspicion has a cost, whatever the truth is. Today you count it.",
        blocks: [
          {
            id: "ledger-read",
            kind: "read",
            title: "What not knowing is costing",
            body: [
              "Months of doubt cost sleep, concentration, friendships, work and the version of yourself you like. That cost is being paid right now, whether your partner is faithful or not.",
              "Counting it is not about blaming yourself. It is about seeing that staying in limbo is also a choice, with a price, and that it may be time to do something different.",
            ],
            why: "A cost audit is a standard behavioural therapy tool. Ongoing, spread-out costs are easy to underweight compared with the immediate fear of a hard conversation, which is part of why people stay stuck in limbo.",
          },
          {
            id: "ledger-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's ledger. Her first go at the third line was \"a paranoid mess\", which is a label, not a cost, so she wrote down something she actually does.",
            steps: [
              { label: "Sleep, health, focus", text: "most Wednesday nights, awake until he's home and then until two" },
              { label: "Life, work, friends", text: "the end of Rosa's birthday, which I left early to be home before him, and a mistake on a client invoice I would never normally make" },
              { label: "Who it has made you", text: "asks him a question and then watches his face instead of listening to the answer" },
              { label: "What you want back", text: "evenings where I read a book and lose track of the time" },
            ],
            note: "\"A paranoid mess\" was harsh and told her nothing. \"Watches his face instead of listening\" is specific, and it is something she can change, whatever Dan has or has not done.",
          },
          {
            id: "ledger",
            kind: "script",
            prompt: "Your ledger.",
            template: [
              "The suspicion has cost me {sleep}.",
              "It has cost me {life}.",
              "It has made me into someone who {self}.",
              "What I want back most is {back}.",
            ],
            fields: [
              { key: "sleep", label: "Sleep, health, focus", placeholder: "three months of waking at 3am" },
              { key: "life", label: "Life, work, friends", placeholder: "my concentration at work and seeing my friends" },
              { key: "self", label: "Who it has made you", placeholder: "checks bank statements at midnight" },
              { key: "back", label: "What you want back", placeholder: "feeling like myself" },
            ],
          },
          {
            id: "check-w2",
            kind: "scale",
            better: "lower",
            prompt: "How strong is the urge to check (their phone, location, social media, statements)?",
            low: "none",
            high: "overwhelming",
            compareTo: { week: 1, day: 5, id: "check-baseline", label: "At the end of week 1" },
          },
          {
            id: "week2-notice",
            kind: "reflect",
            prompt: "What do you understand about your suspicion now that you did not two weeks ago?",
          },
        ],
        takeaway: "Limbo has a price too. You are allowed to stop paying it.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 3 ═════════════════════════════ */
  {
    week: 3,
    theme: "Change it",
    goal: "Ask directly, stop the checking, and decide in advance what you will do with the answer.",
    sessions: [
      {
        day: 1,
        title: "Asking directly",
        minutes: 16,
        technique: "DBT · DEAR MAN",
        intro:
          "Checking is a way of asking without asking. Today you script the real question, so it comes out clearly rather than as an accusation or a hint.",
        blocks: [
          {
            id: "ask-read",
            kind: "read",
            title: "Say what you have seen, and ask",
            body: [
              "An accusation (\"You're cheating, aren't you?\") tends to get a denial and a fight. A hint (\"You've been busy lately...\") is easy to brush off. What works better is describing what you have seen, saying how it has made you feel, and asking a clear question.",
              "Choose a calm moment, not the middle of an argument or late at night. You cannot control what they say. You can control how clearly you ask.",
              "If you are afraid of how your partner might react to being asked, do not do this alone. Talk to a specialist service first.",
            ],
            why: "DEAR MAN comes from Marsha Linehan's Dialectical Behaviour Therapy: Describe, Express, Assert, Reinforce, stay Mindful, Appear confident, Negotiate. It is designed for asking for something important while keeping your self-respect.",
          },
          {
            id: "ask-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first draft was \"I know you've been lying about Wednesdays, and I know about the Chris weekend.\" She rewrote it line by line, and chose a Sunday morning walk to say it, not a Wednesday at 11pm.",
            steps: [
              {
                label: "What you have seen, facts only",
                text: "Since January you've been home after ten most Wednesdays. And in March you said you'd been at the pub with Chris, and then I heard he was in Leeds that weekend.",
              },
              { label: "How it has made you feel", text: "Anxious, and lonely. I've started watching you instead of talking to you, and I hate it." },
              { label: "Your clear question", text: "Is something going on with someone else? I'd rather know than keep guessing." },
              { label: "Why honesty matters", text: "I can deal with a hard answer. What I can't keep doing is living in my own head." },
            ],
            note: "Her first draft claimed a certainty she does not have, and would have started a fight about the word \"lying\". The rewrite gives him the facts and one question he can actually answer. She asked it once, calmly.",
          },
          {
            id: "ask-script",
            kind: "script",
            prompt: "Script your question.",
            template: [
              "Describe: {describe}",
              "Express: {express}",
              "Ask: {ask}",
              "Why it matters: {matters}",
            ],
            fields: [
              { key: "describe", label: "What you have seen, facts only", placeholder: "Since March you've changed your passcode and you've been late most Thursdays without saying why." },
              { key: "express", label: "How it has made you feel", placeholder: "I've been feeling anxious and shut out, and I don't like who I'm becoming." },
              { key: "ask", label: "Your clear question", placeholder: "Is there something going on with someone else? I'd rather know." },
              { key: "matters", label: "Why honesty matters", placeholder: "I can deal with the truth. What I can't keep doing is guessing." },
            ],
          },
          {
            id: "ask-check",
            kind: "check",
            question: "Which opening is most likely to get an honest conversation?",
            options: [
              { text: "\"I know you're lying to me.\"", because: "It invites a defence, and it claims a certainty you may not have." },
              { text: "\"A few things have changed since March, and I'm worried. Can I ask you straight whether something's going on?\"", correct: true, because: "Yes. Specific, honest about your feelings, and a clear question." },
              { text: "\"So, who's Sam?\" and watching their face.", because: "This is a test rather than a question, and faces are poor evidence." },
            ],
          },
        ],
        takeaway: "Ask the real question, clearly, once. It works better than a hundred checks.",
      },
      {
        day: 2,
        title: "Stopping the checking",
        minutes: 15,
        technique: "Response prevention",
        intro:
          "The fastest way out of the checking loop is to stop checking and let the doubt rise and fall on its own. Today you set that up.",
        blocks: [
          {
            id: "rp-read",
            kind: "read",
            title: "Let the wave pass",
            body: [
              "When you do not check, the urge rises, peaks, and falls, often within twenty to forty minutes. Each time you let it pass, the next wave is a little smaller.",
              "Make it easier on yourself. Delete the location app. Log out of the accounts you check. Put a rule in place: no checking after 9pm, or not for a whole day. If you slip, start again. Slipping is part of it.",
            ],
            why: "Exposure and response prevention, developed from the work of Victor Meyer in the 1960s and refined by Edna Foa and others, is the best-supported treatment for compulsive checking. The response prevention part, not doing the check, is what lets the anxiety fall on its own.",
          },
          {
            id: "rp-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first version was \"I'll try not to check so much.\" \"Try\" and \"so much\" left every door open, so she made each line concrete.",
            steps: [
              { label: "The check you'll stop", text: "checking his last seen, and looking at Nina's page" },
              { label: "What you'll change", text: "turn off my own last seen in WhatsApp, which hides his too, and delete Instagram from my phone until the end of the month" },
              { label: "What you'll do instead", text: "go out on the back step, do the breathing, and text Rosa one word: \"urge\"" },
            ],
            note: "Each line closes a door: the checks are named, they are harder to do, and the urge has somewhere else to go. She will probably slip, most likely on a Wednesday, and the rules will still be there the next morning.",
          },
          {
            id: "rp-rules",
            kind: "script",
            prompt: "Your no-checking rules.",
            template: [
              "I will stop {stop}.",
              "To make it easier, I will {easier}.",
              "When the urge comes, I will {instead}.",
            ],
            fields: [
              { key: "stop", label: "The check you'll stop", placeholder: "checking their location and last seen" },
              { key: "easier", label: "What you'll change", placeholder: "delete the location app and mute their online status" },
              { key: "instead", label: "What you'll do instead", placeholder: "do the breathing, then text my sister" },
            ],
          },
          {
            id: "urge-belief-before",
            kind: "belief",
            statement: "If I don't check, the urge will keep building until I can't stand it.",
            phase: "before",
          },
          {
            id: "urge-timer",
            kind: "timer",
            title: "Riding the urge",
            seconds: 120,
            cues: [
              "Notice the urge to check. Where is it in your body?",
              "Rate it from 0 to 10.",
              "You don't have to act on it. Just watch it.",
              "Breathe out slowly. The urge is a feeling, not an instruction.",
              "Notice if it has shifted, even a little.",
              "Rate it again. It usually drops when nothing is done.",
            ],
          },
          {
            id: "urge-belief-after",
            kind: "belief",
            statement: "If I don't check, the urge will keep building until I can't stand it.",
            phase: "after",
            pair: "urge-belief-before",
          },
        ],
        takeaway: "An urge to check is a feeling, not an instruction. Let it pass.",
      },
      {
        day: 3,
        title: "Getting the answer you need",
        minutes: 14,
        technique: "Communication skill",
        intro:
          "After you ask, the conversation can go several ways. Today you prepare for each, so you are not ambushed by any of them.",
        blocks: [
          {
            id: "answers-read",
            kind: "read",
            title: "Three kinds of answer",
            body: [
              "They may tell you something is going on. They may deny it in a way that feels honest and address what you raised. Or they may deny it while turning it on you: calling you crazy, paranoid, controlling, and refusing to discuss the specifics.",
              "The third kind deserves attention. Anyone can be hurt by being suspected. But a partner with nothing to hide can usually engage with specific facts, even while upset. Refusing to talk about the facts at all, and making you the problem, is a pattern worth noticing.",
            ],
            why: "Researchers such as Jennifer Freyd have described DARVO (Deny, Attack, Reverse Victim and Offender) as a common response when people are confronted about wrongdoing. It does not prove guilt on its own, but it is a way conversations get derailed from the facts.",
          },
          {
            id: "answers-sort",
            kind: "sort",
            prompt: "Which of these responses engage with the facts, and which avoid them?",
            buckets: ["Engages", "Avoids"],
            items: [
              { text: "\"I changed the passcode because of work. Here, look, I'll tell you it.\"", answer: "Engages" },
              { text: "\"You're insane. You need help.\"", answer: "Avoids" },
              { text: "\"I'm hurt you think that, but I get why the Thursdays looked weird. I've been at my mum's.\"", answer: "Engages" },
              { text: "\"After everything I do for you, you accuse me of this?\"", answer: "Avoids" },
              { text: "\"Yes. I've been talking to someone. I'm sorry.\"", answer: "Engages" },
            ],
            after: "Engaging with the facts is not the same as being innocent, and avoiding them is not the same as being guilty. But it tells you whether an honest conversation is possible.",
          },
          {
            id: "avoid-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena prepared for the answer she dreaded most: Dan getting angry and calling her paranoid, the way Marco used to. Her first go was \"I hear that you're upset, but that's exactly what someone hiding something would say.\"",
            steps: [
              { label: "What they're feeling", text: "hurt that I'd think that of you, and angry that I didn't say something sooner" },
              { label: "The specific facts", text: "the Wednesdays, and the weekend you said you were with Chris" },
            ],
            note: "Her first go met his feelings with an accusation, which would have turned the talk into a fight about her. The second takes his feelings seriously and still keeps the question on the table. She does not need to win. She needs to find out whether he can talk about the facts.",
          },
          {
            id: "if-avoid",
            kind: "script",
            prompt: "If they avoid the facts, what will you say?",
            template: ["I hear that you're {feeling}.", "I'm still asking about {facts}."],
            fields: [
              { key: "feeling", label: "What they're feeling", placeholder: "hurt and angry" },
              { key: "facts", label: "The specific facts", placeholder: "the Thursdays and the passcode" },
            ],
          },
        ],
        takeaway: "Watch whether they engage with the facts. It tells you whether honesty is possible.",
      },
      {
        day: 4,
        title: "What you will do with it",
        minutes: 16,
        technique: "Decision planning",
        intro:
          "People often ask the question without deciding what they will do with the answer. Today you plan it in advance, while you are calm.",
        blocks: [
          {
            id: "plan-read",
            kind: "read",
            title: "Decide your next step before you need it",
            body: [
              "If they tell you something is going on, you will be in shock. That is not the moment to work out where you will sleep or who you will call. Plan it now.",
              "If they deny it and you believe them, what would you need to rebuild trust? If they deny it and you do not believe them, what then? There are no right answers, only yours.",
              "If there is any chance of sexual contact outside the relationship, a free sexual health check is sensible, whatever you decide. It is looking after yourself, not an accusation.",
            ],
            why: "Planning responses to likely scenarios in advance is a standard part of decision support and of safety planning. Decisions made in shock tend to be ones people later regret, in either direction.",
          },
          {
            id: "plan-yes-example",
            kind: "example",
            person: "Elena",
            situation:
              "Planning for the worst felt to Elena like jinxing it. She did it anyway, on a calm Saturday, so that she would not be working it out at midnight.",
            steps: [
              { label: "That night", text: "go to Rosa's, with the overnight bag from the top of the wardrobe" },
              { label: "Who you'll call", text: "Rosa that night, and Hana on the Monday, because she has been through this and won't tell me what to do" },
              { label: "Give yourself time", text: "at least two weeks have passed, and never after a night with no sleep" },
            ],
            note: "None of this decides anything. It means that if the answer is the one she fears, the next twelve hours are already planned, and the big decisions can wait for a clearer head.",
          },
          {
            id: "plan-yes",
            kind: "script",
            prompt: "If they tell you something is going on.",
            template: ["That night, I will {night}.", "I will call {person}.", "I will not decide anything big until {until}."],
            fields: [
              { key: "night", label: "That night", placeholder: "stay at my sister's" },
              { key: "person", label: "Who you'll call", placeholder: "Priya" },
              { key: "until", label: "Give yourself time", placeholder: "at least a week has passed" },
            ],
          },
          {
            id: "plan-no-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first answer to what would rebuild trust was \"him texting me every time he leaves work\". Then she noticed what that was.",
            steps: [
              {
                label: "What would rebuild trust",
                text: "him telling me about his week without me asking, and bringing me along to the project drinks he keeps mentioning, for the next few months",
              },
              {
                label: "If you don't believe them",
                text: "say so once, calmly, and ask him to see a couples counsellor with me. If he won't, decide by the end of September.",
              },
            ],
            note: "A text every time he left work would have turned him into her checking: a check-in on demand is still a check, and the loop would have carried on. Openness he offers, not openness she extracts, is what trust can grow from.",
          },
          {
            id: "plan-no",
            kind: "script",
            prompt: "If they deny it.",
            template: ["If I believe them, I'll need {need} to rebuild trust.", "If I don't believe them, I will {dont}."],
            fields: [
              { key: "need", label: "What would rebuild trust", placeholder: "more openness about where they are, for a while, offered not demanded" },
              { key: "dont", label: "If you don't believe them", placeholder: "suggest couples counselling, and give it three months" },
            ],
          },
        ],
        takeaway: "Decide what you will do before you ask. Shock is a bad time to plan.",
      },
      {
        day: 5,
        title: "The no-checking experiment",
        minutes: 14,
        technique: "Behavioural experiment",
        intro:
          "This week's last session is a direct test of the loop: a set period of no checking at all.",
        blocks: [
          {
            id: "exp-read",
            kind: "read",
            title: "Test the prediction",
            body: [
              "Your doubt predicts that if you stop checking, something terrible will slip past you, or the anxiety will become unbearable. Test it. Pick a period, a day or three days, and check nothing.",
              "Write down what you predict, then what happens. Most people find the anxiety peaks early and then eases, and that nothing they needed to know was missed.",
              "Rate the belief below now, before you start. Come back when your period is over, write down what happened, and rate it again.",
            ],
            why: "Behavioural experiments are a core technique in cognitive behavioural therapy. Testing the prediction that checking keeps you safe is one of the most direct ways to loosen its grip.",
          },
          {
            id: "exp-belief-before",
            kind: "belief",
            statement: "If I stop checking, I'll miss something I need to know.",
            phase: "before",
          },
          {
            id: "exp-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena chose Wednesday to Friday, on purpose, because Wednesdays are the worst. She rated the belief at 85% before and 35% after.",
            steps: [
              {
                label: "Before: what my doubt predicted",
                text: "By Wednesday night I'll be at 9 out of 10 and won't sleep. If something happens, I'll miss it, and I'll be the last to know.",
              },
              {
                label: "After: what actually happened",
                text: "Wednesday evening was an 8. At half nine I nearly put Instagram back on my phone, and went out on the back step instead. By the time he got in I was at a 6. Thursday was a 4, Friday a 3. I slept through on Thursday for the first time since February. Nothing new happened, and nothing got past me.",
              },
              {
                label: "So: what I learned",
                text: "The anxiety peaks and comes down on its own. Checking wasn't keeping me safe. It was keeping me on duty.",
              },
            ],
            note: "Her prediction was half right: the first night was hard. The rest did not come true. She found out nothing new about Dan this week. She found out something about the checking, which was the point.",
          },
          {
            id: "no-check-exp",
            kind: "experiment",
            task: "Choose a period, from one to three days, and do no checking of any kind.",
            predictPrompt: "What do you predict will happen? How bad will the anxiety get, from 0 to 10?",
            resultPrompt: "What actually happened? How bad did it get, and when was it worst?",
            learnPrompt: "What does this tell you about checking?",
          },
          {
            id: "exp-belief-after",
            kind: "belief",
            statement: "If I stop checking, I'll miss something I need to know.",
            phase: "after",
            pair: "exp-belief-before",
          },
          {
            id: "week3-notice",
            kind: "reflect",
            prompt: "Of everything you tried this week, what felt most different?",
          },
        ],
        takeaway: "You can live with not knowing for a day. That is where your strength comes back.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 4 ═════════════════════════════ */
  {
    week: 4,
    theme: "Live it",
    goal: "Know what trust would take, hold on to your worth whatever the truth is, and choose your next step on purpose.",
    sessions: [
      {
        day: 1,
        title: "Trust, with evidence",
        minutes: 14,
        technique: "Values",
        intro:
          "Whatever the truth turns out to be, you will need to trust someone again, or trust this person again. Today is about what trust actually rests on.",
        blocks: [
          {
            id: "trust-read",
            kind: "read",
            title: "Trust is built in small moments",
            body: [
              "Trust is not a feeling you decide to have. It is built from many small moments in which someone does what they said, turns towards you when you need them, and is open when they could have hidden.",
              "After doubt, trust does not come back because someone says \"trust me\". It comes back, if it does, through a long run of those small moments. You are allowed to need that.",
            ],
            why: "Research by John Rempel, John Holmes and Mark Zanna in 1985 described trust as built from predictability, then dependability, then faith. John Gottman's later work emphasised the small everyday moments in which partners turn towards or away from each other.",
          },
          {
            id: "trust-needs",
            kind: "choose",
            prompt: "What would help you trust again, in this or any relationship?",
            options: [
              "Doing what they say they'll do, consistently",
              "Openness offered, not demanded",
              "Being able to ask questions without a fight",
              "Honesty about the past",
              "Time",
              "Couples counselling",
              "Seeing effort, not just hearing promises",
            ],
          },
          {
            id: "trust-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's first draft was \"I could trust again if he never gave me a reason to worry.\" Then she saw that it would keep her on duty for good, scanning for the reason.",
            steps: [
              { label: "What you'd need to see", text: "him telling me his plans before I ask, and doing what he said he'd do, week after week" },
              { label: "For how long", text: "six months, and then I'll look at it again" },
            ],
            note: "\"Never a reason to worry\" is a promise nobody can keep, and the only way to test it is to keep watching. The rewrite is something she will notice in ordinary moments, without going looking for it.",
          },
          {
            id: "trust-script",
            kind: "script",
            prompt: "Put it into words.",
            template: ["I could trust again if I saw {saw}", "for {howlong}."],
            fields: [
              { key: "saw", label: "What you'd need to see", placeholder: "honesty without me having to dig for it" },
              { key: "howlong", label: "For how long", placeholder: "at least six months" },
            ],
          },
        ],
        takeaway: "Trust is rebuilt in small moments, over time. You are allowed to need that.",
      },
      {
        day: 2,
        title: "Your worth, whatever they did",
        minutes: 15,
        technique: "Self-esteem work",
        intro:
          "Suspicion, and especially betrayal, can make you feel not enough. Today is about separating what someone else did from what you are worth.",
        blocks: [
          {
            id: "worth-read",
            kind: "read",
            title: "Their choices are about them",
            body: [
              "If a partner cheats, the most common reaction is to search yourself for the reason. Not attractive enough, not interesting enough, too much, not enough.",
              "People cheat for many reasons, and most of them are about the person who cheats: their impulses, their unhappiness, their choices. Nothing you could have been would have guaranteed otherwise. Whatever the truth in your situation, your worth was never the thing on trial.",
            ],
            why: "Research on infidelity, including large surveys summarised by the psychologist Shirley Glass, found that many people who have affairs describe their own marriages as happy. Infidelity is often driven by opportunity and the unfaithful partner's own needs, not by a lack in the other person.",
          },
          {
            id: "worth-belief-before",
            kind: "belief",
            statement: "If they cheated, it would mean I wasn't enough.",
            phase: "before",
          },
          {
            id: "worth-timer",
            kind: "timer",
            title: "The friend's voice",
            seconds: 90,
            cues: [
              "Sit comfortably and breathe out slowly.",
              "Picture a close friend going through exactly what you are going through.",
              "Notice what you feel towards them. Not blame. Something protective.",
              "Say to yourself what you would say to them.",
              "Stay with it for a few breaths, even if it feels strange.",
            ],
          },
          {
            id: "worth-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena wrote her first go without noticing how harsh it was. Then she pictured Rosa in her place, and wrote it again.",
            steps: [
              { label: "First go", text: "You should have seen this coming. You've been boring and clingy for a year. No wonder." },
              {
                label: "In the friend's voice",
                text: "Whatever Dan has or hasn't done, it isn't a score of you. You've been frightened for months and you've still been kind and honest. You don't have to earn being treated well.",
              },
            ],
            note: "She would never say the first one to Rosa. The second is what she would actually say. It felt strange to write it to herself, and she kept it anyway.",
          },
          {
            id: "worth-reflect",
            kind: "reflect",
            prompt: "What would you say to that friend? Write it to yourself.",
          },
          {
            id: "worth-belief-after",
            kind: "belief",
            statement: "If they cheated, it would mean I wasn't enough.",
            phase: "after",
            pair: "worth-belief-before",
          },
        ],
        takeaway: "What someone else chose is about them. Your worth was never on trial.",
      },
      {
        day: 3,
        title: "Your early warning signs",
        minutes: 13,
        technique: "Relapse prevention",
        intro:
          "The checking urge will come back, especially when you are tired, lonely or reminded of something. Today you plan for that.",
        blocks: [
          {
            id: "relapse-read",
            kind: "read",
            title: "Catch it early",
            body: [
              "A single check after weeks of none is a slip, not a failure. The goal is to notice early, before one check becomes a night of them.",
            ],
            why: "Alan Marlatt's relapse prevention model treats slips as predictable and plans for them in advance, so a lapse does not become a full return to the old pattern.",
          },
          {
            id: "warning-signs",
            kind: "choose",
            prompt: "Which would be your early warning signs?",
            options: [
              "I'm checking their last seen again",
              "I'm awake at 3am running scenarios",
              "I'm reading into small things",
              "I'm asking friends to decode things again",
              "I'm tired, lonely or low",
              "Something reminded me of the past",
              "I've reinstalled an app I deleted",
            ],
          },
          {
            id: "relapse-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena's plan, written for Wednesdays. Her first sign was \"when I check his last seen\", until she realised that by then the slip has already happened, and something comes before it.",
            steps: [
              { label: "Your earliest sign", text: "Wednesday afternoon, when I start working out what time he'll be home" },
              { label: "What you'll do", text: "keep Wednesday evenings booked, the pottery class or dinner with Rosa, with my phone in my bag" },
              { label: "What you'll remember", text: "checking never once made me surer, and the three days I didn't check were the calmest since January" },
            ],
            note: "The earlier the sign, the easier the plan is to use. Doing sums about his train home is far easier to interrupt than a scroll at 1am.",
          },
          {
            id: "relapse-plan",
            kind: "script",
            prompt: "Your plan.",
            template: ["If I notice {sign},", "I will {action},", "and I'll remind myself: {remind}"],
            fields: [
              { key: "sign", label: "Your earliest sign", placeholder: "my thumb opening their profile" },
              { key: "action", label: "What you'll do", placeholder: "put the phone in another room and do the breathing" },
              { key: "remind", label: "What you'll remember", placeholder: "checking has never once made me surer" },
            ],
          },
        ],
        takeaway: "One check is a slip. Notice it, and start again.",
      },
      {
        day: 4,
        title: "Staying or going, on purpose",
        minutes: 16,
        technique: "Motivational interviewing",
        intro:
          "Four weeks ago you measured three things. Today you measure them again, and look honestly at the decision in front of you.",
        blocks: [
          {
            id: "decide-read",
            kind: "read",
            title: "Both choices are allowed",
            body: [
              "Some people stay after doubt or betrayal and rebuild something good. Some leave and are glad they did. Neither choice makes you weak or foolish. What matters is that it is a choice, made on purpose, rather than months more of limbo.",
              "Weighing both sides honestly, including the parts you do not like admitting, is what makes a decision feel like yours.",
            ],
            why: "Motivational interviewing, developed by William Miller and Stephen Rollnick, uses a decisional balance, the honest pros and cons of each option, to help people move from being stuck to making a choice they own.",
          },
          {
            id: "check-final",
            kind: "scale",
            better: "lower",
            prompt: "How strong is the urge to check (their phone, location, social media, statements)?",
            low: "none",
            high: "overwhelming",
            compareTo: { week: 1, day: 5, id: "check-baseline", label: "At the end of week 1" },
          },
          {
            id: "doubt-final",
            kind: "scale",
            better: "lower",
            prompt: "How much of your day does the suspicion take over?",
            low: "none of it",
            high: "all of it",
            compareTo: { week: 1, day: 5, id: "doubt-baseline", label: "At the end of week 1" },
          },
          {
            id: "clarity-final",
            kind: "scale",
            prompt: "How clear are you about what you will do next?",
            low: "no idea",
            high: "completely clear",
            compareTo: { week: 1, day: 5, id: "clarity-baseline", label: "At the end of week 1" },
          },
          {
            id: "balance-example",
            kind: "example",
            person: "Elena",
            situation:
              "Elena asked Dan at the end of week 3. He said there was no one else and explained the Wednesdays; the Chris weekend, he said, was a mix-up over dates. She believes some of it, is unsure about the rest, and may never know for certain.",
            steps: [
              { label: "Staying: what you gain", text: "four good years, our flat, and the chance to find out whether we can rebuild this" },
              { label: "Staying: what you risk", text: "being back on duty every Wednesday for years" },
              { label: "Going: what you gain", text: "evenings that are mine again, and an end to wondering" },
              { label: "Going: what you risk", text: "walking away from something that could have healed, partly because of Dad and Marco" },
              { label: "Your next step", text: "keep my no-checking rules, ask Dan to see a couples counsellor with me, and decide by the end of September" },
            ],
            note: "Her first version had gains only for staying and risks only for going, because going frightened her. Filling in all four honestly did not make the decision for her. It made it hers. And her next step has a date on it, which is what turns limbo into a decision.",
          },
          {
            id: "balance",
            kind: "script",
            prompt: "Your honest balance.",
            template: [
              "If I stay, I gain {staygain} and I risk {stayrisk}.",
              "If I go, I gain {gogain} and I risk {gorisk}.",
              "The next step I choose is {next}.",
            ],
            fields: [
              { key: "staygain", label: "Staying: what you gain", placeholder: "the life we built, and a chance to repair" },
              { key: "stayrisk", label: "Staying: what you risk", placeholder: "more years of doubt" },
              { key: "gogain", label: "Going: what you gain", placeholder: "peace, and feeling like myself" },
              { key: "gorisk", label: "Going: what you risk", placeholder: "losing something that could have healed" },
              { key: "next", label: "Your next step", placeholder: "book couples counselling and decide after three sessions" },
            ],
          },
        ],
        takeaway: "Staying and going are both allowed. Limbo is the only choice that chooses you.",
      },
      {
        day: 5,
        title: "A letter to yourself",
        minutes: 20,
        technique: "Integration · skills card",
        intro:
          "The last session, and the longest, at about twenty minutes. You write to yourself as you were on day 1, and say what you know now. Then you put everything you have learned on one card you can keep. If you are short of time, do the card in a second sitting.",
        blocks: [
          {
            id: "letter-read",
            kind: "read",
            title: "Why a letter",
            body: [
              "A letter in your own words is something you can reread on a hard night, when the doubt or the grief comes back. Write it for that night.",
            ],
            why: "Writing to yourself with compassion is used in compassion-focused therapy to help people hold on to what they have learned when emotions run high.",
          },
          {
            id: "self-letter",
            kind: "letter",
            to: "yourself on day 1",
            prompt: "Tell yourself what you have learned about the checking, about your worth, and about what you will do from here, whatever the truth turns out to be.",
            opening: "Dear me,",
          },
          {
            id: "what-changed",
            kind: "reflect",
            prompt: "What has changed since week 1, in how you feel and in what you know?",
          },
          {
            id: "skills-card",
            kind: "skills",
            title: "Off duty: quit the checking",
            skills: [
              {
                name: "Facts, fears and stories",
                when: "A worry starts turning into a whole film in your head.",
                how: "Write down only what you saw or heard, with rough dates. Give the fear and the story their own columns, and leave the meaning for a calmer day.",
              },
              {
                name: "Out of threat mode",
                when: "Your stomach drops, or your hand reaches for the phone before you have decided anything.",
                how: "Phone face down, out of reach. In through your nose for four, out through your mouth for six, feet on the floor, for ninety seconds before anything else.",
              },
              {
                name: "Riding the urge",
                when: "The urge to check arrives.",
                how: "Rate it from 0 to 10, watch it without acting on it, breathe out slowly, then rate it again. An urge is a feeling, not an instruction.",
              },
              {
                name: "Your no-checking rules",
                when: "A hard day is coming, or the checks start creeping back.",
                how: "Name the check you have stopped, keep it hard to do, and know exactly what you will do instead when the urge comes. A slip is a slip: start again the next morning.",
              },
              {
                name: "Patterns over moments",
                when: "You catch yourself reading a face, a pause or a smile.",
                how: "Give weight to changes you have seen directly, that last and that repeat. Notice single moments, but do not build on them.",
              },
              {
                name: "Asking directly",
                when: "Checking has become a way of asking without asking.",
                how: "DEAR MAN, once, at a calm moment: the facts you have seen, how it has made you feel, one clear question about what you need to know, and why honesty matters. If you are afraid of how they will react, talk to a specialist service first.",
              },
              {
                name: "The friend's voice",
                when: "The doubt turns into \"I'm not enough\".",
                how: "Picture a close friend going through exactly this, notice the protective feeling, and say to yourself what you would say to her.",
              },
            ],
            prompts: [
              {
                key: "signs",
                label: "My early warning signs that I'm back on duty",
                placeholder: "Start from your list on day 3 of this week. For example: working out what time they'll be home, or putting back an app I deleted.",
              },
              {
                key: "instead",
                label: "What I'll do instead",
                placeholder: "Phone on the hall shelf, ninety seconds of slow out-breaths, then ride the urge and rate it again.",
              },
              {
                key: "tell",
                label: "Who I'll tell, and what I'll ask them to do",
                placeholder: "My sister. If I start asking her what she thinks a message means, she can ask me: are you back on duty?",
              },
            ],
          },
        ],
        takeaway: "You can stand on your own two feet, whatever the truth is.",
      },
    ],
  },
];
