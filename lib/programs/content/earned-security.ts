import type { Week } from "../types";

/**
 * EARNED SECURITY
 * Quieting the anxious alarm in relationships.
 *
 * For whoever the attachment quiz places in the anxious or fearful range.
 * The name is a real term: "earned security" is what attachment research
 * calls it when someone who started out insecure becomes secure through
 * later experience and reflection. It is not a consolation prize. On the
 * measures that matter, earned-secure adults look like everyone else who
 * is secure.
 *
 * Partners are "they" throughout. Attachment anxiety is not specific to
 * any kind of relationship, and the exercises work the same either way.
 */

export const EARNED_SECURITY: Week[] = [
  /* ═════════════════════════════ WEEK 1 ═════════════════════════════ */
  {
    week: 1,
    theme: "See it",
    goal: "Understand the alarm, map what you do when it goes off, and take an honest baseline.",
    sessions: [
      {
        day: 1,
        title: "The alarm that won't switch off",
        minutes: 14,
        technique: "Attachment psychoeducation · grounding",
        intro:
          "Before changing anything, it helps to understand what is actually happening when a late reply ruins your afternoon. It is not that you are needy. It is a system doing its job too well.",
        blocks: [
          {
            id: "alarm-read",
            kind: "read",
            title: "You have an attachment system, and yours is set sensitive",
            body: [
              "Everyone has an attachment system: a very old part of the brain whose only job is to keep you close to the people you depend on. When it senses distance, it raises an alarm, and the alarm makes you want to close the gap.",
              "In some people the alarm is set sensitive. A slow reply, a flat tone, a change of plans, and it fires, flooding you with the urge to check, ask, fix or pull closer. That is what attachment anxiety is. Not a flaw in your character. A smoke detector that goes off when someone makes toast.",
              "The goal of these four weeks is not to switch the alarm off. You need it. The goal is to recalibrate it, so it goes off for fires and not for toast, and to give you something better to do when it does.",
            ],
            why: "John Bowlby described the attachment system in the 1950s and 60s. Later research by Mario Mikulincer and Phillip Shaver showed that anxiously attached adults use \"hyperactivating\" strategies: they turn the alarm up to make sure they are noticed. It works in the short term and costs a great deal in the long term.",
          },
          {
            id: "exhale",
            kind: "timer",
            title: "Turning the volume down, first",
            seconds: 75,
            cues: [
              "Breathe in through your nose for four.",
              "Breathe out through your mouth for six. The long out-breath is the part that matters.",
              "Again. In for four.",
              "Out for six, slowly, as if through a straw.",
              "Notice your shoulders. Let them drop a centimetre.",
              "One more long breath out.",
            ],
          },
          {
            id: "reply-belief-before",
            kind: "belief",
            statement: "If they take hours to reply, something is wrong.",
            phase: "before",
          },
          {
            id: "alarm-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya is 29, works in a busy pharmacy, and has been with Tom for seven months. He is a site manager, and his phone lives in the van for most of the day. She wrote this on Wednesday evening, about Tuesday.",
            steps: [
              { label: "When it last went off", text: "Tuesday, on my lunch break, at about quarter to one." },
              { label: "What set it off, first try", text: "Tom ignored me all afternoon after I'd told him I missed him." },
              {
                label: "What set it off, plainly",
                text: "At 12.40 I sent \"miss you, are we still on for Friday?\". It showed as read at ten to one. No reply. He answered at 5.15: \"sorry, nightmare on site, yes Friday, miss you too x\".",
              },
            ],
            note: "\"Ignored me\" was the alarm talking: it had already decided what the silence meant. The plain version is just times and words, and it shows what actually set the alarm off: \"read, no reply\". By the time Tom answered, it had been going for four and a half hours.",
          },
          {
            id: "last-alarm",
            kind: "reflect",
            prompt: "When did the alarm last go off? Describe what set it off, as plainly as you can.",
            placeholder: "Sunday afternoon. They'd been online but hadn't answered my message from the morning…",
          },
          {
            id: "fire-or-toast",
            kind: "check",
            question: "Your partner replies to your message three hours later than usual, with \"sorry, crazy day\". What is the alarm most likely responding to?",
            options: [
              { text: "A real sign they are losing interest.", because: "It could be, but one slow reply with an explanation is weak evidence. The alarm treats it as strong evidence. That is the recalibration you are here for." },
              { text: "A change from what it expected, which it reads as distance.", correct: true, because: "Yes. The alarm reacts to change, not to meaning. Knowing that gives you a gap between feeling it and believing it." },
              { text: "Nothing. I'm just being silly.", because: "You are not being silly. The feeling is real. It is just not a reliable reading of the situation." },
            ],
          },
          {
            id: "reply-belief-after",
            kind: "belief",
            statement: "If they take hours to reply, something is wrong.",
            phase: "after",
            pair: "reply-belief-before",
          },
        ],
        takeaway: "The alarm is real. It is just not always right. Those are two different things.",
      },
      {
        day: 2,
        title: "Your protest moves",
        minutes: 14,
        technique: "Pattern mapping",
        intro:
          "When the alarm goes off, everyone has their moves: things we do to force closeness back. They usually backfire, and we usually do them anyway. Today you name yours.",
        blocks: [
          {
            id: "protest-read",
            kind: "read",
            title: "Protest behaviour",
            body: [
              "Bowlby noticed that young children separated from a parent protest: crying, searching, clinging. Adults do it too, in adult ways. Double texting. Going cold to make them notice. Checking their online status. Starting a fight so at least there is contact. Threatening to leave, hoping to be stopped.",
              "The logic is the same as the child's: get their attention, get them back. The problem is that most adult protest moves push people away, which sets the alarm off harder, which produces more protest.",
            ],
            why: "Amir Levine and Rachel Heller popularised the term protest behaviour for adults in their book Attached. Naming your own moves is the first step, because you cannot choose a different response to something you do automatically.",
          },
          {
            id: "my-moves",
            kind: "choose",
            prompt: "Which of these do you do when the alarm goes off?",
            options: [
              "Sending a second or third message",
              "Checking when they were last online",
              "Going quiet to see if they notice",
              "Picking a fight",
              "Asking \"are we okay?\"",
              "Making them jealous",
              "Threatening to leave",
              "Rereading old messages for clues",
              "Asking friends to decode their texts",
            ],
            after: {
              few: "These are your moves. You will notice them faster now, often before you have finished doing them.",
              many: "That is a lot of energy going into managing the alarm. None of these make you a bad partner. They make you someone who has been very frightened of losing people.",
            },
          },
          {
            id: "moves-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya ticked four moves. She nearly named double texting as her main one, because it felt less embarrassing to admit. Going quiet was the one she actually used most.",
            steps: [
              {
                label: "The move I use most",
                text: "Going quiet. If Tom is slow to reply, I make myself slower and keep my answers short, to see if he notices.",
              },
              {
                label: "What I wanted to happen",
                text: "For him to notice I'd gone cool, ask what was wrong, and make a bit of a fuss of me.",
              },
              {
                label: "What actually happened",
                text: "He didn't notice for a day and a half. Then he asked \"you okay?\", I said \"fine\", and we had a stiff, quiet evening where I was cross that he hadn't guessed.",
              },
            ],
            note: "A test like this can only be passed by someone who reads your mind. Pick the move you really use most, not the one that is easiest to admit. Week 3 turns a move like this into a plain request.",
          },
          {
            id: "move-result",
            kind: "reflect",
            prompt: "Pick the move you use most. The last time you used it, what did you want to happen, and what actually happened?",
          },
        ],
        takeaway: "Every protest move is a way of saying \"please don't leave\". There are clearer ways to say it.",
      },
      {
        day: 3,
        title: "The waiting-for-a-reply spiral",
        minutes: 15,
        technique: "CBT · thought record",
        intro:
          "The spiral usually starts with a single thought, arrives fully formed, and feels like a fact. Today you catch one and look at it properly.",
        blocks: [
          {
            id: "spiral-read",
            kind: "read",
            title: "Automatic thoughts",
            body: [
              "Between the event (no reply) and the feeling (panic) there is almost always a thought you barely notice: \"they're losing interest\", \"I said something wrong\", \"they're with someone else\". It arrives so fast it does not feel like a thought. It feels like knowing.",
              "A thought record slows that down. You write down what happened, the thought, and then, like a fair witness, what actually supports it and what does not. You are not trying to think positively. You are trying to see the whole picture.",
            ],
            why: "Thought records come from Aaron Beck's cognitive therapy and are among the most studied tools in psychology. The act of writing the thought down, rather than just thinking it, is itself part of what loosens its grip.",
          },
          {
            id: "spiral-record",
            kind: "thoughts",
            prompt: "Take a recent time you waited for a reply and pull it apart.",
            example: {
              situation: "Messaged at 10am. By 4pm, no reply, though they'd posted on social media at 1pm.",
              thought: "They're bored of me. They'd rather do anything than talk to me.",
              evidence: "For: they posted but didn't reply. Against: they said on Friday they'd be slammed this week, they've replied every other day, and last weekend they planned something for us.",
              balanced: "They're busy and replying slowly this week. Posting a photo takes five seconds; a real reply takes attention they may not have right now.",
            },
          },
          {
            id: "spiral-feel",
            kind: "scale",
            better: "lower",
            prompt: "Having written it down, how strongly do you believe the original thought now?",
            low: "not at all",
            high: "completely",
          },
        ],
        takeaway: "A thought that arrives fast is not the same as a thought that is true.",
      },
      {
        day: 4,
        title: "The spiral in your body",
        minutes: 13,
        technique: "Interoception · distress tolerance",
        intro:
          "The alarm is not just in your head. It is in your chest and stomach and hands, and sometimes the fastest way to quieten it is through the body, not through reasoning.",
        blocks: [
          {
            id: "body-read",
            kind: "read",
            title: "Why you cannot think your way out mid-spiral",
            body: [
              "Once the alarm is fully going, the parts of your brain that plan and reason get less say. That is why telling yourself \"it's fine\" in the middle of a spiral rarely works. You have to bring the body down first.",
              "Cold water on your face, a long out-breath, or a few minutes of hard movement all tell your nervous system that there is no emergency, faster than any argument can.",
            ],
            why: "DBT includes a set of fast body-based skills for moments of intense distress. Cold water on the face triggers the dive reflex, which slows the heart rate within seconds. It is not a cure, just a way of getting enough calm back to think.",
          },
          {
            id: "where-body",
            kind: "choose",
            prompt: "Where do you feel the alarm?",
            options: [
              "Tight chest",
              "Racing heart",
              "Knot in my stomach",
              "Can't sit still",
              "Hands on the phone before I've decided",
              "Can't concentrate on anything else",
              "Jaw clenched",
              "Feeling sick",
            ],
            after: {
              few: "These are your first signals. When you notice them, that is the moment to bring the body down, before you do anything else.",
              many: "Your body is working very hard. That is exhausting, and it is also why the body-first skills will help you most.",
            },
          },
          {
            id: "body-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's first try at the signal was \"when I start panicking\", which is far too late to catch. She went back over Tuesday lunchtime and looked for what came first.",
            steps: [
              { label: "Your earliest signal", text: "a tight band under my ribs, and my hand going to my pocket before I've decided anything" },
              { label: "One body-first thing", text: "go to the staff toilet, splash cold water on my face, and do five slow breaths out" },
            ],
            note: "Both parts fit a working day: two minutes, at work, without anyone noticing. A plan that needs a bath and a free evening will not get used at quarter to one on a Tuesday.",
          },
          {
            id: "body-plan",
            kind: "script",
            prompt: "Your body-first plan, for the next time.",
            template: ["When I notice {signal},", "I will {action} before I pick up my phone."],
            fields: [
              { key: "signal", label: "Your earliest signal", placeholder: "my chest going tight" },
              { key: "action", label: "One body-first thing", placeholder: "splash cold water on my face and breathe out slowly five times" },
            ],
          },
        ],
        takeaway: "Calm the body first. The thinking comes back on its own.",
      },
      {
        day: 5,
        title: "How loud is the alarm",
        minutes: 12,
        technique: "Baseline measure · self-monitoring",
        intro:
          "You cannot see change without a starting point. Today you take an honest reading of where you are, so that in four weeks you can see how far you have come.",
        blocks: [
          {
            id: "alarm-baseline",
            kind: "scale",
            better: "lower",
            prompt: "Over the last week, how loud has the alarm been, on average?",
            low: "silent",
            high: "deafening",
          },
          {
            id: "security-baseline",
            kind: "scale",
            prompt: "How secure do you feel in your relationship, or in relationships generally, right now?",
            low: "not at all",
            high: "completely",
          },
          {
            id: "log-read",
            kind: "read",
            title: "Your alarm log",
            body: [
              "From today, whenever the alarm goes off, jot one line in your notes: when, what set it off, how loud from 0 to 10, and what you did. Nothing more.",
              "You will start to see what reliably sets it off, what time of day it is worst, and which of your moves you reach for first. That map is the most useful thing you will make this month.",
            ],
          },
          {
            id: "week1-notice",
            kind: "reflect",
            prompt: "What did you notice about your alarm this week that you had not noticed before?",
          },
        ],
        takeaway: "You have measured where you are. From here, you can see yourself move.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 2 ═════════════════════════════ */
  {
    week: 2,
    theme: "Understand it",
    goal: "See where the alarm was set, why certain people set it off hardest, and what reassurance can and cannot do.",
    sessions: [
      {
        day: 1,
        title: "Where the alarm was set",
        minutes: 16,
        technique: "Attachment origins · reflection",
        intro:
          "The sensitivity of your alarm was set early, by what closeness was like for you growing up. This session is gentle. Stop whenever you need to.",
        blocks: [
          {
            id: "origins-read",
            kind: "read",
            title: "How the setting gets set",
            body: [
              "Children whose carers were reliably available learn that closeness is safe and that they will be found if they reach out. Their alarm stays calm.",
              "Children whose carers were sometimes warm and sometimes absent, distracted or unpredictable, learn something different: that closeness can vanish without warning, and that you have to watch closely and reach hard to keep it. Their alarm is set sensitive, and it made complete sense at the time.",
              "None of this is about blame. Most carers were doing their best with what they had. It is simply where the setting came from.",
            ],
            why: "Mary Ainsworth's research in the 1970s identified these patterns in infants. Longitudinal studies since have shown they tend to carry into adult relationships, though far from inevitably. Later experience can and does change them.",
          },
          {
            id: "grew-up",
            kind: "choose",
            prompt: "Which of these feel familiar from growing up?",
            options: [
              "Love that came and went without warning",
              "A parent who was often distracted or overwhelmed",
              "Having to be good to get attention",
              "Being the one who kept the peace",
              "Moving around, or people leaving",
              "Feeling I had to read the room constantly",
              "Care that depended on their mood",
              "None of these really fit",
            ],
            after: {
              few: "Even one of these can leave a lasting sensitivity. It makes sense that your alarm learned to watch closely.",
              many: "With that much uncertainty, of course your alarm learned to stay on high alert. It was protecting you, and it still thinks it is.",
            },
          },
          {
            id: "young-me-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's mum was loving and nearly always exhausted. Her dad worked away for weeks at a time and was great fun when he was home, but he did not always ring when he said he would. She wrote one line, then one more.",
            steps: [
              { label: "First go", text: "That it wasn't my fault." },
              {
                label: "Closer to it",
                text: "That when Dad didn't ring on the Wednesday like he'd said, it wasn't because of anything I'd done, and he was still coming home. And that I didn't have to be extra good all weekend to make him want to.",
              },
            ],
            note: "\"It wasn't my fault\" is true, but it could belong to anyone. The second version is hers: it names the closeness she grew up watching, which came and went on its own timetable. Nobody is blamed in it, and two lines were enough for one day.",
          },
          {
            id: "young-me",
            kind: "reflect",
            prompt: "What did younger you need to hear about closeness, that nobody said?",
            hint: "If this is heavy today, it is fine to write one line and come back to it.",
          },
        ],
        takeaway: "Your alarm learned to be sensitive for good reasons. It can learn something new now.",
      },
      {
        day: 2,
        title: "Why hot and cold hooks you",
        minutes: 16,
        technique: "Psychoeducation · intermittent reinforcement",
        intro:
          "If you have noticed that you are most drawn to people who are hard to read, there is a reason. It is not your taste. It is your alarm.",
        blocks: [
          {
            id: "hotcold-read",
            kind: "read",
            title: "Unpredictable warmth feels like chemistry",
            body: [
              "When someone is warm one day and distant the next, your alarm never gets to settle. Every return of warmth brings a flood of relief, and relief feels a lot like love.",
              "Compare someone who is reliably warm. The alarm has nothing to react to. No highs, no lows, no relief. To a sensitive alarm, that can feel flat, even boring, which is exactly the wrong conclusion.",
              "This is why anxiously attached people so often end up with avoidant partners. The avoidant partner's pulling away keeps the alarm busy, and the alarm mistakes that for passion.",
            ],
            why: "In learning research going back to B. F. Skinner, behaviour rewarded on an unpredictable schedule (intermittent reinforcement) is harder to stop than behaviour rewarded every time. Donald Dutton and Susan Painter described a similar pull in relationships where warmth and coldness alternate.",
          },
          {
            id: "calm-belief-before",
            kind: "belief",
            statement: "If I feel calm with someone, the spark isn't there.",
            phase: "before",
          },
          {
            id: "drawn-example",
            kind: "example",
            person: "Priya",
            situation: "Priya listed the three people she has been most drawn to, and how predictable their warmth was.",
            steps: [
              {
                label: "Callum, two years in my twenties",
                text: "Warm for a fortnight, then distant for days with no explanation. I never knew which version I'd get, and I thought about him all the time. Predictable: hardly ever.",
              },
              {
                label: "Jake, a few months last year",
                text: "Lovely on dates, vanished in between, then came back as if nothing had happened. I was hooked. Predictable: no.",
              },
              {
                label: "Tom, now",
                text: "Slow to reply on work days, but he always replies, and he does what he says he'll do. Some days I wonder if I'm as into him as I was into Callum. Predictable: very.",
              },
            ],
            note: "The two she thought about most were the two she could least predict. The one she wonders about is the one who has never left her guessing. That does not prove Tom is right for her. It does mean that feeling calm with him is not evidence against him.",
          },
          {
            id: "drawn-to",
            kind: "reflect",
            prompt: "Think about the people you have been most drawn to. How predictable was their warmth?",
          },
          {
            id: "calm-check",
            kind: "check",
            question: "Someone you are seeing always replies, makes plans, and is consistently kind. You feel a bit flat about them. What is that most likely to mean?",
            options: [
              { text: "There is no chemistry, so it is not right.", because: "Maybe, but for a sensitive alarm, no anxiety often feels like no chemistry. It is worth waiting before deciding." },
              { text: "My alarm has nothing to react to, and I am reading calm as boredom.", correct: true, because: "Often, yes. Calm is unfamiliar, and unfamiliar can feel like nothing. Give it time before you trust that feeling." },
              { text: "I don't deserve someone that nice.", because: "That is a story the alarm tells, not a fact. You are allowed reliable warmth." },
            ],
          },
          {
            id: "calm-belief-after",
            kind: "belief",
            statement: "If I feel calm with someone, the spark isn't there.",
            phase: "after",
            pair: "calm-belief-before",
          },
        ],
        takeaway: "Relief is not the same as love. Calm is not the same as boredom.",
      },
      {
        day: 3,
        title: "The stories anxiety tells",
        minutes: 16,
        technique: "CBT · cognitive distortions",
        intro:
          "The alarm has a small number of favourite stories, and it tells them again and again. Once you can recognise them, they lose a lot of their power.",
        blocks: [
          {
            id: "distortions-read",
            kind: "read",
            title: "The alarm's favourite stories",
            body: [
              "Mind reading: assuming you know what they are thinking. \"They're annoyed with me.\" Fortune telling: predicting the worst. \"This is going to end.\" Catastrophising: making the worst outcome unbearable. \"If they leave, I won't survive it.\" Personalising: assuming it is about you. \"They're quiet because of something I did.\"",
              "Each of these is a normal thing for a mind to do under threat. The trick is not to stop having them, but to recognise them as stories rather than facts.",
            ],
            why: "These thinking patterns were catalogued by Aaron Beck and later popularised by David Burns. Being able to label a thought as, say, mind reading, creates just enough distance to question it.",
          },
          {
            id: "story-belief-before",
            kind: "belief",
            statement: "When I'm sure what they're thinking, I'm usually right.",
            phase: "before",
          },
          {
            id: "label-sort",
            kind: "sort",
            prompt: "Which story is each thought telling?",
            buckets: ["Mind reading", "Fortune telling", "Personalising"],
            items: [
              { text: "They're bored of me.", answer: "Mind reading" },
              { text: "This will end like the last one.", answer: "Fortune telling" },
              { text: "They're quiet because I said the wrong thing.", answer: "Personalising" },
              { text: "They think I'm too much.", answer: "Mind reading" },
              { text: "They'll meet someone better.", answer: "Fortune telling" },
              { text: "Their bad mood is my fault.", answer: "Personalising" },
            ],
            after: "Notice which story you tell most. That is the one to watch for this week.",
          },
          {
            id: "story-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's first go at the evidence was \"it's been right loads of times\". Then she went back through her alarm log and her messages with Tom since Christmas, and counted.",
            steps: [
              {
                label: "The story my alarm tells most",
                text: "Mind reading: \"he's annoyed with me\" or \"he's going off me\", usually when his messages are short.",
              },
              {
                label: "When it was right",
                text: "Once. In March he was annoyed that I'd cancelled on his friends at the last minute, and he was short with me. He told me so the next day, and we sorted it out in ten minutes.",
              },
              {
                label: "When it was wrong",
                text: "Nine times. He was tired, on site, out of signal, at five-a-side, or at his nephew's birthday.",
              },
            ],
            note: "Her guess about the alarm's track record was itself a story. Counting turned it into evidence. And look at the one time it was right: he said so, they talked, and it was fine. Even when the alarm is right, it is rarely the emergency it feels like.",
          },
          {
            id: "my-story",
            kind: "reflect",
            prompt: "Which story does your alarm tell most often? What is the evidence it has actually been right, and how often has it been wrong?",
          },
          {
            id: "story-belief-after",
            kind: "belief",
            statement: "When I'm sure what they're thinking, I'm usually right.",
            phase: "after",
            pair: "story-belief-before",
          },
        ],
        takeaway: "When you can name the story, you can stop mistaking it for the news.",
      },
      {
        day: 4,
        title: "When anxious meets avoidant",
        minutes: 15,
        technique: "EFT · pursue and withdraw",
        intro:
          "Many relationships get stuck in the same dance: one person reaches, the other retreats. Seeing the dance from above is the first step to stepping out of it.",
        blocks: [
          {
            id: "dance-read",
            kind: "read",
            title: "The pursue and withdraw cycle",
            body: [
              "When you feel distance, you move closer: more messages, more questions, more need to talk. If your partner handles closeness by needing space, your moving closer feels like pressure, so they step back. Their stepping back sets your alarm off harder, so you reach more. And round it goes.",
              "Neither of you is the villain. You are both trying to feel safe, in opposite ways. The cycle is the problem, not either person.",
            ],
            why: "Sue Johnson's emotionally focused therapy, one of the best-evidenced forms of couples therapy, centres on this cycle. Naming it together, as a shared enemy, often calms things more than any amount of arguing about who started it.",
          },
          {
            id: "dance-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's first draft was \"I try to talk and he shuts down\", which made her the reasonable one and Tom the problem. She rewrote it move by move.",
            steps: [
              {
                label: "What I do when I feel distance",
                text: "If he's quiet on a Sunday, I ask what's wrong. When he says \"nothing\", I ask again a different way, then suggest we \"just talk about it properly\".",
              },
              {
                label: "What my partner does in response",
                text: "Tom gets very interested in the football, says \"honestly, nothing, I'm just knackered\", and goes to bed early. I take that as proof something is wrong, and start again on Monday morning.",
              },
            ],
            note: "Written like this, it is a loop with two people in it. Tom is not especially distant: the more she presses, the more he wants air, and the more he wants air, the more she presses. Either of them can start to step out of it.",
          },
          {
            id: "dance-map",
            kind: "reflect",
            prompt: "Describe your dance. What do you do when you feel distance, and what does your partner do in response?",
            placeholder: "When they go quiet I ask what's wrong, then when they say nothing I ask again…",
          },
          {
            id: "dance-role",
            kind: "choose",
            prompt: "In your relationships, which of these do you tend to do?",
            options: [
              "I reach harder when they go quiet",
              "I need to talk it through right now",
              "I feel relief only when we've reconnected",
              "They say I'm too intense",
              "They go quiet or busy when things get emotional",
              "We end up in the same argument again",
            ],
          },
        ],
        takeaway: "The cycle is the enemy, not your partner, and not you.",
      },
      {
        day: 5,
        title: "What reassurance can and can't do",
        minutes: 16,
        technique: "Maintenance cycle · reassurance seeking",
        intro:
          "Asking for reassurance is completely human. The trouble is the kind of relief it gives, and how quickly it wears off.",
        blocks: [
          {
            id: "reassurance-read",
            kind: "read",
            title: "Why it never lasts",
            body: [
              "When the alarm goes off and you ask \"are we okay?\", a yes brings instant relief. But the relief teaches the alarm that asking is how to feel safe, so the next time it goes off, it wants to ask again, a little sooner.",
              "Over time you need more reassurance, more often, and it works for less time. Meanwhile, the person being asked can start to feel that nothing they do is enough, which can make them pull back, which sets off the alarm.",
              "The answer is not to never ask. It is to be able to soothe yourself first, so reassurance becomes something nice rather than something you cannot function without.",
            ],
            why: "Thomas Joiner and colleagues found that excessive reassurance seeking tends to push people away over time, and is linked to lower mood. It is a well-documented example of a strategy that helps in the moment and hurts in the long run.",
          },
          {
            id: "reassure-belief-before",
            kind: "belief",
            statement: "If I got enough reassurance, I'd finally feel secure.",
            phase: "before",
          },
          {
            id: "reassure-example",
            kind: "example",
            person: "Priya",
            situation: "Priya answered this twice: once from memory, and once after scrolling back through a week of messages with Tom.",
            steps: [
              { label: "How often, from memory", text: "Not that often. Maybe when something's actually up." },
              {
                label: "How often, after checking",
                text: "Nine times in seven days, some version of \"are we okay?\", \"you're not annoyed?\" or \"do you still fancy me?\". Plus twice on the phone.",
              },
              { label: "How long the relief lasts", text: "Anywhere from ten minutes to an evening. By the next morning I wanted to hear it again." },
            ],
            note: "She was not counting to tell herself off. She was checking how well reassurance works for her, and the answer was: very well, very briefly. That is the loop in the reading above, and it is what next week's skills are for.",
          },
          {
            id: "ask-how-often",
            kind: "reflect",
            prompt: "Roughly how often do you seek reassurance, and how long does the relief last?",
          },
          {
            id: "reassure-belief-after",
            kind: "belief",
            statement: "If I got enough reassurance, I'd finally feel secure.",
            phase: "after",
            pair: "reassure-belief-before",
          },
          {
            id: "alarm-w2",
            kind: "scale",
            better: "lower",
            prompt: "Over this past week, how loud has the alarm been, on average?",
            low: "silent",
            high: "deafening",
            compareTo: { week: 1, day: 5, id: "alarm-baseline", label: "At the end of week 1" },
          },
        ],
        takeaway: "Reassurance is lovely. It just cannot be the only thing holding you up.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 3 ═════════════════════════════ */
  {
    week: 3,
    theme: "Change it",
    goal: "Practise the skills that give you a choice when the alarm goes off: delaying, asking directly, soothing yourself first.",
    sessions: [
      {
        day: 1,
        title: "Delay, don't deny",
        minutes: 14,
        technique: "Urge surfing",
        intro:
          "You do not have to fight the urge to send another message. You just have to let it pass before you decide. Urges rise, peak and fall, if you let them.",
        blocks: [
          {
            id: "surf-read",
            kind: "read",
            title: "Urges are waves",
            body: [
              "An urge feels as though it will keep building until you act on it. It does not. Left alone, most urges peak within a few minutes and then fade, like a wave.",
              "Urge surfing means noticing the urge, naming it, and riding it without acting, for a set time. Afterwards, you can still send the message if you want to. But you will be choosing, not reacting.",
            ],
            why: "Urge surfing comes from mindfulness-based relapse prevention, developed by Alan Marlatt for cravings of all kinds. The same principle works for the urge to check or send a message.",
          },
          {
            id: "surf-timer",
            kind: "timer",
            title: "Ride one wave",
            seconds: 180,
            cues: [
              "Notice the urge. Where is it in your body?",
              "Name it: \"this is the urge to check.\"",
              "Don't push it away. Just watch it, like a wave.",
              "Notice if it is getting stronger, or has peaked.",
              "Breathe out slowly. You are still here.",
              "Notice it beginning to settle.",
              "Now decide, calmly, what you actually want to do.",
            ],
          },
          {
            id: "surf-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's first rule was \"never double text again\". It lasted a day and a half. She rewrote it as a delay instead of a ban.",
            steps: [
              { label: "The urge", text: "send a second message, or open Tom's chat to see if he's been online" },
              { label: "How long", text: "twenty" },
              { label: "What you do meanwhile", text: "a lap round the block, with my phone left behind" },
            ],
            note: "A ban starts a fight she will lose sooner or later. A delay only asks for twenty minutes, and afterwards she is still free to send it. That week she sent it anyway twice, calmly. The other times, by the end of the twenty minutes, she no longer wanted to.",
          },
          {
            id: "surf-rule",
            kind: "script",
            prompt: "Your delay rule.",
            template: ["When I want to {urge},", "I will wait {minutes} minutes and do {instead} first."],
            fields: [
              { key: "urge", label: "The urge", placeholder: "send a second message" },
              { key: "minutes", label: "How long", placeholder: "twenty" },
              { key: "instead", label: "What you do meanwhile", placeholder: "go for a short walk" },
            ],
          },
        ],
        takeaway: "You never have to act on the first wave. Let it pass, then choose.",
      },
      {
        day: 2,
        title: "Asking instead of testing",
        minutes: 16,
        technique: "DBT · DEAR MAN",
        intro:
          "Protest moves are indirect ways of asking for something. Today you practise asking directly, which is more frightening and far more likely to work.",
        blocks: [
          {
            id: "ask-read",
            kind: "read",
            title: "Saying what you need, plainly",
            body: [
              "Going quiet to see if they notice is a test. \"When you're away, it would really help me if you sent one message in the evening\" is a request. The first leaves them guessing and you disappointed. The second gives them something they can actually do.",
              "DBT offers a structure for asking clearly: Describe the situation, Express how you feel, Assert what you want, Reinforce why it matters to both of you. Then stay calm, stay confident, and be willing to negotiate.",
            ],
            why: "DEAR MAN comes from Marsha Linehan's dialectical behaviour therapy. Direct requests feel riskier to an anxious alarm, but partners respond to them far better than to tests, and securely attached people ask for things this way.",
          },
          {
            id: "ask-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya turned her going-quiet move into a request. Her first draft of the ask was \"it would really help me if you weren't so distant\", which Tom could not act on, so she made it smaller.",
            steps: [
              { label: "Describe", text: "you're on site all day and I don't hear from you until the evening" },
              { label: "Express", text: "on edge, and I start making up stories about why" },
              { label: "Assert", text: "you sent one message at lunchtime, even just a thumbs up" },
              { label: "Reinforce", text: "I'd stop going quiet on you in the evenings, and you'd get the relaxed version of me" },
            ],
            note: "\"Less distant\" asked Tom to change how he is. \"One message at lunchtime\" asks for one thing, at one time, that he can say yes or no to. He said yes and forgot twice in the first week, which they could talk about calmly, because it was clear what they had agreed.",
          },
          {
            id: "my-ask",
            kind: "script",
            prompt: "Turn one of your protest moves into a direct request.",
            template: ["When {situation},", "I feel {feeling}.", "It would really help me if {request}.", "It would mean {why}."],
            fields: [
              { key: "situation", label: "Describe", placeholder: "we go a whole day without talking" },
              { key: "feeling", label: "Express", placeholder: "anxious, and I start overthinking" },
              { key: "request", label: "Assert", placeholder: "you sent one message in the evening, even a short one" },
              { key: "why", label: "Reinforce", placeholder: "I'd stop checking my phone and be much more relaxed with you" },
            ],
          },
          {
            id: "ask-fear",
            kind: "reflect",
            prompt: "What scares you about asking this directly? What is the worst that could realistically happen?",
          },
        ],
        takeaway: "A direct request can be answered. A test can only be failed.",
      },
      {
        day: 3,
        title: "Soothe first, then reach out",
        minutes: 14,
        technique: "DBT · self-soothing",
        intro:
          "Reaching out from a calm place and reaching out from a spiral are completely different experiences, for you and for them. Today you build a way to get calm first.",
        blocks: [
          {
            id: "soothe-read",
            kind: "read",
            title: "Your own first responder",
            body: [
              "Securely attached people still feel anxious sometimes. The difference is that they can partly soothe themselves before they reach out, so when they do reach out, it is a connection, not a rescue.",
              "Self-soothing in DBT uses the five senses: something to look at, listen to, smell, taste and touch that brings you down. It sounds almost too simple. It works because it gives the alarm a physical signal that you are safe.",
            ],
          },
          {
            id: "soothe-kit",
            kind: "choose",
            prompt: "Build your soothing kit. What works, or might work, for you?",
            options: [
              "A particular song or playlist",
              "A hot shower or bath",
              "A walk outside",
              "A familiar smell (candle, perfume, tea)",
              "Something warm to drink",
              "A soft blanket or jumper",
              "Calling a friend about something else",
              "A comfort film or show",
              "Writing it down",
            ],
            after: {
              few: "Keep these somewhere you can see them. In a spiral you will not remember them unless they are written down.",
              many: "That is a good kit. Screenshot it, so it is there when you need it.",
            },
          },
          {
            id: "soothe-example",
            kind: "example",
            person: "Priya",
            situation: "A Thursday night. Tom had said he would ring after five-a-side, and by nine he had not.",
            steps: [
              { label: "What I sent from the spiral", text: "\"Fine. Clearly you've got better things to do.\"" },
              {
                label: "What I might have said after soothing first",
                text: "After a shower and a tea: \"Missed you tonight. Ring me tomorrow? x\" Or nothing until the morning, when I'd have found out his phone had died at football.",
              },
            ],
            note: "The need is the same in both: I want to hear from you. The first version hides it inside a punishment and invites a defence. The second says it plainly and leaves the door open.",
          },
          {
            id: "soothe-then",
            kind: "reflect",
            prompt: "Think of the last time you reached out from a spiral. If you had soothed yourself first, what might you have said differently?",
          },
        ],
        takeaway: "Reach out from calm, and the reaching becomes connection instead of rescue.",
      },
      {
        day: 4,
        title: "The reply experiment",
        minutes: 15,
        technique: "CBT · behavioural experiment",
        intro:
          "This is the week's big test. You put one of the alarm's predictions to the test, safely, and see what actually happens.",
        blocks: [
          {
            id: "exp-read",
            kind: "read",
            title: "Testing what the alarm predicts",
            body: [
              "The alarm makes confident predictions: if I don't send another message, they'll forget about me. If I don't check, something bad will happen. Because you always act on these, you never find out whether they are true.",
              "An experiment breaks that. You predict, you hold back, you watch. You are not trying to prove the alarm wrong. You are trying to find out what is true.",
              "Rate the belief below now, before you start. Once you have done the experiment, come back here, write down what happened, and rate it again.",
            ],
          },
          {
            id: "exp-belief-before",
            kind: "belief",
            statement: "If I don't send another message, they'll forget about me.",
            phase: "before",
          },
          {
            id: "exp-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya ran the experiment on a Thursday. She sent Tom a photo of a new café at lunchtime and did not follow it up. She rated the belief at 85% before and 50% after.",
            steps: [
              {
                label: "Before: what I predicted",
                text: "He won't reply until tomorrow, it'll be one word when he does, and I'll know he's going off me. Anxiety: 8 out of 10.",
              },
              {
                label: "After: what actually happened",
                text: "The first hour was a 7. I put my phone in my locker for the afternoon. He replied at 6.20: \"ooh, take me there Saturday?\". By then I was about a 3.",
              },
              {
                label: "So: what it tells me",
                text: "The alarm was wrong about the timing, wrong about the tone and wrong about what it meant. It was right that the first hour would be hard, and that hour passed.",
              },
            ],
            note: "50% is not 0%, and it does not need to be. One test moved the belief a long way. Each one after it gives the alarm more real evidence to learn from.",
          },
          {
            id: "reply-exp",
            kind: "experiment",
            task: "Once this week, when you want to send a follow-up message, don't. Wait for them to reply in their own time.",
            predictPrompt: "What do you predict will happen, and how anxious will you feel, from 0 to 10?",
            resultPrompt: "What actually happened, and how anxious did you actually feel?",
            learnPrompt: "What does this tell you about the alarm's predictions?",
          },
          {
            id: "exp-belief-after",
            kind: "belief",
            statement: "If I don't send another message, they'll forget about me.",
            phase: "after",
            pair: "exp-belief-before",
          },
          {
            id: "exp-confidence",
            kind: "scale",
            prompt: "How confident do you feel that you can sit with the alarm without acting on it?",
            low: "not at all",
            high: "completely",
          },
        ],
        takeaway: "Every prediction you test is a lesson the alarm can actually learn from.",
      },
      {
        day: 5,
        title: "When calm feels boring",
        minutes: 14,
        technique: "Exposure to security",
        intro:
          "One of the strangest parts of recovering from attachment anxiety is that security can feel dull at first. Today is about learning to stay with it.",
        blocks: [
          {
            id: "boring-read",
            kind: "read",
            title: "Letting calm in",
            body: [
              "If your system is used to the highs and lows of uncertain love, steady love can feel like something is missing. The pull is to find the missing intensity: to create drama, to pick at the relationship, to be drawn back to someone unavailable.",
              "The skill is to notice that pull, name it as the old setting, and stay. Calm becomes comfortable with practice, the same way anything unfamiliar does. The flatness passes. What is underneath it is safety.",
            ],
          },
          {
            id: "calm-moment-example",
            kind: "example",
            person: "Priya",
            situation: "Priya nearly wrote \"lovely\" and left it there. Then she wrote what it was actually like.",
            steps: [
              {
                label: "The moment",
                text: "Saturday morning at Tom's. He was making toast, I was reading on the sofa, and nobody needed to say anything.",
              },
              {
                label: "What it was like, honestly",
                text: "Nice for about ten minutes. Then restless, as if I should be checking something. I picked up my phone and looked at Callum's Instagram for the first time in months. Then I put it down and went and sat with Tom.",
              },
            ],
            note: "The honest version has a pull toward the old, hot-and-cold kind of feeling in it, right in the middle of a safe morning. That is the old setting reaching for something familiar. She noticed it, named it, and stayed, which is the whole skill.",
          },
          {
            id: "calm-moments",
            kind: "reflect",
            prompt: "Describe a moment this week, with anyone, when you felt calm and safe with another person. What was it like, honestly?",
          },
          {
            id: "calm-urge",
            kind: "choose",
            prompt: "When things are calm, do you ever notice yourself:",
            options: [
              "Looking for something to worry about",
              "Picking a small fight",
              "Thinking about an ex",
              "Feeling restless or bored",
              "Testing whether they really care",
              "Waiting for it to go wrong",
            ],
            after: {
              few: "That is the old setting reaching for something familiar. Noticing it is enough to start changing it.",
              many: "Calm is very unfamiliar to your system. That is exactly why practising it matters so much.",
            },
          },
        ],
        takeaway: "Calm is not the absence of love. It is what love feels like when it is safe.",
      },
    ],
  },

  /* ═════════════════════════════ WEEK 4 ═════════════════════════════ */
  {
    week: 4,
    theme: "Live it",
    goal: "Build security from the inside: your values, a kinder inner voice, a plan for bad days, and your own story told clearly.",
    sessions: [
      {
        day: 1,
        title: "What you value in love",
        minutes: 15,
        technique: "ACT · values",
        intro:
          "Anxiety tends to make every relationship decision about one question: will they stay? This session asks a different one: what kind of partner do you want to be, and to have?",
        blocks: [
          {
            id: "love-values-read",
            kind: "read",
            title: "Choosing by values, not by fear",
            body: [
              "When the alarm is running the show, you choose partners and behaviours by what reduces anxiety fastest. Values give you a steadier compass: not \"what will stop this feeling\", but \"what matters to me in a relationship\".",
              "Values are directions, not destinations. Honesty, kindness, fun, loyalty, growth. You never finish them. You just keep choosing them.",
            ],
          },
          {
            id: "love-values",
            kind: "sort",
            prompt: "Sort these by how much they matter to you in a relationship.",
            buckets: ["Essential", "Important", "Less so"],
            items: [
              { text: "Consistency" },
              { text: "Passion" },
              { text: "Honesty" },
              { text: "Fun" },
              { text: "Independence" },
              { text: "Kindness" },
              { text: "Growth" },
              { text: "Loyalty" },
              { text: "Shared humour" },
            ],
            after: "Compare your Essential column with the people you have been drawn to. Where do they match, and where do they not?",
          },
          {
            id: "values-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's Essential column was honesty, kindness, fun and independence. Her first answer to the question below used none of them.",
            steps: [
              { label: "First go", text: "Someone who isn't so needy, and doesn't check her phone every five minutes." },
              {
                label: "From my values",
                text: "Honest when something bothers me, instead of going quiet. Kind, including when I'm tired. Fun to be around. Curious about Tom's day rather than combing it for clues. And someone with my own life, who goes to pottery on Tuesdays whatever he's doing.",
              },
            ],
            note: "Her first go described the fear: what she did not want to be. The second describes her, in the words from her Essential column. Each one is a direction she can choose on any given day, whatever Tom does.",
          },
          {
            id: "values-partner",
            kind: "reflect",
            prompt: "What kind of partner do you want to be, when you are not frightened?",
          },
        ],
        takeaway: "You get to choose love by what you value, not just by what calms the alarm.",
      },
      {
        day: 2,
        title: "Becoming your own safe base",
        minutes: 16,
        technique: "Compassion-focused · the compassionate self",
        intro:
          "The deepest shift in earned security is this: some of the safety you have been looking for in other people can come from inside you.",
        blocks: [
          {
            id: "safe-base-read",
            kind: "read",
            title: "An inner secure base",
            body: [
              "Bowlby called a reliable carer a secure base: someone you can go out into the world from and come back to. Securely attached adults carry a version of that inside them, a way of talking to themselves that is steady and kind.",
              "You can build one. Compassion-focused therapy does it by practising a compassionate self: imagining the wisest, kindest, strongest version of yourself, and letting that version speak to the frightened part.",
            ],
            why: "Compassion-focused therapy was developed by Paul Gilbert. It is particularly helpful for people whose inner voice is critical or frightened, because it trains a different, soothing response to distress.",
          },
          {
            id: "base-belief-before",
            kind: "belief",
            statement: "Only hearing from them can calm me down.",
            phase: "before",
          },
          {
            id: "compassionate-self",
            kind: "timer",
            title: "Meeting your compassionate self",
            seconds: 120,
            cues: [
              "Sit comfortably. Let your breathing slow.",
              "Imagine the wisest, kindest version of yourself.",
              "Notice their posture: calm, steady, unhurried.",
              "They know everything you have been through.",
              "Imagine them looking at the anxious part of you, with warmth.",
              "What would they say to that part?",
              "Let those words land. Stay with them.",
            ],
          },
          {
            id: "base-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya did this on an evening when Tom had gone quiet. The first words that came were not compassionate at all, so she went back to the posture in the timer and listened again.",
            steps: [
              { label: "What came out first", text: "Get a grip. You're nearly thirty and you're upset about a text." },
              {
                label: "What my compassionate self said",
                text: "Of course you're frightened. For years love came and went without warning, and you learned to watch for it. You're not in that house now. Tom said he'd ring, and even if he doesn't tonight, you'll be okay until the morning. Put the kettle on.",
              },
            ],
            note: "The first voice was the old critic, borrowing the compassionate self's lines. That happens, especially at first. The giveaway is the tone: a compassionate self is never contemptuous. The second voice is warm, knows her history, and does not need Tom to make the evening safe.",
          },
          {
            id: "inner-words",
            kind: "reflect",
            prompt: "What did your compassionate self want to say to the anxious part of you?",
          },
          {
            id: "base-belief-after",
            kind: "belief",
            statement: "Only hearing from them can calm me down.",
            phase: "after",
            pair: "base-belief-before",
          },
        ],
        takeaway: "Some of the safety you have been searching for can come from inside.",
      },
      {
        day: 3,
        title: "Your early warning signs",
        minutes: 14,
        technique: "Relapse prevention",
        intro:
          "The alarm will go off again. That is not failure. What matters is noticing early and reaching for what works.",
        blocks: [
          {
            id: "warning-signs",
            kind: "choose",
            prompt: "Which of these are signs the old setting is taking over again?",
            options: [
              "Checking my phone more often",
              "Rereading messages",
              "Asking \"are we okay?\" more",
              "Dropping my own plans to be available",
              "Feeling flat when things are calm",
              "Being drawn to someone hard to read",
              "Stopping my alarm log",
              "Sleeping badly because of the relationship",
            ],
          },
          {
            id: "relapse-example",
            kind: "example",
            person: "Priya",
            situation:
              "Priya's first answer for her earliest sign was \"asking Tom if we're okay\". Then she realised several things happen before that, and picked the first one.",
            steps: [
              { label: "Your earliest sign", text: "myself opening Tom's chat to see if he's been online, when I have nothing to say" },
              { label: "How you'll soothe first", text: "put my phone in another room for twenty minutes, splash cold water on my face and do five long breaths out" },
              { label: "What you'll do next", text: "ask once, plainly, for what I need: \"Can you ring me when you're done?\"" },
            ],
            note: "Nothing in her plan is new. The cold water is from week 1, and the twenty minutes and the plain ask are from week 3. Skills she has already practised are the ones most likely to be within reach on a bad night.",
          },
          {
            id: "relapse-plan",
            kind: "script",
            prompt: "Your plan.",
            template: ["When I notice {sign},", "I will {soothe},", "and then I will {ask}."],
            fields: [
              { key: "sign", label: "Your earliest sign", placeholder: "that I'm checking my phone every few minutes" },
              { key: "soothe", label: "How you'll soothe first", placeholder: "breathe out slowly and go for a walk" },
              { key: "ask", label: "What you'll do next", placeholder: "ask directly for what I need, once" },
            ],
          },
        ],
        takeaway: "A slip is not a return to the start. Catching it is proof of how far you have come.",
      },
      {
        day: 4,
        title: "Earning security",
        minutes: 17,
        technique: "Narrative coherence",
        intro:
          "Research on earned security has found something striking: what matters most is not what happened to you, but whether you can tell the story of it clearly. Today you practise that.",
        blocks: [
          {
            id: "coherence-read",
            kind: "read",
            title: "A coherent story",
            body: [
              "Mary Main's work with the Adult Attachment Interview found that securely attached adults, including many who had difficult childhoods, can talk about their past in a way that is clear, balanced and makes sense. They can name what was hard without being overwhelmed by it or dismissing it.",
              "That kind of story is not something you are born with. It is something you build, by reflecting on what happened and what it did to you. You have been doing exactly that for three weeks.",
            ],
            why: "Researchers using Mary Main's Adult Attachment Interview describe people who became secure through later reflection and relationships as earned secure (for example Roisman and colleagues, 2002). In those studies their own relationships looked much like those of people who were secure from the start.",
          },
          {
            id: "always-belief-before",
            kind: "belief",
            statement: "Because of how I grew up, I'll always be anxious in love.",
            phase: "before",
          },
          {
            id: "coherence-example",
            kind: "example",
            person: "Priya",
            situation:
              "It took Priya three drafts. The first was one line: \"my childhood was fine\". The second was four angry paragraphs about her dad. This is the third.",
            steps: [
              {
                label: "What closeness was like growing up",
                text: "Mum was loving and nearly always exhausted. Dad worked away for weeks at a time. He was great fun at home, but he didn't always ring when he said he would, and I never knew which weeks he'd forget.",
              },
              {
                label: "How it shaped my alarm",
                text: "I learned to watch people for signs they were drifting, and to be extra good, extra fun and extra easy to keep them. With Callum that became checking his moods all day. With Tom it shows up as panicking over slow replies.",
              },
              {
                label: "What I understand about it now",
                text: "It made sense then: it was a little girl's way of keeping her dad close. I don't need it to be that loud any more, and most of the time I can see it starting now. Mum and Dad did their best with what they had, and so did I.",
              },
            ],
            note: "Neither earlier draft was wrong. Each was honest, and each left half the picture out. The third names what was hard without drowning in it or brushing it off, which is what Mary Main meant by a coherent story.",
          },
          {
            id: "my-story-coherent",
            kind: "reflect",
            prompt: "Tell the story of your attachment, in a few sentences: what closeness was like growing up, how it shaped your alarm, and what you understand about it now.",
            rows: 8,
          },
          {
            id: "always-belief-after",
            kind: "belief",
            statement: "Because of how I grew up, I'll always be anxious in love.",
            phase: "after",
            pair: "always-belief-before",
          },
          {
            id: "security-w4",
            kind: "scale",
            prompt: "How secure do you feel in your relationship, or in relationships generally, right now?",
            low: "not at all",
            high: "completely",
            compareTo: { week: 1, day: 5, id: "security-baseline", label: "At the end of week 1" },
          },
        ],
        takeaway: "Security is not only something you are born with. It can be earned, and you are earning it.",
      },
      {
        day: 5,
        title: "A letter to the anxious part",
        minutes: 20,
        technique: "Integration · skills card",
        intro:
          "Your alarm has been trying to protect you your whole life. In this last session, the longest at about twenty minutes, you write to it, take a last reading, and then put everything you have learned on one card you can keep. If you are short of time, do the card in a second sitting.",
        blocks: [
          {
            id: "anxious-letter",
            kind: "letter",
            to: "the anxious part of you",
            prompt: "Thank it for what it was trying to do. Tell it what you have learned. Tell it what you will do from now on when it gets frightened.",
            opening: "Dear anxious part of me,",
          },
          {
            id: "alarm-final",
            kind: "scale",
            better: "lower",
            prompt: "Over this last week, how loud has the alarm been, on average?",
            low: "silent",
            high: "deafening",
            compareTo: { week: 1, day: 5, id: "alarm-baseline", label: "At the end of week 1" },
          },
          {
            id: "keep-doing",
            kind: "reflect",
            prompt: "Of everything in these four weeks, what is the one thing you will keep doing?",
          },
          {
            id: "skills-card",
            kind: "skills",
            title: "Steady when the alarm goes off",
            skills: [
              {
                name: "Body first",
                when: "Your chest tightens, or your hand goes to your phone before you have decided anything.",
                how: "Cold water on your face, or five long breaths out, in for four and out for six, before you pick up your phone.",
              },
              {
                name: "The thought record",
                when: "A thought like \"they're losing interest\" arrives feeling like knowing.",
                how: "Name the story (mind reading, fortune telling, personalising), then write what happened, the thought, the evidence for and against, and a version that fits all of it.",
              },
              {
                name: "Delay, don't deny",
                when: "You want to send another message, or check when they were last online.",
                how: "Name the urge, ride the wave for your delay time with your phone out of reach, then decide calmly whether to send it.",
              },
              {
                name: "Soothe first, then reach out",
                when: "You need to reach out, but you are still in the spiral.",
                how: "Use your soothing kit, something to see, hear, smell, taste or touch, until you are calmer, so the reaching is connection, not rescue.",
              },
              {
                name: "Asking instead of testing",
                when: "You catch yourself going quiet, picking a fight or setting a test to see if they care.",
                how: "DEAR MAN: describe the situation, say how you feel, ask for one thing they can actually do, say why it helps you both, and say it once.",
              },
              {
                name: "Letting calm in",
                when: "Things are steady and you feel flat, restless, or drawn to someone hard to read.",
                how: "Name the pull as the old setting, not missing love, and stay with the calm a little longer each time.",
              },
              {
                name: "Your compassionate self",
                when: "The anxious part is frightened and the critic joins in.",
                how: "Picture the wisest, kindest version of you, and let them speak to the frightened part: \"Of course you're scared. You can be okay while you wait.\"",
              },
            ],
            prompts: [
              {
                key: "signs",
                label: "My early warning signs that the old setting is taking over",
                placeholder: "Start from your list on day 3 of this week. For example: checking when they were last online, or dropping my own plans in case they're free.",
              },
              {
                key: "instead",
                label: "What I'll do instead",
                placeholder: "Cold water on my face, phone in another room for twenty minutes, then ask once, plainly, if I still need something.",
              },
              {
                key: "tell",
                label: "Who I'll tell, and what I'll ask them to do",
                placeholder: "My sister. If I start sending her screenshots to decode, she can ask me: is this a fire, or is it toast?",
              },
            ],
          },
        ],
        takeaway: "The alarm was never your enemy. It just needed someone to tell it you are safe now.",
      },
    ],
  },
];
