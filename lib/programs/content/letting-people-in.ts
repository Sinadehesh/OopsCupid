import type { Week } from "../types";

/**
 * LETTING PEOPLE IN
 * For the part of you that pulls away when it gets close.
 *
 * For the self-sabotage quiz, which scores five things: fear of
 * closeness, the rejection alarm, worthiness wounds, protest and testing,
 * and withdrawal and exit. They look like opposites (one person runs, the
 * next picks a fight to see if they will be chased) but they do the same
 * job: they keep closeness at a distance that feels survivable. So the
 * programme covers both the exit and the test, and the belief underneath
 * them, "if they really get close, it will go wrong".
 *
 * "The person you are close to" can be a partner, someone new, a friend
 * or family. Plenty of people who take this quiz are single, and the same
 * moves show up in every kind of closeness.
 */

export const LETTING_PEOPLE_IN: Week[] = [
  /* ═════════════════════════════ WEEK 1 ═════════════════════════════ */
  {
    week: 1,
    theme: "See it",
    goal: "Catch the moment you pull away, map your exit moves, and take an honest baseline.",
    sessions: [
      {
        day: 1,
        title: "The moment you pull away",
        minutes: 14,
        technique: "Pattern recognition",
        intro:
          "Self-sabotage feels random from the inside. It rarely is. It usually starts at a particular moment, often just as something is going well. Today you find yours.",
        blocks: [
          {
            id: "moment-read",
            kind: "read",
            title: "It starts when it gets good",
            body: [
              "Most people who sabotage relationships are not short of feeling. They care, sometimes a great deal. And then, right when things are going well, something shifts. The warmth goes flat. They get irritable, or busy, or start noticing everything that is wrong. Or they pick a fight they did not mean to pick.",
              "That shift is not a flaw in your character. It is protection. Some part of you learned that closeness is where you get hurt, and it steps in when closeness grows. It is doing its job. It is just doing it at the wrong times.",
              "The first step is not to stop it. It is to notice exactly when it happens.",
            ],
            why: "Attachment researchers Mario Mikulincer and Phillip Shaver describe \"deactivating strategies\": ways people turn down closeness when it starts to feel like too much. They are automatic, which is why they feel like a change of heart rather than a choice.",
          },
          {
            id: "when-shift",
            kind: "choose",
            prompt: "When do you notice the shift? Pick any that fit.",
            options: [
              "After a really good date or weekend",
              "When they say something serious, like \"I love you\"",
              "When they want more time together",
              "When they're kind to me when I'm in a bad mood",
              "When plans start to involve the future",
              "When they need something from me",
              "When I realise I'm starting to need them",
              "When they meet my friends or family",
            ],
            after: {
              few: "These are your trigger points. You will start to notice them in the moment, sometimes before the shift itself.",
              many: "Closeness itself seems to be the trigger. That is common, and it is also why this can change: it is one thing reacting, not many.",
            },
          },
          {
            id: "shift-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia is 29, teaches Year 4, and has been seeing Tom for four months. She wrote this on a Tuesday, two days after leaving his flat early on Sunday morning.",
            steps: [
              {
                label: "The last time it happened",
                text: "Sunday morning at Tom's. He was making pancakes and humming, and suddenly everything about him got on my nerves: the humming, his slippers, the way he says \"babe\". I said I had marking to do and left before eleven. I didn't have any marking.",
              },
              {
                label: "What had just happened, right before",
                text: "On Saturday night, in bed, he told me he'd been talking to his mum about me and she wants to meet me. I said \"aw, that's nice\" and changed the subject. I thought the problem was the humming until I wrote down the night before.",
              },
            ],
            note: "Her first draft began \"he was being really annoying\". Writing down the night before found the small thing, and it was a good thing: he had told his mum about her. That is the kind of link to look for in yours.",
          },
          {
            id: "last-shift",
            kind: "reflect",
            prompt: "Describe the last time it happened. What had just happened, right before you felt the shift?",
            hint: "Look for the small thing. It is often something good.",
            placeholder: "We'd had a lovely Sunday, they said they could see us living together, and by Monday I found them annoying...",
          },
          {
            id: "sabotage-check",
            kind: "check",
            question: "You have been seeing someone for two months and it is going well. They plan a weekend away for your birthday. You feel a sudden urge to cancel. What is most likely going on?",
            options: [
              { text: "I've realised I'm just not that into them.", because: "Possibly. But if the urge arrived right after a big sign of closeness, the timing is worth noticing before you decide." },
              { text: "The closeness jumped, and something in me is trying to turn it down.", correct: true, because: "Very likely. The urge to cancel is a reaction to the step forward, not necessarily information about the person." },
              { text: "They're moving too fast and it's a red flag.", because: "Sometimes true, and worth checking honestly. A birthday trip after two good months is not unusually fast, though, so look at what the feeling is reacting to." },
            ],
          },
        ],
        takeaway: "The pulling away starts at a moment. You can learn to see the moment.",
      },
      {
        day: 2,
        title: "Your exit moves",
        minutes: 14,
        technique: "Behaviour mapping",
        intro:
          "Everyone who keeps people at a distance has a set of moves. Some are loud, some are nearly invisible. Today you name yours.",
        blocks: [
          {
            id: "exit-read",
            kind: "read",
            title: "The quiet ways out",
            body: [
              "Some exits are obvious: ending it, ghosting, a blow-up. Most are quieter. Suddenly noticing how they chew. Replying a bit slower. Thinking about an ex who was \"the one\". Getting very busy. Keeping one part of your life walled off.",
              "Other moves look like the opposite of leaving: picking a fight to see if they will fight for you, or being at your worst to test whether they stay. They feel different, but they do the same job. They keep things at a distance that feels manageable.",
            ],
            why: "Amir Levine and Rachel Heller's book Attached lists common deactivating strategies, including focusing on small imperfections, idealising an ex (\"the phantom ex\"), and pulling away just when things are going well. Seeing them written down is often the moment people recognise their own.",
          },
          {
            id: "my-exits",
            kind: "choose",
            prompt: "Which of these do you do?",
            options: [
              "Suddenly noticing everything that's wrong with them",
              "Going quiet or slow to reply",
              "Picking a fight over something small",
              "Thinking about an ex, or someone new",
              "Getting very busy",
              "Keeping parts of my life separate",
              "Losing interest almost overnight",
              "Going numb or blank",
              "Pushing them away to see if they come back",
              "Ending it without really explaining why",
            ],
            after: {
              few: "These are your moves. From now on, catching yourself mid-move counts as progress, even if you finish it.",
              many: "That is a full toolkit, which usually means the fear underneath has been around a long time. The good news is the moves share one cause, so working on it helps all of them.",
            },
          },
          {
            id: "exit-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's most-used move is the quiet one. Her first go at the second line was \"I'm just busy, he knows what teaching's like\". That was her explanation, so she tried again, the way Tom would tell it to a friend.",
            steps: [
              {
                label: "My most-used move",
                text: "Going slow to reply. After a good weekend I leave Tom's messages for hours, then send something short like \"ha yeah\".",
              },
              {
                label: "What it looks like from their side",
                text: "We have a lovely weekend, and on Monday she goes quiet. I ask how her day was and get \"fine x\" six hours later. I don't know if I've done something, or if she's going off me, and I can't ask without sounding needy.",
              },
            ],
            note: "From her side, it was being busy. From his, it is someone going cold for no reason he can see. Nobody is lying in either version, but only the second one shows what the move costs.",
          },
          {
            id: "their-side",
            kind: "reflect",
            prompt: "Pick your most-used move. What does it look like from the other person's side?",
            hint: "Try to describe it as they would, not as you would explain it.",
          },
        ],
        takeaway: "Every exit move is a way of saying \"not this close\". There are clearer ways to say it.",
      },
      {
        day: 3,
        title: "Closeness in the body",
        minutes: 15,
        technique: "Interoception",
        intro:
          "Before the thought \"I need to get out of this\", there is usually a feeling in the body. Learning to catch that feeling gives you a few seconds of choice.",
        blocks: [
          {
            id: "window-read",
            kind: "read",
            title: "The edge of your window",
            body: [
              "Everyone has a range of feeling they can handle while staying present. When closeness pushes you past the top of that range, you may feel restless, trapped or irritable. Past the bottom, you may go numb, blank or suddenly tired.",
              "Both are your nervous system saying \"too much\". Neither means the relationship is wrong. They mean you have reached the edge of your window, and the edge can be widened with practice.",
            ],
            why: "The psychiatrist Dan Siegel called this the window of tolerance. It is widely used in trauma-informed therapy to explain why some people shut down or flare up when emotions run high, and why calming the body first is often the fastest way back.",
          },
          {
            id: "body-signals",
            kind: "choose",
            prompt: "What happens in your body when it gets too close?",
            options: [
              "Restless, need to move",
              "Trapped or claustrophobic",
              "Irritated by small things",
              "Numb or blank",
              "Suddenly tired",
              "Need to be alone right now",
              "Heart racing",
              "Feeling far away, like watching from outside",
            ],
            after: {
              few: "These are your early signals. They arrive before the exit move, which makes them the best place to intervene.",
              many: "Your body works hard around closeness. That is tiring, and it is also why the body-first tools below will help.",
            },
          },
          {
            id: "grounding",
            kind: "timer",
            title: "Back inside the window",
            seconds: 75,
            cues: [
              "Put both feet on the floor. Breathe out slowly.",
              "Name five things you can see.",
              "Four things you can hear.",
              "Three things you can feel: your clothes, the chair, the air.",
              "Two things you can smell, or would like to.",
              "One slow breath out. You are here. Nothing needs deciding right now.",
            ],
          },
          {
            id: "edge-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia wrote her plan for the next evening at Tom's. Her first try at the signal was \"when I'm already annoyed with him\", which is too late: by then the move has started. So she went looking for something earlier.",
            steps: [
              { label: "Your earliest body signal", text: "my shoulders creeping up and a hot, tight feeling in my chest, usually when he puts his arm round me on the sofa" },
              { label: "What you'll do instead", text: "go to the bathroom, do the five-four-three grounding, then come back and sit next to him for a bit longer" },
              { label: "The exit move you'll skip", text: "suddenly remembering marking I have to do, and going home" },
            ],
            note: "\"Already annoyed\" is the middle of the move. Shoulders going up comes before it, while there is still a choice. Look for the earliest thing you can feel, not the first thing you notice.",
          },
          {
            id: "edge-plan",
            kind: "script",
            prompt: "Your plan for the edge.",
            template: [
              "When I notice {signal},",
              "I'll know I'm at the edge of my window,",
              "and I'll {action} instead of {exit}.",
            ],
            fields: [
              { key: "signal", label: "Your earliest body signal", placeholder: "that trapped feeling in my chest" },
              { key: "action", label: "What you'll do instead", placeholder: "do the five-four-three grounding in the bathroom" },
              { key: "exit", label: "The exit move you'll skip", placeholder: "picking a fight about the washing up" },
            ],
          },
        ],
        takeaway: "The body says \"too much\" before your mind says \"get out\". Listen to the body first.",
      },
      {
        day: 4,
        title: "The stories about needing people",
        minutes: 17,
        technique: "CBT · beliefs",
        intro:
          "Underneath the moves are a few beliefs about what happens when you let someone in. Today you catch one and test it.",
        blocks: [
          {
            id: "beliefs-read",
            kind: "read",
            title: "The rules you did not know you had",
            body: [
              "Most people who keep others at arm's length are following rules they never chose. \"Needing people is weak.\" \"If they see the real me, they'll leave.\" \"Sooner or later, everyone lets you down.\" \"I'm too much, or not enough.\"",
              "These rules made sense once. They were learned somewhere, usually early. The trouble is that they run automatically now, and they treat every new person as if they were the one who taught you the rule.",
            ],
            why: "Aaron Beck's cognitive therapy distinguishes passing thoughts from core beliefs: deeper, older assumptions that shape how we read situations. Thought records are the standard way to bring a belief into the open and check it against the evidence.",
          },
          {
            id: "my-beliefs",
            kind: "choose",
            prompt: "Which of these feel true in your gut, even if you know they're not?",
            options: [
              "Needing people is weak",
              "If they see the real me, they'll leave",
              "Everyone lets you down eventually",
              "I'm too much for people",
              "I'm not enough for people",
              "It's safer to rely on myself",
              "If I get close, I'll lose myself",
              "Love always comes with strings",
            ],
          },
          {
            id: "real-me-belief-before",
            kind: "belief",
            statement: "If they see the real me, they'll leave.",
            phase: "before",
          },
          {
            id: "record-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia used a Thursday when she cried at Tom's after a bad parents' evening. Her first try at the last line was \"Tom would never leave me\". She did not believe it, so she rewrote it using only what had actually happened.",
            steps: [
              {
                label: "What happened",
                text: "After a bad parents' evening I cried at Tom's. He hugged me and made tea and let me talk. The next day I told him I'd \"just been tired\" and didn't answer his message asking how I was.",
              },
              {
                label: "What went through your head",
                text: "He's seen me fall apart now. He'll realise I'm hard work, and he'll start going off me.",
              },
              {
                label: "What actually supports it, and what does not",
                text: "For: when I was little, crying usually got \"oh, not again\". Against: Tom stayed up with me until one, and texted first thing to check on me. Nothing he did said I was too much. The only person who went cold afterwards was me.",
              },
              {
                label: "A more complete way to see it",
                text: "Being seen upset felt exposing, and that was uncomfortable. What Tom actually did was look after me. The belief was expecting him to leave, and I was the one who pulled away.",
              },
            ],
            note: "\"Tom would never leave me\" was the opposite belief, not a balanced one, and it fell over as soon as she read it back. The rewrite only uses things that happened, which is why it held. There is a second, shorter example in the exercise below if you want one.",
          },
          {
            id: "belief-record",
            kind: "thoughts",
            prompt: "Take a recent moment when one of these beliefs was running, and pull it apart.",
            example: {
              situation: "My friend offered to come round when I was ill. I said I was fine and didn't answer her next message.",
              thought: "If she sees me like this she'll think I'm a mess. It's easier to handle it myself.",
              evidence: "For: people have judged me before. Against: she's seen me at my worst before and stayed. She offered, which means she wanted to. I felt worse alone.",
              balanced: "Letting her come would have been uncomfortable, not dangerous. The rule protected me from something she wasn't going to do.",
            },
          },
          {
            id: "real-me-belief-after",
            kind: "belief",
            statement: "If they see the real me, they'll leave.",
            phase: "after",
            pair: "real-me-belief-before",
          },
        ],
        takeaway: "An old rule can feel like a fact. It is still only a rule, and rules can be tested.",
      },
      {
        day: 5,
        title: "Where you stand now",
        minutes: 10,
        technique: "Baseline measure",
        intro:
          "Three quick measures to close the week. You will take them again in week 4, so you can see what has moved.",
        blocks: [
          {
            id: "baseline-read",
            kind: "read",
            title: "Why measure",
            body: [
              "Change in how close you can let people get is slow and easy to miss. On a bad day it can feel as if nothing has shifted at all.",
              "An honest number now gives you something to compare against later. There are no good or bad answers.",
            ],
            why: "Structured therapies measure at the start and repeat the measure later, partly to see what is working and partly because seeing change in writing helps people keep going.",
          },
          {
            id: "urge-baseline",
            kind: "scale",
            better: "lower",
            prompt: "When someone gets close, how strong is the urge to pull away?",
            low: "none",
            high: "overwhelming",
          },
          {
            id: "stay-baseline",
            kind: "scale",
            prompt: "How able are you to stay present and open when things get close?",
            low: "not at all",
            high: "completely",
          },
          {
            id: "worthy-baseline",
            kind: "scale",
            prompt: "How much do you feel you deserve steady, reliable love?",
            low: "not at all",
            high: "completely",
          },
          {
            id: "week1-notice",
            kind: "reflect",
            prompt: "What did you notice about the way you pull away this week that you had not seen before?",
          },
        ],
        takeaway: "You have a starting point. Everything from here is measured against it.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 2 ═════════════════════════════ */
  {
    week: 2,
    theme: "Understand it",
    goal: "Understand where the guard came from, what it protects, and how the loop keeps itself going.",
    sessions: [
      {
        day: 1,
        title: "Why closeness feels dangerous",
        minutes: 15,
        technique: "Avoidant deactivation",
        intro:
          "Nobody is born wary of closeness. The wariness was learned, and it was learned for good reasons. Today you look at where yours came from.",
        blocks: [
          {
            id: "origins-read",
            kind: "read",
            title: "A guard built for a reason",
            body: [
              "Children need closeness, and they adapt to whatever response they get when they reach for it. If reaching out was met with warmth, closeness becomes safe. If it was met with irritation, overwhelm, unpredictability or \"stop making a fuss\", the child learns something else: turn the need down, handle it alone, do not count on anyone.",
              "That was a clever adaptation. It protected you from repeated disappointment. The problem is that it still runs in adult relationships, with people who might have met your needs perfectly well.",
              "This is not about blaming anyone. Most parents did the best they could with what they had. It is about seeing that your guard was built for a place you no longer live.",
            ],
            why: "Mary Ainsworth's research in the 1970s found that infants whose caregivers were consistently uncomfortable with their distress learned to hide it. A 1977 study by Alan Sroufe and Everett Waters found that these infants looked calm while their heart rates showed they were not. Later research traced how such early strategies carry into adult relationships.",
          },
          {
            id: "origins-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia kept to a general picture, as the hint below suggests. Her first go was one line. Then she made it specific, without going anywhere she did not want to go.",
            steps: [
              { label: "First go", text: "It was fine. Mum and Dad were just busy." },
              {
                label: "Made specific",
                text: "Dad worked away a lot and Mum had three of us. When I was upset she'd sigh and say \"don't make a fuss, Nadia, I've got enough on.\" I'm the eldest, so I learned to sort myself out and help with my brothers instead. I don't remember anyone being cross. I remember being the easy one.",
              },
            ],
            note: "\"Busy\" was true, and it was also a way of not looking. The second answer does not blame her mum, who was stretched thin. It just shows where \"handle it alone\" was learned, which is all this question asks.",
          },
          {
            id: "needed-someone",
            kind: "reflect",
            prompt: "Growing up, what usually happened when you were upset and needed someone?",
            hint: "A general picture is enough. You do not need to go into anything painful.",
          },
          {
            id: "what-learned",
            kind: "choose",
            prompt: "What did you learn about needing people?",
            options: [
              "Needing people is weak",
              "My feelings are too much for others",
              "It's safer to handle things alone",
              "Love comes with conditions",
              "People leave eventually",
              "If they get close, they'll see the real me",
              "I have to look after everyone else",
            ],
            after: {
              few: "These lessons made sense where you learned them. The question now is whether they still fit your life.",
              many: "You learned a lot about keeping yourself safe. That took strength. Now it is costing you more than it saves.",
            },
          },
          {
            id: "guard-check",
            kind: "check",
            question: "Why might someone who genuinely wants a relationship still feel relieved when a date is cancelled?",
            options: [
              { text: "They don't really want a relationship.", because: "Wanting closeness and fearing it often live side by side. The relief is the fear, not the whole of what they want." },
              { text: "The cancelled date removed the closeness, so the guard could relax.", correct: true, because: "Yes. The relief is real, and it is also a clue: it shows how much effort being close takes right now." },
              { text: "They're just very independent.", because: "Maybe, but independence does not usually bring relief when plans fall through. That feeling points to something working harder underneath." },
            ],
          },
        ],
        takeaway: "Your guard was built for a reason, in a place you no longer live.",
      },
      {
        day: 2,
        title: "Independence as armour",
        minutes: 15,
        technique: "Schema work",
        intro:
          "Independence is a strength. Armour is something else: independence you cannot take off, even when you want to. Today you tell them apart.",
        blocks: [
          {
            id: "armour-read",
            kind: "read",
            title: "When independence stops being a choice",
            body: [
              "Being able to look after yourself is good. Enjoying time alone is good. The question is whether you can put the independence down when someone offers to share the load.",
              "Armour looks like independence from outside. From inside, it feels like you cannot let anyone help, cannot let anyone see you struggle, and always keep one foot out of the door. It protects you from being let down, and it also keeps out the things you actually want.",
            ],
            why: "John Bowlby described \"compulsive self-reliance\": a pattern of insisting on doing everything alone, which he saw as a defence against the risk of needing someone who might not be there. Schema therapy describes related patterns around emotional deprivation and mistrust.",
          },
          {
            id: "armour-belief-before",
            kind: "belief",
            statement: "If I let someone close, I'll lose myself.",
            phase: "before",
          },
          {
            id: "armour-sort",
            kind: "sort",
            prompt: "Healthy independence or armour? Tap each one, then tap where it goes.",
            buckets: ["Healthy independence", "Armour"],
            items: [
              { text: "I enjoy time on my own", answer: "Healthy independence" },
              { text: "I never let anyone see me struggle", answer: "Armour" },
              { text: "I make my own decisions", answer: "Healthy independence" },
              { text: "I'd rather struggle than ask for help", answer: "Armour" },
              { text: "I have my own friends and interests", answer: "Healthy independence" },
              { text: "I feel suffocated when someone relies on me", answer: "Armour" },
              { text: "I always keep a way out", answer: "Armour" },
              { text: "I can be alone without panicking", answer: "Healthy independence" },
            ],
            after: "Healthy independence is something you can choose to set down. Armour is something you cannot take off. The aim is not to lose your independence. It is to get your choice back.",
          },
          {
            id: "armour-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia did the sort first. Her first answer to the second question was \"nothing, I'm fine on my own\", which is exactly what armour would say. So she looked at what she had put in each pile and tried again.",
            steps: [
              {
                label: "What it protects me from",
                text: "Needing someone who turns out to be too busy or too tired for me. Asking and getting a sigh. And ending up like Mum, whose whole life went on everyone else.",
              },
              {
                label: "What it keeps out that I'd actually like",
                text: "Tom looking after me when I'm ill. Telling Bea, my best friend, the real version of my week, not the funny one. Someone knowing my bad days, not just my good ones.",
              },
            ],
            note: "Everything in her healthy-independence pile can stay: her own friends, her own decisions, her evenings alone, her Tuesday netball. None of it has to go for Tom to come closer. Letting someone in and losing yourself are not the same move.",
          },
          {
            id: "armour-reflect",
            kind: "reflect",
            prompt: "What does your armour protect you from? And what does it keep out that you would actually like?",
          },
          {
            id: "armour-belief-after",
            kind: "belief",
            statement: "If I let someone close, I'll lose myself.",
            phase: "after",
            pair: "armour-belief-before",
          },
        ],
        takeaway: "You can keep your independence and still take the armour off.",
      },
      {
        day: 3,
        title: "Testing people",
        minutes: 16,
        technique: "Functional analysis",
        intro:
          "Some people pull away. Others push, to see whether the other person will hold on. Today is about the tests, and the question hidden inside each one.",
        blocks: [
          {
            id: "tests-read",
            kind: "read",
            title: "A test is a question in disguise",
            body: [
              "Picking a fight when what you wanted was reassurance. Going cold to see if they notice. Being at your worst to find out whether they stay. Each of these is a question: \"Do you really care?\" \"Will you leave?\" \"Am I too much?\"",
              "The trouble is the disguise. The other person sees the fight, the coldness, the worst of you, and responds to that. Often they pull back, and the test seems to confirm the fear it was checking.",
              "There is a second trap. People who feel unworthy sometimes feel uneasy when they are treated well, because it does not match how they see themselves. The test is a way of bringing reality back in line with the belief.",
            ],
            why: "Geraldine Downey's research on rejection sensitivity found that people who anxiously expect rejection tend to behave in ways during conflict that increase their partner's anger, making rejection more likely: a self-fulfilling prophecy. William Swann's self-verification research found that people often seek feedback that confirms how they see themselves, even when that view is negative.",
          },
          {
            id: "my-tests",
            kind: "choose",
            prompt: "Which tests have you run?",
            options: [
              "Picking a fight when I wanted reassurance",
              "Going cold to see if they notice",
              "Being at my worst to see if they stay",
              "Pushing them away to see if they come back",
              "Withholding affection to feel in control",
              "Making them jealous",
              "Saying \"maybe we should end it\" without meaning it",
              "Looking for proof that they'll let me down",
            ],
            after: {
              few: "These are your tests. Each one has a question underneath it, and the question can be asked directly.",
              many: "That is a lot of testing, and it usually means a lot of fear about being left. Asking the question straight is scarier, and it works far better.",
            },
          },
          {
            id: "tests-belief-before",
            kind: "belief",
            statement: "If they really cared, they'd pass my tests.",
            phase: "before",
          },
          {
            id: "test-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's most common test is picking a fight. Her first try at the real question was \"why can't he just be on time?\", which is the fight again, not the question. So she asked herself what she had wanted him to say.",
            steps: [
              { label: "The test", text: "pick a fight about something small, like Tom being twenty minutes late, when really I'd been looking forward to seeing him all day" },
              { label: "The real question", text: "\"am I still worth turning up for, now you know me better?\"" },
              { label: "What usually happens", text: "he says sorry, I stay cold, he goes quiet and leaves early, and I think: see, he doesn't really care" },
            ],
            note: "Read the last line again. Tom failed the test because of the test: he was answering the fight, because the question was hidden inside it. Asked straight, it is a question he could actually answer.",
          },
          {
            id: "test-script",
            kind: "script",
            prompt: "Decode your most common test.",
            template: [
              "When I {test},",
              "what I'm really asking is {question}.",
              "What usually happens is {result}.",
            ],
            fields: [
              { key: "test", label: "The test", placeholder: "start an argument about nothing" },
              { key: "question", label: "The real question", placeholder: "\"will you still want me when I'm difficult?\"" },
              { key: "result", label: "What usually happens", placeholder: "they get fed up, and I feel proved right" },
            ],
          },
          {
            id: "tests-belief-after",
            kind: "belief",
            statement: "If they really cared, they'd pass my tests.",
            phase: "after",
            pair: "tests-belief-before",
          },
        ],
        takeaway: "A test is a question in disguise. Ask the question instead.",
      },
      {
        day: 4,
        title: "What leaving costs you",
        minutes: 14,
        technique: "Cost ledger",
        intro:
          "Every exit brings relief. The relief is loud and immediate. The cost is quiet and arrives later. Today you add up the cost.",
        blocks: [
          {
            id: "cost-read",
            kind: "read",
            title: "Relief now, loss later",
            body: [
              "Pulling away works in the short term. The pressure drops. You can breathe. That relief is exactly what keeps the pattern going: the brain learns that leaving makes the bad feeling stop.",
              "What it does not register is the long-term price. The relationships that ended before they started. The friends who stopped asking. The version of you that never got to be known.",
            ],
            why: "In learning theory this is negative reinforcement: a behaviour that removes discomfort gets stronger, even when it causes harm later. It is the same mechanism that keeps avoidance going in anxiety problems, and why writing down the costs matters.",
          },
          {
            id: "cost-belief-before",
            kind: "belief",
            statement: "Pulling away keeps me safe.",
            phase: "before",
          },
          {
            id: "ledger-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's ledger. Her first answer for people was \"nobody really, they just weren't right for me\". Then she wrote the names down.",
            steps: [
              { label: "People", text: "Ollie, who I ended it with by text the week he asked me to move in, and Kemi from work, who stopped inviting me out after I cancelled four times in a row" },
              { label: "Time or chances", text: "most of my twenties, starting over at about month three" },
              { label: "What it made you believe", text: "that I'm just not built for long relationships" },
              { label: "What you want back", text: "someone who knows the boring, real version of me and isn't going anywhere" },
            ],
            note: "\"They weren't right for me\" may have been true of one of them. Written as a list, the same exit at the same point, again and again, looks less like bad luck and more like the loop.",
          },
          {
            id: "leave-ledger",
            kind: "script",
            prompt: "Your ledger. Be specific.",
            template: [
              "Pulling away has cost me {people}.",
              "It has cost me {time}.",
              "It has made me believe {belief}.",
              "What I most want back is {back}.",
            ],
            fields: [
              { key: "people", label: "People", placeholder: "Sam, and probably Priya" },
              { key: "time", label: "Time or chances", placeholder: "three years of starting over" },
              { key: "belief", label: "What it made you believe", placeholder: "that I'm just not relationship material" },
              { key: "back", label: "What you want back", placeholder: "feeling like someone really knows me" },
            ],
          },
          {
            id: "cost-belief-after",
            kind: "belief",
            statement: "Pulling away keeps me safe.",
            phase: "after",
            pair: "cost-belief-before",
          },
          {
            id: "got-away",
            kind: "reflect",
            prompt: "Is there someone you pushed away that you still think about? What would you do differently now?",
          },
        ],
        takeaway: "Leaving buys relief with something you want more.",
      },
      {
        day: 5,
        title: "What pulling away protects",
        minutes: 16,
        technique: "Formulation",
        intro:
          "This week you have looked at the triggers, the beliefs, the body, the tests and the costs. Today you put them together into one loop, so you can see where to break it.",
        blocks: [
          {
            id: "loop-read",
            kind: "read",
            title: "The loop",
            body: [
              "The pattern usually runs like this. Something happens that increases closeness. An old belief fires: \"they'll leave\", \"I'll be trapped\", \"they'll see the real me\". A feeling follows, fear or pressure or numbness. You make an exit move or run a test. You feel relief. Later, the relationship is damaged or ends, which seems to prove the belief was right all along.",
              "A loop has several places to break it. You have already started on some: noticing the trigger, calming the body, questioning the belief. Next week you practise breaking it at the move itself.",
            ],
            why: "A formulation is the map a therapist builds with a client to show how triggers, thoughts, feelings and behaviours keep each other going. Writing your own is one of the most useful things you can do in self-guided work.",
          },
          {
            id: "loop-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia wrote her loop from the Sunday she left Tom's early. Her first try at the belief was \"I'm just not that into him\". That is where the loop ends up, not the belief that starts it, so she looked again.",
            steps: [
              { label: "The trigger", text: "Tom tells me his mum wants to meet me" },
              { label: "The belief", text: "once people really know me, they find me hard work and go" },
              { label: "The feeling", text: "trapped, and a bit sick" },
              { label: "The move", text: "find everything about him irritating and leave early with made-up marking" },
              { label: "The relief", text: "light, like I can breathe again" },
              { label: "The cost", text: "he gets hurt and careful around me, and it feels like more proof it was never going to work" },
            ],
            note: "With \"I'm not that into him\" in the middle, the loop had no way out except leaving. With the real belief there, she can see three places to break it: the moment he says something close, the tight chest, and the urge to go.",
          },
          {
            id: "my-loop",
            kind: "script",
            prompt: "Write your loop.",
            template: [
              "When {trigger},",
              "I start believing {belief}.",
              "I feel {feeling}, so I {move}.",
              "For a while I feel {relief}.",
              "Later, {cost}, which seems to prove the belief all over again.",
            ],
            fields: [
              { key: "trigger", label: "The trigger", placeholder: "they say they're falling for me" },
              { key: "belief", label: "The belief", placeholder: "they don't know what I'm really like" },
              { key: "feeling", label: "The feeling", placeholder: "trapped and a bit sick" },
              { key: "move", label: "The move", placeholder: "go quiet for a few days" },
              { key: "relief", label: "The relief", placeholder: "free again" },
              { key: "cost", label: "The cost", placeholder: "they give up on me" },
            ],
          },
          {
            id: "urge-w2",
            kind: "scale",
            better: "lower",
            prompt: "When someone gets close, how strong is the urge to pull away?",
            low: "none",
            high: "overwhelming",
            compareTo: { week: 1, day: 5, id: "urge-baseline", label: "At the end of week 1" },
          },
          {
            id: "week2-notice",
            kind: "reflect",
            prompt: "What do you understand about your pulling away now that you did not two weeks ago?",
          },
        ],
        takeaway: "It is a loop, and a loop has more than one place to break it.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 3 ═════════════════════════════ */
  {
    week: 3,
    theme: "Change it",
    goal: "Practise staying, taking space without vanishing, receiving help, and saying one true thing.",
    sessions: [
      {
        day: 1,
        title: "Ten minutes longer",
        minutes: 16,
        technique: "Exposure · tolerance",
        intro:
          "Every time you leave when the feeling peaks, your brain learns that leaving is what made it stop. Today you teach it something new: the feeling passes on its own.",
        blocks: [
          {
            id: "stay-read",
            kind: "read",
            title: "The wave passes",
            body: [
              "The urge to get out rises, peaks and falls, like a wave. If you always act at the peak, you never find out that it would have fallen anyway.",
              "Staying a little longer than the urge wants, ten minutes, not ten hours, lets your brain collect new evidence: I stayed, it was uncomfortable, and nothing bad happened. Repeated, that evidence changes what closeness feels like.",
              "You are not forcing yourself to stay in anything that is actually wrong. You are only testing whether the feeling is a reliable guide.",
            ],
            why: "Exposure is one of the most effective techniques in psychology for fear and avoidance. The psychologist Michelle Craske's work on inhibitory learning shows that what matters is discovering that the feared outcome does not happen, which only happens if you stay long enough to find out.",
          },
          {
            id: "wave-belief-before",
            kind: "belief",
            statement: "If I don't get out when the urge peaks, it will just keep building.",
            phase: "before",
          },
          {
            id: "ride-wave",
            kind: "timer",
            title: "Riding the wave",
            seconds: 120,
            cues: [
              "Think of a recent moment you wanted to get out. Let a little of that feeling come back.",
              "Notice where it sits in your body. Just notice.",
              "Rate it silently from 0 to 10.",
              "Breathe out slowly. You don't need to do anything with it.",
              "Notice if it has changed at all. Up, down, or moved somewhere else.",
              "Rate it again. It usually drops when nothing is done to it.",
            ],
          },
          {
            id: "ten-more-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia tried it on a Wednesday evening at Tom's. He got his laptop out to look at cottages for a holiday next summer, and she felt the urge to say she was tired and go home.",
            steps: [
              {
                label: "Before: what I predicted",
                text: "If I stay, the trapped feeling will keep getting worse until I snap at him about something. The urge will get to about 9.",
              },
              {
                label: "After: what actually happened",
                text: "It got to about 8 while he was scrolling through cottages. I went to the bathroom and did the grounding, and when I came back it was more like 5. Twenty minutes later we were arguing about whether Wales counts as a holiday abroad, and it was about 2. I stayed the night.",
              },
              {
                label: "So: what I learned about the urge",
                text: "It peaks and drops on its own, and faster than I thought. Leaving was never what made it stop. It just meant I never got to see it stop.",
              },
            ],
            note: "She did not have to feel fine to stay. She stayed with the urge at 8 and found out what it did next. That is the whole exercise, and ten minutes is enough to start.",
          },
          {
            id: "ten-more",
            kind: "experiment",
            task: "Next time you feel the urge to leave, end a conversation, go quiet or change the subject when someone is close, stay ten more minutes first.",
            predictPrompt: "What do you predict will happen if you stay? How strong will the urge get, from 0 to 10?",
            resultPrompt: "What actually happened? How strong did the urge get, and what happened to it?",
            learnPrompt: "What does this tell you about the urge?",
          },
          {
            id: "wave-belief-after",
            kind: "belief",
            statement: "If I don't get out when the urge peaks, it will just keep building.",
            phase: "after",
            pair: "wave-belief-before",
          },
        ],
        takeaway: "The urge to leave rises and falls on its own. You do not have to act at the peak.",
      },
      {
        day: 2,
        title: "Naming a return time",
        minutes: 13,
        technique: "Communication skill",
        intro:
          "Needing space is fine. Vanishing is what does the damage. Today you learn the sentence that turns one into the other.",
        blocks: [
          {
            id: "return-read",
            kind: "read",
            title: "Space, with a way back",
            body: [
              "When you go quiet without explanation, the other person fills the silence with the worst story available. By the time you come back, there is a new problem to deal with.",
              "The fix is small. Take the space, and say when you will be back. \"I need a bit of time to myself tonight. I'm not going anywhere. I'll call you tomorrow after work.\" Your need is met, and theirs is too.",
              "Then keep the promise. The return is what builds trust. Each time you come back when you said you would, the space becomes safer for both of you.",
            ],
            why: "John Gottman's research on couples found that when people are overwhelmed in conflict, a break of at least twenty minutes helps them calm down, but the break works best when both people know it is a pause and not an exit.",
          },
          {
            id: "return-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia wrote hers for the end of a long week, when her usual move is to go quiet until Monday. Her first draft was \"I need some space, I'll be in touch\", which has no way back in it.",
            steps: [
              { label: "Why, briefly", text: "recharge after a full-on week at school" },
              { label: "How you'll come back", text: "ring you" },
              { label: "When", text: "on Saturday afternoon" },
            ],
            note: "\"I'll be in touch\" would have left Tom guessing all weekend. \"Saturday afternoon\" gives him something to hold on to, and gives her something to keep. She rang at four, and he said it was the first Friday night in a while he had not spent wondering what he had done.",
          },
          {
            id: "return-script",
            kind: "script",
            prompt: "Write your sentence.",
            template: [
              "I need some space to {reason}.",
              "I'm not going anywhere.",
              "I'll {return} {when}.",
            ],
            fields: [
              { key: "reason", label: "Why, briefly", placeholder: "get my head straight after this week" },
              { key: "return", label: "How you'll come back", placeholder: "call you" },
              { key: "when", label: "When", placeholder: "tomorrow evening" },
            ],
          },
          {
            id: "return-check",
            kind: "check",
            question: "Which of these is taking space in a way that protects the relationship?",
            options: [
              { text: "Not replying for two days and then acting as if nothing happened.", because: "This is the vanishing version. They spend two days not knowing whether you have gone." },
              { text: "\"I'm wiped out, I need a quiet night. Can we talk tomorrow at lunch?\"", correct: true, because: "Yes. The need is stated, and there is a clear way back." },
              { text: "\"I just need space, I don't know how long.\"", because: "Honest, and better than silence, but without a return time it can still feel like the start of an ending." },
            ],
          },
          {
            id: "who-needs",
            kind: "reflect",
            prompt: "Who in your life most needs to hear that sentence from you, and when is the next time you are likely to need it?",
          },
        ],
        takeaway: "Take the space. Name the return. Keep the promise.",
      },
      {
        day: 3,
        title: "Letting someone help",
        minutes: 13,
        technique: "Graded exposure",
        intro:
          "For someone who handles everything alone, accepting help is its own kind of exposure. Today you build a ladder, and take the first step up it.",
        blocks: [
          {
            id: "help-read",
            kind: "read",
            title: "Receiving is a skill",
            body: [
              "Closeness grows partly through small moments of depending on each other. When you never let anyone help, you deny them the chance to show up for you, and you never get the evidence that they would.",
              "Start small. The aim is not to hand over your life. It is to let someone do one small thing for you and notice what that feels like.",
            ],
            why: "Graded exposure means facing something difficult in steps, from easiest to hardest, so each step feels possible. It is a standard technique in cognitive behavioural therapy for anything a person has learned to avoid.",
          },
          {
            id: "help-ladder",
            kind: "sort",
            prompt: "Sort these by how hard they would feel for you. There are no right answers.",
            buckets: ["Easy", "Hard", "Very hard"],
            items: [
              { text: "Ask someone to recommend a film" },
              { text: "Let someone pay for a coffee without arguing" },
              { text: "Ask for help carrying something" },
              { text: "Tell someone I've had a bad day" },
              { text: "Ask someone to come with me to an appointment" },
              { text: "Let someone look after me when I'm ill" },
              { text: "Ask for a hug" },
              { text: "Say \"I need you\" and mean it" },
            ],
          },
          {
            id: "help-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's first pick came from Very hard: letting Tom look after her the next time she is ill. She moved down to Hard, to something she would actually do this week.",
            steps: [
              { label: "Who", text: "Tom" },
              { label: "What", text: "building the bookcase that's been in its box in my hallway since March, and I won't take over halfway through" },
            ],
            note: "Very hard can wait. A step she will take this week teaches her more than one she keeps putting off. And the last part, not taking over, is where the real practice is: letting him do it his way, slightly wonky shelf and all.",
          },
          {
            id: "help-plan",
            kind: "script",
            prompt: "Pick one from Easy or Hard. Not Very hard, yet.",
            template: ["This week, I'll let {person}", "help me with {thing}."],
            fields: [
              { key: "person", label: "Who", placeholder: "my sister" },
              { key: "thing", label: "What", placeholder: "moving the wardrobe, and I won't insist on doing most of it" },
            ],
          },
          {
            id: "help-after",
            kind: "reflect",
            prompt: "Afterwards, come back and write: how did it feel to receive, and how did they seem?",
          },
        ],
        takeaway: "Letting people help is not weakness. It is how closeness gets built.",
      },
      {
        day: 4,
        title: "Saying one true thing",
        minutes: 14,
        technique: "Vulnerability practice",
        intro:
          "Intimacy is not built by grand confessions. It is built by small true things, said and received well. Today you say one.",
        blocks: [
          {
            id: "true-read",
            kind: "read",
            title: "Small disclosures, received well",
            body: [
              "Closeness grows in a simple way: one person shares something a little personal, and the other responds with interest and care. Then it happens again, a little deeper. That is the whole mechanism.",
              "If you tend to keep things back, you do not need to start with your deepest secret. Start with something slightly truer than you usually say. \"I was nervous about tonight.\" \"I actually really missed you.\" \"That comment hurt a bit.\"",
            ],
            why: "Harry Reis and Phillip Shaver's intimacy process model describes closeness as built through disclosure met with responsiveness. In a 1997 study led by Arthur Aron, pairs of strangers who took turns answering gradually more personal questions for 45 minutes felt markedly closer than pairs who made small talk.",
          },
          {
            id: "true-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia drafted hers for Tom. Her first draft was a joke, which is how she usually says anything that matters.",
            steps: [
              { label: "First draft", text: "\"Fair warning, I'm a bit of a nightmare when things are going well, haha.\"" },
              {
                label: "Your true thing",
                text: "\"When you said your mum wanted to meet me, I got scared, and that's why I left early that Sunday. It wasn't the humming.\"",
              },
            ],
            note: "The joke asks him to laugh it off. The true version is small and specific, and it gives him something real to answer. It does not need to be her deepest secret. It only needs to be a little truer than she usually says.",
          },
          {
            id: "true-thing",
            kind: "script",
            prompt: "Draft it.",
            template: ["Something I don't usually say:", "{truth}"],
            fields: [
              { key: "truth", label: "Your true thing", placeholder: "I get scared when things are going well, and that's why I went quiet last week" },
            ],
          },
          {
            id: "say-it",
            kind: "experiment",
            task: "Say your true thing, or one like it, to someone you are close to this week.",
            predictPrompt: "What do you predict they will do? How exposed will you feel, from 0 to 10?",
            resultPrompt: "What did they actually do? How exposed did you feel?",
            learnPrompt: "What does this tell you about letting people see you?",
          },
        ],
        takeaway: "Intimacy is small true things, said and received. Say one.",
      },
      {
        day: 5,
        title: "The closeness experiment",
        minutes: 15,
        technique: "Behavioural experiment",
        intro:
          "Your guard makes predictions about what happens if you move closer. This week's last session is a direct test of one of them.",
        blocks: [
          {
            id: "exp-read",
            kind: "read",
            title: "Test the prediction",
            body: [
              "\"If I say I missed them, I'll look desperate.\" \"If I stay the whole weekend, I'll feel trapped.\" \"If I plan something next month, I'm locked in.\" These predictions feel like facts because you have always avoided testing them.",
              "Pick one closeness move and try it once. Write down what you predict, then what happens. You may be surprised. If you are not, you have learned something real too.",
              "Rate the belief below now, before you start. Come back once you have done your move, write down what happened, and rate it again.",
            ],
            why: "Behavioural experiments are a core technique in cognitive behavioural therapy. Testing a prediction in real life tends to shift beliefs more than arguing with them.",
          },
          {
            id: "pick-closeness",
            kind: "choose",
            prompt: "Pick the move you will try. One is enough.",
            options: [
              "Say \"I missed you\"",
              "Stay the morning instead of rushing off",
              "Plan something a month ahead",
              "Reply warmly within the hour when I'd normally delay",
              "Tell them something I like about them",
              "Share something I'm worried about",
              "Introduce them to a friend",
            ],
          },
          {
            id: "closeness-belief-before",
            kind: "belief",
            statement: "If I let them get closer, it will go wrong.",
            phase: "before",
          },
          {
            id: "closeness-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia picked \"Introduce them to a friend\" and asked Tom to come for a drink with Bea, her best friend since university. She rated the belief at 75% before and 45% after.",
            steps: [
              {
                label: "Before: what my guard predicted",
                text: "It'll be awkward, Bea will find him boring, and afterwards it will feel as if my whole life has his name on it. I believe it about 7 out of 10.",
              },
              {
                label: "After: what actually happened",
                text: "I was jumpy for the first half hour and kept checking my phone. Then they found out they both hate coriander and spent ten minutes on it. Bea texted me later: \"he's lovely, and you were softer with him\". The next day I had a wobble, a sort of \"this is getting real\" feeling. I told Tom I'd had a nice time instead of going quiet, and the wobble passed.",
              },
              {
                label: "So: what it tells me about the prediction",
                text: "My guard predicted a disaster and got an awkward half hour. The wobble came, and it went without me doing anything with it. Closer was uncomfortable. It didn't go wrong.",
              },
            ],
            note: "Her result was not perfect, which is what makes it believable. She was still jumpy, and she still had a wobble. What did not happen was the thing her guard predicted.",
          },
          {
            id: "closeness-exp",
            kind: "experiment",
            task: "Do the closeness move you picked, once, this week.",
            predictPrompt: "What does your guard predict will happen? How strongly do you believe it, from 0 to 10?",
            resultPrompt: "What actually happened?",
            learnPrompt: "What does that tell you about the prediction?",
          },
          {
            id: "closeness-belief-after",
            kind: "belief",
            statement: "If I let them get closer, it will go wrong.",
            phase: "after",
            pair: "closeness-belief-before",
          },
          {
            id: "week3-notice",
            kind: "reflect",
            prompt: "Of everything you tried this week, what surprised you most?",
          },
        ],
        takeaway: "You do not have to believe closeness is safe. You just have to test it once.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 4 ═════════════════════════════ */
  {
    week: 4,
    theme: "Live it",
    goal: "Choose closeness by what you value, make peace with the part that runs, and plan for the day it tries again.",
    sessions: [
      {
        day: 1,
        title: "What you want from closeness",
        minutes: 14,
        technique: "ACT · values",
        intro:
          "The part of you that runs has been making a lot of decisions. Today you hear from the part that wants to stay.",
        blocks: [
          {
            id: "values-read",
            kind: "read",
            title: "Want and fear, at the same time",
            body: [
              "You can want closeness and fear it at once. Most people with this pattern do. The fear has been louder, so it has been deciding.",
              "Values are a way of letting the other part speak. Not \"I should want a relationship\", but \"what matters to me about being close to people, when fear is not choosing?\"",
              "The fear will still be there. The difference is that it rides along instead of driving.",
            ],
            why: "Acceptance and Commitment Therapy, developed by Steven Hayes, focuses on acting in line with your values while making room for difficult feelings, rather than waiting for the feelings to go away first.",
          },
          {
            id: "closeness-values",
            kind: "choose",
            prompt: "What matters to you about closeness, when fear isn't choosing?",
            options: [
              "Being really known by someone",
              "Laughing with someone",
              "Being relied on",
              "Someone to come home to",
              "Being looked after sometimes",
              "Building something together",
              "Freedom within closeness",
              "Not having to be strong all the time",
            ],
          },
          {
            id: "values-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's first try was \"I want to be close to someone, but I'll probably always want to run.\" The \"but\" let the fear have the last word, so she wrote it again, with both halves allowed.",
            steps: [
              { label: "What you want", text: "be known on my bad days, not just my good ones" },
              { label: "The fear that will come along", text: "scared that I'll be too much" },
            ],
            note: "Her want is specific enough to recognise when it happens: Tom making tea after parents' evening was exactly this. And the fear is in the sentence too. It has not gone anywhere. It just is not the one deciding.",
          },
          {
            id: "values-script",
            kind: "script",
            prompt: "Write it with \"and\", not \"but\".",
            template: ["I want relationships where I can {value},", "and I can feel {fear} while I build them."],
            fields: [
              { key: "value", label: "What you want", placeholder: "be known, even the messy parts" },
              { key: "fear", label: "The fear that will come along", placeholder: "scared of being trapped" },
            ],
          },
        ],
        takeaway: "The fear can come along. It just doesn't get to drive.",
      },
      {
        day: 2,
        title: "Kindness to the part that runs",
        minutes: 13,
        technique: "Compassion-focused",
        intro:
          "It is easy to be angry at the part of you that pulls away. It has cost you a lot. Today you try something different: understanding it.",
        blocks: [
          {
            id: "kind-read",
            kind: "read",
            title: "The guard was trying to help",
            body: [
              "The part that runs was never trying to ruin your life. It was trying to protect you, using the only method it knew. Being harsh with it tends to make it work harder, because criticism is another kind of threat.",
              "Treating it with some kindness, the way you might speak to a scared child who hides, makes it easier to set down.",
            ],
            why: "Paul Gilbert's compassion-focused therapy is built on the idea that shame and self-criticism keep threat responses switched on, and that deliberately practising warmth toward yourself helps them settle.",
          },
          {
            id: "kind-timer",
            kind: "timer",
            title: "Meeting the part that runs",
            seconds: 90,
            cues: [
              "Sit comfortably. Breathe out slowly.",
              "Picture the part of you that pulls away. Maybe as a younger you.",
              "Notice what it is afraid of.",
              "Say to it, silently: \"I know you were trying to keep me safe.\"",
              "And: \"I've got this now. You can rest a bit.\"",
              "Stay with it for a few breaths, even if it feels strange.",
            ],
          },
          {
            id: "kind-words",
            kind: "reflect",
            prompt: "What would you say to that part of you, if you weren't annoyed with it?",
          },
        ],
        takeaway: "The part that runs was protecting you. Thank it, then choose differently.",
      },
      {
        day: 3,
        title: "Your early warning signs",
        minutes: 14,
        technique: "Relapse prevention",
        intro:
          "The urge to run will come back, probably when things are going well. Today you plan for that, while your head is clear.",
        blocks: [
          {
            id: "relapse-read",
            kind: "read",
            title: "Catch it early",
            body: [
              "Four weeks does not erase a pattern you have had for years. What it can do is make you faster at seeing it. A few days of finding fault is a lapse. Ending something good without saying why is the full pattern.",
              "The difference is a plan made in advance, and ideally someone who knows about it.",
            ],
            why: "Relapse prevention, developed by Alan Marlatt, treats setbacks as predictable rather than as failure, and uses written plans for high-risk moments so a slip does not become a slide.",
          },
          {
            id: "warning-signs",
            kind: "choose",
            prompt: "Which would be your early warning signs?",
            options: [
              "I'm finding fault with them a lot",
              "I'm replying slower on purpose",
              "I'm thinking about an ex, or someone new",
              "Plans are starting to feel like a trap",
              "I've gone numb or flat",
              "I'm suddenly very busy",
              "I'm rehearsing how I'd end it",
              "I'm testing them again",
            ],
          },
          {
            id: "relapse-example",
            kind: "example",
            person: "Nadia",
            situation:
              "Nadia's plan for the next time things with Tom get good. Her first sign was \"when I start thinking about ending it\", until she saw that the fault-finding starts days before that.",
            steps: [
              { label: "Your earliest sign", text: "a list of small things about him starting up in my head, like the humming or his slippers" },
              { label: "What you'll do", text: "do the grounding, reread my loop from week 2, and ask myself what just got closer" },
              { label: "What you'll say", text: "\"I'm a bit in my head this week. It's not you. Are we still on for Thursday?\"" },
            ],
            note: "A mental list of someone's faults is easy to miss, because it feels like noticing rather than doing. That is what makes it a good early sign: it turns up days before anything she would regret.",
          },
          {
            id: "relapse-plan",
            kind: "script",
            prompt: "Your plan.",
            template: [
              "If I notice {sign},",
              "I will {action},",
              "and I will say to them: {words}",
            ],
            fields: [
              { key: "sign", label: "Your earliest sign", placeholder: "I'm rehearsing how I'd end it" },
              { key: "action", label: "What you'll do", placeholder: "reread my loop from week 2 and do the grounding" },
              { key: "words", label: "What you'll say", placeholder: "\"I'm getting in my head a bit. It's not you. I'll be back to normal by the weekend.\"" },
            ],
          },
          {
            id: "call-out",
            kind: "reflect",
            prompt: "Who could gently point it out when you start pulling away? What would you want them to say?",
          },
        ],
        takeaway: "The urge will come back. Now you know what to do when it does.",
      },
      {
        day: 4,
        title: "Choosing to stay",
        minutes: 12,
        technique: "Commitment",
        intro:
          "Four weeks ago you measured three things. Today you measure them again, then write down what you choose from here.",
        blocks: [
          {
            id: "stay-read",
            kind: "read",
            title: "If-then, not someday",
            body: [
              "\"I'll try to be more open\" is a wish. \"When I want to disappear, I'll send the return-time message first\" is a plan. Plans survive stress far better than wishes.",
              "Before writing yours, see how far the numbers have moved.",
            ],
            why: "Peter Gollwitzer's research on implementation intentions found that simple if-then plans make people substantially more likely to follow through on what they intend.",
          },
          {
            id: "urge-final",
            kind: "scale",
            better: "lower",
            prompt: "When someone gets close, how strong is the urge to pull away?",
            low: "none",
            high: "overwhelming",
            compareTo: { week: 1, day: 5, id: "urge-baseline", label: "At the end of week 1" },
          },
          {
            id: "stay-final",
            kind: "scale",
            prompt: "How able are you to stay present and open when things get close?",
            low: "not at all",
            high: "completely",
            compareTo: { week: 1, day: 5, id: "stay-baseline", label: "At the end of week 1" },
          },
          {
            id: "worthy-final",
            kind: "scale",
            prompt: "How much do you feel you deserve steady, reliable love?",
            low: "not at all",
            high: "completely",
            compareTo: { week: 1, day: 5, id: "worthy-baseline", label: "At the end of week 1" },
          },
          {
            id: "commitment",
            kind: "script",
            prompt: "What you choose, from now on.",
            template: [
              "When the urge to run comes, I will {stay}.",
              "I will tell them {tell}.",
              "And I will remember {remember}.",
            ],
            fields: [
              { key: "stay", label: "What you'll do", placeholder: "stay ten more minutes and breathe out slowly" },
              { key: "tell", label: "What you'll tell them", placeholder: "when I need space, and when I'll be back" },
              { key: "remember", label: "What you'll remember", placeholder: "the urge passes, and they are not the person who taught me to run" },
            ],
          },
        ],
        takeaway: "Staying is not the absence of the urge to run. It is choosing, with the urge there.",
      },
      {
        day: 5,
        title: "A letter to your guarded self",
        minutes: 20,
        technique: "Integration · skills card",
        intro:
          "The last session, and the longest, at about twenty minutes. You write to the part of you that has kept people at a distance, and tell it what you have learned. Then you put the skills from these four weeks on one card you can keep. If you are short of time, do the card in a second sitting.",
        blocks: [
          {
            id: "letter-read",
            kind: "read",
            title: "Why a letter",
            body: [
              "Everything here is easier to know on a calm day than in the moment someone gets close. A letter in your own words reaches that moment better than any list.",
              "Keep it somewhere you can find it. Read it the next time you feel the urge to run.",
            ],
            why: "Compassion-focused therapy uses letter writing to help people speak to difficult parts of themselves with warmth, which makes those parts easier to work with rather than fight.",
          },
          {
            id: "guarded-letter",
            kind: "letter",
            to: "your guarded self",
            prompt: "Thank it for what it was protecting you from. Tell it what you have learned about closeness. Tell it what you will do from now on when it gets scared.",
            opening: "Dear guarded part of me,",
          },
          {
            id: "what-changed",
            kind: "reflect",
            prompt: "What has changed in how you see your pulling away since week 1?",
          },
          {
            id: "skills-card",
            kind: "skills",
            title: "Stay, and let them in",
            skills: [
              {
                name: "Write your loop",
                when: "The warmth suddenly goes flat, or you start finding fault, just as things are going well.",
                how: "Ask what happened just before; it is often something good. Then name the loop: trigger, belief, feeling, move, relief, cost. Seeing where you are in it shows you where to break it.",
              },
              {
                name: "Back inside the window",
                when: "Your body says \"too much\": trapped, restless, irritable, or suddenly numb or tired.",
                how: "Feet on the floor and a slow breath out, then five things you can see, four you can hear, three you can feel, two you can smell, one more slow breath. Nothing needs deciding right now.",
              },
              {
                name: "Ten minutes longer",
                when: "The urge to leave, go quiet or change the subject peaks while someone is close.",
                how: "Stay ten more minutes first. Rate the urge from 0 to 10 and watch it rise and fall on its own, without doing anything with it.",
              },
              {
                name: "Naming a return time",
                when: "You genuinely need space, or you can feel yourself about to vanish.",
                how: "Take the space and say when you'll be back: \"I need some space to recharge. I'm not going anywhere. I'll call you tomorrow evening.\" Then keep the promise.",
              },
              {
                name: "Ask the question instead",
                when: "You feel the pull to pick a fight, go cold or be at your worst to see if they stay.",
                how: "Decode the test: find the real question under it, like \"am I still worth turning up for?\", and ask that, straight.",
              },
              {
                name: "Letting someone help",
                when: "Someone offers to help, or you are about to struggle on alone out of habit.",
                how: "One step from Easy or Hard on your ladder: let one person help with one thing, don't take over halfway, and notice how it feels to receive.",
              },
              {
                name: "Saying one true thing",
                when: "You catch yourself joking, deflecting or keeping something back from someone close.",
                how: "Say one small thing a little truer than usual, like \"I was nervous about tonight\", and notice how they respond.",
              },
            ],
            prompts: [
              {
                key: "signs",
                label: "My early warning signs that I'm starting to pull away",
                placeholder: "Start from your list on day 3 of this week. For example: a list of their faults running in my head, or suddenly being very busy.",
              },
              {
                key: "instead",
                label: "What I'll do instead",
                placeholder: "Do the grounding, stay ten more minutes, then send a return-time message instead of going quiet.",
              },
              {
                key: "tell",
                label: "Who I'll tell, and what I'll ask them to do",
                placeholder: "My closest friend. If I start listing everything that's wrong with someone, she can ask me: did they just get closer?",
              },
            ],
          },
        ],
        takeaway: "You can let people in and still be safe. That is the whole point.",
      },
    ],
  },
];
