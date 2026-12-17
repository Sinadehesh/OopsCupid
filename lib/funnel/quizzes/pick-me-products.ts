import type { ExtraSection, Playbook, ScriptPack } from "../types";

// Products for "Is My Friend a Pick Me? The Pick-Me Girl Test".
// "The Frenemy Decoder" (one playbook per result) and "Classy Clapback Pack". Bought before Dec 17, 2026;
// a comedy quiz now sells Compare & Roast instead (lib/pricing.ts), and past buyers still get these.
// The reader is dealing with a FRIEND. Everything here reads the pattern in what SHE has seen; nothing
// claims to know the friend's intent. No callouts, no group-chat wars, no tests or traps, no jealousy games.

/** In every playbook (the unlock bullets promise it). */
const CIRCLE_CHECKLIST: ExtraSection = {
  title: "Inner Circle, Fun-at-Parties, or Slow Fade?",
  intro:
    "Friendships don't have to be all or nothing. Match her to the tier that fits what you've actually seen, not what you hope, then act on it quietly. No announcement needed.",
  items: [
    {
      label: "💛 Inner circle",
      text: "Keep her here if: she's the same person one-on-one and in a group · when you named a moment, she apologized and it eased off · she's backed you up in front of a guy at least once · you leave hangouts feeling bigger, not smaller. Share: everything you'd share with your closest people.",
    },
    {
      label: "🎉 Fun-at-parties",
      text: "Move her here if: she's a blast in a group but you don't trust her with private stuff · she's not cruel, just unreliable when there's an audience · your one honest message got a shrug, not a fight. Share: plans, memes, nights out. Keep back: crush details, screenshots, anything you'd hate to hear repeated.",
    },
    {
      label: "🍂 Slow fade",
      text: "Start here if: she denied it, laughed it off or called you jealous · it got worse after you spoke up · your private stuff keeps becoming her material · you feel smaller almost every time. How: say yes to group plans and no to one-on-ones, share less, and never trash her to mutual friends. If she asks, be honest and kind: “I've needed a bit of space lately.”",
    },
    {
      label: "↕️ Moving tiers",
      text: "None of this is permanent. If she changes, move her back up. If you're unsure, fun-at-parties is the safe middle: you lose nothing, and you stop handing over what she hasn't earned.",
    },
  ],
};

/** In every playbook (the unlock bullets promise exactly 8 lines). */
const LINE_DECODER: ExtraSection = {
  title: "The Line Decoder: 8 Classic Lines",
  intro:
    "You can't know what she means by a line. You can notice what it does in the room, and have your answer ready. One line, said lightly, then change the subject.",
  items: [
    {
      label: "“I'm not like other girls.”",
      text: "Notice: who the “other girls” are in that moment. If it's the women at the table, you included, that's the flag. Say: “Other girls are great, though. I'm one of them.”",
    },
    {
      label: "“I just get along better with guys. Girls are so much drama.”",
      text: "Notice: preferring guy friends is fine. The flag is the second sentence, said to a table that has women at it. Say: “Love that for you. My girls are pretty great, though.”",
    },
    {
      label: "“I could never spend that long getting ready.”",
      text: "Notice: whether it only comes out when guys are around, and whether it lands on you. Say: “You don't have to, babe. I enjoy it.”",
    },
    {
      label: "“Honestly he's right, most girls are crazy.”",
      text: "Notice: she's agreeing with a guy about a group she's in. Say, deadpan: “Most people are crazy. Not a girl thing.”",
    },
    {
      label: "“Girls can't take a joke.”",
      text: "Notice: it usually arrives right after a joke at a woman's expense, and it shuts down anyone who didn't laugh. Say: “We can. That one just wasn't funny.”",
    },
    {
      label: "“It was just a joke!”",
      text: "Notice: a joke that keeps landing on the same person isn't random. Say, lightly: “Then it'll be just as funny without me in it.”",
    },
    {
      label: "“You're just jealous.”",
      text: "Notice: it moves the conversation from what she did to what you feel. Say: “Maybe a little. That's a separate thing from what you did, though.”",
    },
    {
      label: "“Maybe you were being too clingy.”",
      text: "Notice: she's defending a guy she's never met against a friend she has. Say: “Noted. Can you be on my side tonight and his side tomorrow?”",
    },
  ],
};

/** For the two results where the boyfriend moment shows up most. A bonus, not promised in the bullets. */
const BOYFRIEND_RULES: ExtraSection = {
  title: "If It's About Your Boyfriend",
  intro: "The hardest version, so here are the rules that keep you sane and keep it fair to everyone, including you.",
  items: [
    {
      label: "Notice, don't investigate",
      text: "Pay attention to what you see in the room: inside jokes you're left out of, “jokingly” siding with him, extra touchiness. Don't check phones, don't ask mutual friends to report back, and never leave them alone “to see what happens”. Tests make you the bad guy and prove nothing.",
    },
    {
      label: "Talk to her about her",
      text: "One-on-one: “I'm not accusing you of anything. I'm asking you to dial the banter with him down a notch, because it makes me uncomfortable.” Her behavior is the topic, not her character.",
    },
    {
      label: "Talk to him about the two of you",
      text: "“Have you noticed the two-against-one thing at dinner? I'm not blaming you. I'd just love us to be on the same team when it happens.” How he responds tells you about him and your relationship, which is worth knowing too.",
    },
    {
      label: "Then decide",
      text: "If it keeps happening after you've said it once, kindly and directly, that's your answer about her tier, whatever her reasons are.",
    },
  ],
};

/** Girl's-girl bonus: the loyalty goes both ways. */
const KEEPER_TEXTS: ExtraSection = {
  title: "6 Texts That Tell Her She's a Keeper",
  intro: "Loyal friends rarely hear it said out loud. Copy, tweak, send one whenever.",
  items: [
    { text: "“Still thinking about when you made that guy let me finish my story. Love you for that.”" },
    { text: "“Reminder that you're the reason girls' night is actually fun.”" },
    { text: "“You're the first person I want to tell when something good happens. That's rarer than you think.”" },
    { text: "“How are you actually doing? Not the group-chat version.”" },
    { text: "“I've booked the thing we keep talking about. Saturday. No take-backs.”" },
    { text: "“Whatever you're dealing with this week, I'm on your side. Even if you're wrong. Especially then.”" },
  ],
};

export const pickMePlaybooks: Record<string, Playbook> = {
  "pick-me": {
    headline: "Your answers describe a pattern, not one bad night. You're allowed to protect yourself from it.",
    whatsHappening: [
      "Start with your scorecard below. A Certified Pick-Me result means the flags don't sit in one corner: they show up across different areas, usually the moment a guy or an audience arrives. One of those is a bad night. Several, in different rooms, is a pattern, and noticing it doesn't make you dramatic.",
      "Psychologists have a name for one likely engine underneath: social comparison. Leon Festinger's 1954 theory says we size ourselves up against the people around us. If male attention becomes the scoreboard, the women closest to her can start to look like competition, and a close friend is about as close as it gets. That can explain a pattern without excusing it. And no quiz can tell you what's going on inside her head. Only she knows that.",
      "What you can control is how close you stand to it. This week is seven small, drama-free steps: no callouts, no group-chat war, no tests. By Day 7 you'll have named one moment, kindly and privately, seen how she responded, and you'll know where she belongs: inner circle, fun-at-parties, or slow fade.",
    ],
    litmusName: "The 7-Day Friendship Week",
    litmus: [
      {
        day: 1,
        title: "Write down three moments",
        action:
          "In your notes app, write the three moments that stung most: where you were, what she said or did, how you felt after. Stick to facts you could say out loud.",
        watch: "Whether they share a trigger: a guy in the room, your good news, an audience. A shared trigger is the pattern you'll name on Day 4.",
      },
      {
        day: 2,
        title: "One-on-one, no audience",
        action: "Invite her to something with no guys around: coffee, a walk, a show at yours. Text: “Free Thursday? Just us, I miss you.”",
        watch:
          "Is she warm, funny and present when there's nobody to perform for? Plenty of friendships that wobble in groups are solid one-on-one, and that's worth knowing before you decide anything.",
      },
      {
        day: 3,
        title: "Stop handing over material",
        action:
          "For now, keep crush details, screenshots and private news for a friend who's earned them. It's not a punishment. It's just not giving away what you'd hate to hear repeated.",
        watch: "How much lighter it feels. That feeling tells you how much you'd been bracing.",
      },
      {
        day: 4,
        title: "Name one moment, privately",
        action:
          "Pick ONE moment from Day 1 and say it one-on-one, by text or in person, swapping in your moment: “Can I tell you something small? When you told the story about my date in front of the guys, it stung. I don't think you meant it to, I just wanted you to know.” One moment, one feeling, no list.",
        watch:
          "Her first reaction. Does she apologize, get defensive, or turn it around (“you're so sensitive”, “you're just jealous”)? Write it down. You'll use it on Day 7.",
      },
      {
        day: 5,
        title: "Group night, observe only",
        action: "Go out with the group like normal. No traps, no tests, no watching her phone. Stand near the friends who make you feel good.",
        watch: "Did anything shift after Day 4? One small change counts: she includes you, she lets you finish a story. So does nothing changing.",
      },
      {
        day: 6,
        title: "Compare how you feel",
        action: "See a friend who makes you feel safe. Afterwards, answer honestly: how do you feel in the hour after seeing each of them?",
        watch: "Bigger or smaller. Your body usually knows before your head admits it.",
      },
      {
        day: 7,
        title: "Choose her circle",
        action: "Re-read the Inner Circle / Fun-at-Parties / Slow Fade checklist above and pick the tier that matches what you actually saw this week, not what you hoped.",
        watch: "Your peace is the measure, not her approval and not the group's opinion. You can move her back up if things change.",
      },
    ],
    stayLabel: "Signs she can stay close",
    walkLabel: "Signs to step back",
    stay: [
      "She apologized on Day 4 without a “but”.",
      "One-on-one, she's genuinely a good friend.",
      "Something changed in the next group setting, even a little.",
      "She's backed you up in front of a guy at least once since.",
    ],
    walk: [
      "She laughed it off, said you were too sensitive, or called you jealous.",
      "It got worse after you spoke up, or she told the group you were “being weird”.",
      "You leave most hangouts feeling smaller than when you arrived.",
      "Your private stuff keeps turning into her material.",
    ],
    closing:
      "You can't make someone a girl's girl. You can decide how close she stands, and give your best loyalty to the friends who give theirs back.",
    extras: [CIRCLE_CHECKLIST, LINE_DECODER, BOYFRIEND_RULES],
  },

  "validation-seeker": {
    headline: "A mixed pattern: your girl in some rooms, someone else in others. The friend you like is still in there.",
    whatsHappening: [
      "Your answers are a mix. In some moments she holds up; in others she slips, usually when there's a guy or an audience in the room. The scorecard below shows exactly which is which, with the answers behind each verdict, so you're not stuck averaging the good nights and the bad ones.",
      "Social comparison theory (Festinger, 1954) says we size ourselves up against the people around us. If male attention feels like the scoreboard, some people keep checking it, and you get the version of her that's half-listening to you and half-watching the room. Why she does it is hers to know. This report only reads what you've seen.",
      "The upside: you've seen the friend you like, often. This week you'll give that version of her more room, name the one moment that cost you, and set one simple night-out rule for the whole group. By Day 7 you'll know whether she meets you halfway.",
    ],
    litmusName: "The 7-Day Friendship Week",
    litmus: [
      {
        day: 1,
        title: "Sort annoying from hurtful",
        action:
          "List the moments behind your answers in two columns: “annoying” (she got loud, she flirted, she went quiet) and “hurtful” (you got ditched, talked over, or became the joke). Only the second column needs a conversation.",
        watch: "If the hurtful column has one entry or none, that's useful: this may be a friend to enjoy, not a friend to fix.",
      },
      {
        day: 2,
        title: "Compliment the real her",
        action:
          "Text her something specific that has nothing to do with looks or guys: “You're genuinely the funniest person I know. That voice note yesterday destroyed me.”",
        watch: "Whether she lights up. People who chase the spotlight often relax a little when they're seen for something real.",
      },
      {
        day: 3,
        title: "A plan with no audience",
        action: "Plan something she loves with nobody to perform for: a show, a walk, cheap noodles. Just you, or just the girls.",
        watch: "Who she is when nobody's watching. If that's the friend you like, the friendship is worth a little effort.",
      },
      {
        day: 4,
        title: "Set the group rule",
        action:
          "In the group chat before the next night out: “New rule for Saturday: nobody leaves without telling the group, and nobody walks home alone 🫡”. Say it to everyone, not to her.",
        watch: "A group rule protects you without singling anyone out. Notice who reacts, and who actually sticks to it.",
      },
      {
        day: 5,
        title: "Name one hurtful moment",
        action:
          "One-on-one, one moment from your hurtful column. For example: “I love you, but when you left me at the bar last time I felt kind of abandoned. Can we stick together next time?”",
        watch: "Does she take it in, or brush it off? “Omg I'm so sorry” is a great sign. “You're so dramatic” is not.",
      },
      {
        day: 6,
        title: "Back her up first",
        action:
          "Next time she starts performing for a guy, include her in something real: hand her the story, laugh at her actual joke, ask her opinion.",
        watch: "Whether she returns it. You'll see quickly if loyalty only flows one way.",
      },
      {
        day: 7,
        title: "Take stock",
        action: "Read the two lists below and the Inner Circle checklist above. Pick her tier for now, knowing you can move her later.",
        watch: "Is the friend you like showing up more often than the performer? That trend matters more than any single night.",
      },
    ],
    stayLabel: "Signs it's working",
    walkLabel: "Signs it isn't",
    stay: [
      "She kept the night-out rule.",
      "She took your Day 5 message well, even if it was awkward.",
      "You saw more of the real her this week than the performing one.",
      "She's started including you when guys are around.",
    ],
    walk: [
      "She ditched you again after you'd said it hurts.",
      "The spotlight-chasing has started turning into digs at you.",
      "You always give the support and rarely get it back.",
      "Plans only seem to happen when there's an audience.",
    ],
    closing:
      "Spotlight habits can be outgrown, especially around friends who see the real person. Just make sure you're not the only one doing the seeing.",
    extras: [CIRCLE_CHECKLIST, LINE_DECODER, BOYFRIEND_RULES],
  },

  "girls-girl": {
    headline: "She passed. Your answers describe the friend everyone hopes to have. Now make sure she knows it.",
    whatsHappening: [
      "Your answers describe someone who mostly stays herself when a guy walks in, defends women when it would be easier to laugh along, and has your back in real time. Look at the scorecard below: a dozen answers pointing the same way look less like luck and more like who she is.",
      "Social comparison theory (Festinger, 1954) says we size ourselves up against the people around us. Some people turn that into competition. In your answers, she mostly turns it into celebration: your wins read as wins, not threats.",
      "So this week isn't a test. Good friendships rarely end in drama; they fade from neglect. These seven days are small ways to tell her you've noticed, and to make sure the loyalty runs both ways.",
    ],
    litmusName: "The 7-Day Friendship Week: Keep-Her Edition",
    litmus: [
      {
        day: 1,
        title: "Tell her you noticed",
        action: "Text her one specific moment she had your back: “Still thinking about when you made that guy let me finish my story. Love you for that.”",
        watch: "How good it feels to say it. Loyal friends rarely hear it out loud.",
      },
      {
        day: 2,
        title: "Hype her in public",
        action: "Compliment her where others can see: a story repost, a toast, a group-chat shoutout for something she did.",
        watch: "Being a girl's girl is a two-way street. This is your side of it.",
      },
      {
        day: 3,
        title: "Put a date in the diary",
        action: "Book the thing you keep saying you'll do, then send her the link with a date attached. “Booked. No take-backs.”",
        watch: "Friendships fade from vague plans, not big fights.",
      },
      {
        day: 4,
        title: "Ask how she really is",
        action: "Ask one real question, then listen: “How are you actually doing? Not the group-chat version.”",
        watch: "The friend who supports everyone often has nobody asking her.",
      },
      {
        day: 5,
        title: "Be her wingwoman",
        action: "Next time she's into someone, do for her what she does for you: keep the group busy, give the thumbs-up, check she gets home.",
        watch: "Whether you show up in the moments that count, the way she does.",
      },
      {
        day: 6,
        title: "Check your own habits",
        action: "Re-read the 12 questions about yourself. Have you ever been the put-down answer? Most of us have, at some point.",
        watch: "Noticing is the whole first step. No guilt required.",
      },
      {
        day: 7,
        title: "Celebrate the friendship",
        action: "Send her this test and tell her she passed. It's the one result that's safe to share with her.",
        watch: "She'll probably take it about you next. Make sure you'd pass too.",
      },
    ],
    stayLabel: "You're in good shape if",
    walkLabel: "Keep an eye on",
    stay: [
      "Support flows both ways.",
      "You can be honest with each other without it turning into drama.",
      "Neither of you changes when men walk in.",
      "Plans get made by both of you, not just her.",
    ],
    walk: [
      "You start taking her loyalty for granted.",
      "Plans only happen when she makes them.",
      "Life gets busy and you stop checking in.",
      "You only call her when something's wrong.",
    ],
    closing: "A girl's girl is a gift. Be one back.",
    extras: [KEEPER_TEXTS, CIRCLE_CHECKLIST, LINE_DECODER],
  },
};

export const clapbackScriptPack: ScriptPack = {
  title: "The Classy Clapback Pack",
  intro:
    "12 moments when a friend makes you feel small, especially with guys around, with two replies each. The first is light enough to say with a smile. The firmer one is for when she keeps going. None of them call her out in front of people, set a test or start a war. Every line is ready to copy: the “why” under each scenario tells you when to use it.",
  firstLabel: "Say this",
  firmerLabel: "If she keeps going",
  rules: [
    "Light first, every time. Unbothered beats angry, and it gives her an easy way to change.",
    "In public: one line, then change the subject. Real conversations happen one-on-one.",
    "Name what she did, not what she is. “That story felt like it was at my expense” works. “You're such a pick-me” starts a war.",
    "Never call her out in the group chat, never go through a mutual friend, never set a test. If it's about her, say it to her.",
  ],
  // The first three are previewed at checkout: keep the strongest here.
  scripts: [
    {
      id: "good-news",
      scenario: "She one-ups your good news",
      why: "Gives her one second, then hands the spotlight straight back to you with a smile. Nobody argues with a toast. Save the firmer one for later, one-on-one.",
      first: "Love that for you! Okay, back to me for one sec: I GOT IT. Somebody toast me 🥂",
      firmer:
        "Can I tell you something small? When I share good news it often turns into your story, and I end up not really celebrating. I'd love it if you could just be excited with me sometimes.",
    },
    {
      id: "boyfriend",
      scenario: "She's a little too friendly with your boyfriend",
      why: "The light line pulls you back into the conversation without accusing anyone. The firmer one, said one-on-one, is about her behavior, not her character, and keeps him out of it.",
      first: "Okay you two, what's the joke? Let me in 😂",
      firmer:
        "I'm not accusing you of anything, and I'm not asking you to like him less. I'm asking you to dial the banter with him down a notch, because it makes me uncomfortable. Can you do that for me?",
    },
    {
      id: "ditched",
      scenario: "She ditched you at the bar",
      why: "Says what happened and asks for one specific thing next time. No lecture, no list of past crimes.",
      first: "Hey! Couldn't find you last night and ended up getting home on my own. Next time, can you text me before you head off?",
      firmer:
        "I need to know my friends won't leave me alone on a night out. If that's not something you can promise right now, no hard feelings, I'll plan my own way home when we go out.",
    },
    {
      id: "jealous",
      scenario: "She says you're just jealous",
      why: "Agreeing a little takes the sting out of the word and brings it back to what she did. You can't lose an argument you won't have.",
      first: "Maybe a little! It still bothered me, though, and I'd still like it to stop.",
      firmer: "Whether I'm jealous or not isn't really the point. I'm talking about the thing you did. Can we talk about that part?",
    },
    {
      id: "group-chat",
      scenario: "The group-chat message that doesn't start drama",
      why: "Asks the whole group for a rule instead of calling anyone out, so nobody has to defend herself in front of an audience. If it was really about her, the firmer one goes to her DMs, not the chat.",
      first:
        "Last night was so fun 🫶 Small ask for next time: can we do a “nobody leaves without telling the group” rule? It got a bit every-woman-for-herself by midnight 😂",
      firmer: "Didn't want to put this in the chat, so it's just us. Last night stung a bit. Can we talk tomorrow?",
    },
    {
      id: "crush",
      scenario: "She moves in on the guy you told her you liked",
      why: "Say it early, quietly and plainly, before it becomes a thing. The firmer line is honest about what changes, without a scene.",
      first: "Heads up, I'm really into him. Can you give me some space with this one?",
      firmer: "I told you I liked him and you went for it anyway. That hurt, and it changes what I'll share with you.",
    },
    {
      id: "two-against-one",
      scenario: "She “jokingly” sides with your boyfriend against you",
      why: "Names the two-against-one with humor, so she can laugh and stop without losing face. Save the firmer one for when it's just you two.",
      first: "Wow, two against one? Bold move at my own table 😂",
      firmer: "I know it's banter, but the siding-with-him thing is starting to sting. I'd love you on my team when he's around.",
    },
    {
      id: "punchline",
      scenario: "She tells an embarrassing story about you in front of guys",
      why: "Laugh it off in public, deal with it one-on-one later. You keep your dignity and she keeps hers.",
      first: "Okay, that's enough of my lore for one night. Anyway…",
      firmer: "That story last night felt like it was at my expense. Please keep stuff like that between us.",
    },
    {
      id: "private-stuff",
      scenario: "She shares something you told her in private",
      why: "The light line stops the story mid-sentence. The firmer one is clear about what happens if it keeps happening.",
      first: "Ha, that one was off the record, babe. Next topic!",
      firmer: "I told you that in confidence. I need to know my private stuff stays between us, or I'll stop telling you things like that.",
    },
    {
      id: "his-side",
      scenario: "You vent about a guy and she takes his side",
      why: "Asks for what you need instead of defending yourself against someone who isn't even there.",
      first: "I'm not looking for his side tonight. I just need my friend.",
      firmer: "When I'm hurting, I need you on my team. If you can't do that right now, that's okay, I'll talk it through with someone else.",
    },
    {
      id: "girls-drama",
      scenario: "“I just get along better with guys. Girls are so much drama.”",
      why: "Disagrees with a smile and makes the point without starting a debate. If she keeps saying it, the firmer one names how it lands on you.",
      first: "Funny, I'm a girl and I'm the least dramatic person at this table 😄",
      firmer: "You say that a lot, and I'm one of the girls. It's starting to feel like a dig at me. Can we retire that one?",
    },
    {
      id: "the-talk",
      scenario: "Starting the honest “what's going on with us?” conversation",
      why: "Opens with care and one pattern, not a charge sheet, and ends on a question so it's a conversation, not a verdict.",
      first:
        "I love our friendship, and something's been on my mind. When we're around guys, I sometimes feel like we're competing instead of being on the same side. Have you noticed that too?",
      firmer: "I'm not trying to start drama. I just need my friends to have my back in every room, not just the easy ones. Can we work on that together?",
    },
  ],
  extras: [
    {
      title: "Before You Hit Send: The 4-Question Check",
      items: [
        { label: "1. Is it about one thing she did?", text: "Not who she is, not a list of everything since 2019. One moment." },
        { label: "2. If it's about her, is it going to her only?", text: "Not the group chat, not a mutual friend, not a vague story post." },
        { label: "3. Would I be fine if she screenshotted it?", text: "Assume she will. If it still reads as fair, send it." },
        { label: "4. Have I slept and eaten?", text: "Messages drafted at 2am after three drinks can wait until lunch." },
      ],
    },
    {
      title: "When She Pushes Back",
      intro: "One calm line, then let it sit. You don't need to win, you need to have said it.",
      items: [
        { label: "“You're being so sensitive.”", text: "“Maybe. It still matters to me.”" },
        { label: "“It was just a joke!”", text: "“I know. It just didn't land for me.”" },
        { label: "“Everyone else thought it was funny.”", text: "“That's okay. I'm only telling you how it felt for me.”" },
        { label: "“So you're mad at me now?”", text: "“Not mad. Telling you now so it doesn't turn into something bigger.”" },
        { label: "“I can't say anything around you anymore.”", text: "“You can say plenty. Just not that.”" },
      ],
    },
  ],
};
