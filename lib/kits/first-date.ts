import "server-only";
import type { Kit } from "./types";

/**
 * The First Date Field Kit: the paid add-on on the attraction-patterns
 * result ("Get a simple list of 7 tiny things toxic men do on a first date").
 * Server only (see index.ts). The public title and pitch live in meta.ts and
 * must stay in step with this file: the pitch may only name what is inside.
 *
 * House rules for this text: short sentences, no em dashes, behaviours not
 * diagnoses, never blame the reader, never promise safety or outcomes.
 */
export const FIRST_DATE_KIT: Kit = {
  slug: "first-date-kit",
  title: "The First Date Field Kit",
  subtitle:
    "Spot the tiny warning signs, trust the real green flags, and know exactly what to say. Before, during and after date one.",
  contents: [
    "The 7 tiny things toxic men do on a first date, each with what it sounds like at the table, why it matters and what to say back",
    "5 more warning signs to keep on your radar",
    "A 10-minute pre-date check: what you want, your 3 non-negotiables, and 7 things his messages already tell you",
    "A 10-point safety plan, plus a 6-step plan for when something feels off mid-date",
    "8 green flags of real, steady interest, so calm doesn't read as boring",
    "12 easy questions that show his character, each with what to listen for",
    "42 word-for-word scripts: what to say back to each of the 7, plus lines for holding a small boundary, slowing the pace, leaving early, saying no to date two and answering a “hey stranger” text",
    "A 24-hour debrief: 6 private write-in prompts and a 7-point words vs actions check",
    "A simple 3-outcome rule for deciding on date two",
    "A one-page card to screenshot before you go",
  ],
  pitch:
    "The 7 tiny things toxic men do on a first date, what each one sounds like, and exactly what to say back. Plus green flags, questions that show who he is, and a 24-hour debrief.",
  disclaimer:
    "This kit is education, not therapy, legal advice or professional safety advice. It turns published books and research into everyday tips, but it can't judge a real person or a real situation, and no tip can guarantee your safety or how a date turns out. Nothing a man chooses to do is your fault. If you ever feel unsafe, leave and call your local emergency number (911 in the US, 999 in the UK, 112 across the EU).",
  sections: [
    {
      id: "start",
      eyebrow: "Start here",
      title: "How to use this kit",
      intro:
        "Two minutes before anything else. Why first dates fool smart women, and the one habit that cuts through it.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "First dates reward charm. In a well-known study of first impressions, people with the most self-centred, entitled traits were liked more at first sight. They dressed sharper, smiled more and told better jokes.",
            "In another study, student groups met every week for seven weeks. The most self-promoting members came across as warm and fun in week one. By week seven, the same people were rated as arrogant and cold.",
            "Research on the so-called dark traits (self-centredness, coldness and a habit of using people) links them to a fast, short-term approach to dating, more so in men. Put simply: some men are better at first dates than at relationships.",
            "So if you've ended up with the wrong guy before, it doesn't mean you have bad taste or did something wrong. First impressions are built to reward the wrong things. This kit moves your attention from how he performs to how he behaves.",
            "One tiny thing is not a verdict. People get nervous and say clumsy stuff. What counts is a pattern: the same thing twice, several things in one evening, or one thing that scares you.",
          ],
        },
        {
          kind: "checklist",
          title: "How to use it",
          items: [
            { label: "On the day: do Part 1.", detail: "10 minutes. Then screenshot the card at the end of the kit." },
            {
              label: "On the date: remember one thing.",
              detail: "Watch what he does with a small no. It tells you more than anything he says about himself.",
            },
            {
              label: "Within 24 hours: do the debrief in Part 6.",
              detail: "Your read on the date is clearest before his next text starts to colour it.",
            },
            { label: "Keep your notes private.", detail: "The write-in boxes save on this device only." },
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "You can leave any date, at any time, for any reason. You don't need proof, a good excuse or his agreement. If you feel in danger, call your local emergency number: 911 in the US, 999 in the UK, 112 anywhere in the EU. If anything happens, it is never your fault.",
        },
      ],
    },
    {
      id: "before",
      eyebrow: "Part 1",
      title: "Before the date: your 10-minute check",
      intro:
        "Know what you want before he starts talking, read what his messages already told you, and set up a simple safety plan.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Most of us walk into a first date with one question: will he like me? This part flips it. You walk in knowing what you're looking for, what you won't accept, and how you'll get home.",
          ],
        },
        {
          kind: "prompt",
          id: "fd-what-i-want",
          prompt: "What do I actually want right now?",
          hint: "Something serious, something fun and slow, or just to see? There's no wrong answer. Knowing yours makes his answers easier to judge.",
        },
        {
          kind: "text",
          paragraphs: [
            "Next, your 3 non-negotiables. These are not a wish list (tall, funny, likes dogs). They're the things that end it, however cute he is, if they're missing.",
            "Behavioural scientist and dating coach Logan Ury points out that we chase things that fade, like looks and shared hobbies, and overlook what lasts: kindness, loyalty, emotional stability and a willingness to grow. Pick non-negotiables you could actually notice on a date.",
          ],
        },
        {
          kind: "checklist",
          title: "Ideas for your 3 non-negotiables",
          items: [
            { label: "He accepts a no the first time.", detail: "About a drink, a topic, a kiss. Anything." },
            { label: "He's kind to people who can't do anything for him.", detail: "Staff, strangers, people he talks about." },
            { label: "He does what he says he'll do.", detail: "Shows up on time, or tells you he's late." },
            { label: "He's curious about me.", detail: "He asks questions, and listens to the answers." },
            {
              label: "He wants the same kind of thing I want.",
              detail: "Serious, casual or not sure yet. A mismatch here is nobody's fault, but it's still a mismatch.",
            },
            { label: "He's steady with alcohol, money and his temper." },
          ],
        },
        {
          kind: "prompt",
          id: "fd-non-negotiables",
          prompt: "My 3 non-negotiables",
          hint: "Write them as things you could see on a date. “He's kind” is hard to check. “He's polite to the waiter” is easy.",
        },
        {
          kind: "flags",
          title: "What his messages already tell you",
          flags: [
            {
              sign: "He's steady",
              looksLike:
                "Replies at a fairly even pace. Remembers what you told him. Makes a clear plan: day, time, place.",
              why: "Amir Levine and Rachel Heller, the authors of Attached, put consistency and reliability at the base of a secure relationship. Messages can't prove it, but they're a good first hint.",
              tone: "green",
            },
            {
              sign: "He respects your pace",
              looksLike:
                "You suggest coffee instead of dinner and he says “sounds good”. You're busy Friday and he offers another day, no sulking.",
              why: "How he handles a small change by text is a preview of how he handles one in person.",
              tone: "green",
            },
            {
              sign: "Hot and cold",
              looksLike:
                "Floods your phone for two days, vanishes for three, then sends “hey you” like nothing happened.",
              why: "Attention that comes and goes at random is gripping, the same way a slot machine is. That pull feels like a connection. It isn't proof of one.",
              tone: "amber",
            },
            {
              sign: "Too much, too fast",
              looksLike:
                "Calls you “babe” before you've met. “I've never connected with anyone like this.” Wants to text all night, every night.",
              why: "Researchers call heavy, intense contact at the very start love bombing. In the first study of it, with 484 young adults, it went with more self-centred traits and lower self-esteem.",
              tone: "amber",
            },
            {
              sign: "Big future, no plan",
              looksLike:
                "“I'm taking you to Paris.” “My family will love you.” But he still hasn't pinned down Thursday.",
              why: "People call this future faking. Real interest shows up as small plans that happen. Big promises with no follow-through keep you hooked, not cared for.",
              tone: "amber",
            },
            {
              sign: "He argues with your safety",
              looksLike:
                "Wants to pick you up from home, or meet at his place “to keep it chill”. Asks where you live or work. Gets annoyed when you suggest a public spot.",
              why: "Police and safety charities give the same advice: meet in public and get there yourself. A man who argues with that before date one is showing you how he handles a no.",
              tone: "red",
            },
            {
              sign: "Already over a line",
              looksLike:
                "Sexual messages you didn't invite. Guilt trips when you're slow to reply. Asking for money, or a sad story that drifts toward money.",
              why: "These are reasons to cancel, not things to “see how it goes”. RAINN advises reporting requests for money and harassment to the app. You can unmatch without explaining.",
              tone: "red",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "If you're on the fence about going, that's information too. You don't owe anyone a date because you matched, or because he was nice in the chat.",
        },
        {
          kind: "text",
          paragraphs: [
            "Now the safety plan. These steps come from rape crisis, personal safety and police advice. They lower risk. They can't remove it. And if anything ever happens, the fault is his, not yours.",
          ],
        },
        {
          kind: "checklist",
          title: "Your 10-point safety plan",
          items: [
            {
              label: "Do a short video call first, if you can.",
              detail: "Even two minutes. It checks he's the person in the photos and gives you a feel for him.",
            },
            {
              label: "Look him up.",
              detail: "Search his name and photos. A reverse image search shows if his pictures belong to someone else.",
            },
            {
              label: "Keep chatting on the app until you've met.",
              detail: "Your number and socials can wait. The app can act on a report. Your WhatsApp can't.",
            },
            {
              label: "Keep personal details light.",
              detail: "No home address, work schedule or daily routine yet.",
            },
            {
              label: "Pick a busy public place you know.",
              detail: "A café, a bar, a gallery. Daytime is easiest for a first meet.",
            },
            {
              label: "Get there and back on your own.",
              detail: "Your own car, transit or ride. No pick-up from home, no drop-off at home, yet.",
            },
            {
              label: "Tell a friend the plan.",
              detail: "Send his name, a screenshot of his profile, the place and the time. Share your live location if you like.",
            },
            {
              label: "Agree a check-in.",
              detail: "A text at a set time, like “all good” at 8.30. No text means she calls you.",
            },
            {
              label: "Charge your phone and have your own way to pay.",
              detail: "Enough to get home without him.",
            },
            {
              label: "Decide your drink limit before you go.",
              detail: "Keep your drink with you. Don't accept one you didn't see poured. If it tastes odd, leave it.",
            },
          ],
        },
        {
          kind: "checklist",
          title: "If something feels off during the date",
          items: [
            {
              label: "Trust the feeling. You don't have to explain it.",
              detail: "Security expert Gavin de Becker's point: your gut picks up signals before your head can name them. A bad feeling is information, not rudeness.",
            },
            {
              label: "Go to the bathroom and text your friend.",
              detail: "A short break helps you think, and it puts someone in the loop.",
            },
            {
              label: "Tell staff you need help.",
              detail: "Many UK bars, and some elsewhere, run Ask for Angela: ask staff for “Angela” and they'll help you leave or get help, without you having to explain. Look for the posters. Anywhere else, just tell a staff member.",
            },
            {
              label: "Leave on your own.",
              detail: "Book your own ride. If you're worried he'll follow you, wait inside until it arrives.",
            },
            {
              label: "If you suddenly feel far drunker than you should, dizzy, confused or sick, get help now.",
              detail: "These can be signs of spiking. Tell staff or a friend and call your emergency number. Don't leave with him.",
            },
            {
              label: "In danger: call 911 (US), 999 (UK) or 112 (EU).",
            },
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "Being polite is optional when you feel unsafe. RAINN's advice is that it's fine to make an excuse, or even be rude, to get yourself out of a situation.",
        },
      ],
    },
    {
      id: "seven-signs",
      eyebrow: "Part 2",
      title: "The 7 tiny things toxic men do on a first date",
      intro:
        "Each one is small enough to brush off. That's the point. Here's what each sounds like at the table, why it matters, and what to do in the moment.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "None of these are about his looks, his job or whether he's a bit awkward. They're behaviours. They come from decades of work with controlling and violent men, and from research on what tends to come before unhappy relationships.",
            "How to read them: amber means notice it and watch for a repeat. Red means it's a real warning, especially if it happens again after you've reacted. And if something scares you, you don't need a second example.",
            "Warning signs tend to come in clusters, and some look romantic at first. One awkward joke is not a pattern. A man who pushes your no, rushes the closeness and calls his ex crazy, all in one evening, is.",
          ],
        },
        {
          kind: "flags",
          title: "1. He nudges your no",
          flags: [
            {
              sign: "He asks again after you've said no",
              looksLike: "“Come on, one more.” “Don't be boring.” “Live a little.” Said with a grin, after you've already said no thanks.",
              why: "Gavin de Becker calls this discounting no. Someone who won't accept a small no is testing whether your no means anything. A drink is low stakes, which is exactly why it's such a clear test.",
              tone: "red",
            },
            {
              sign: "He quietly overrides small choices",
              looksLike:
                "Orders for you without asking. Changes the plan you agreed (“Let's skip the café, I know a bar”). Shuffles closer after you've leaned back.",
              why: "Each one is tiny. Together they say: my preference beats yours. Controlling behaviour usually starts with small decisions that are easy to excuse.",
              tone: "amber",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He pushes a drink you've said no to",
              say: "No thanks, I'm good.",
              ifTheyPush: "I already said no. If that's a problem, I'll head off.",
            },
            {
              moment: "He orders for you or changes the plan",
              say: "Actually, I'd like to choose my own. Thanks though.",
              ifTheyPush: "I'm going to stick with mine.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "The tell: not whether he ever asks twice, but what he does after a clear no. “Fair enough” is green. Sulking, teasing or a third try is red.",
        },
        {
          kind: "flags",
          title: "2. He sprints to “us”",
          flags: [
            {
              sign: "Big feelings on day one",
              looksLike: "“I've never felt like this.” “You're the one, I can tell.” “Where have you been all my life?” Within the first hour.",
              why: "Getting serious too quickly is on Lundy Bancroft's list of early warning signs, drawn from years of working with controlling men. Intensity is not the same as depth.",
              tone: "red",
            },
            {
              sign: "Instant teamwork",
              looksLike:
                "“We're the same, you and me.” “We've got something nobody else gets.” Lots of “we” for two people who met an hour ago.",
              why: "De Becker calls this forced teaming: building a bond that isn't there yet, so that saying no to him feels like letting the team down.",
              tone: "amber",
            },
            {
              sign: "Plans for your future, none for next week",
              looksLike: "“You're coming to my cousin's wedding.” “Our kids would be so cute.” Big talk, but no simple plan for an actual second date.",
              why: "Real interest shows up as small plans that happen. A big future with no present is a pattern to watch, not a promise to bank on.",
              tone: "amber",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He goes big and fast",
              say: "Ha, slow down! Let's get through one drink first.",
              ifTheyPush: "I like to take my time getting to know someone. That's just how I do it.",
            },
            {
              moment: "He starts planning your future together",
              say: "That's a lot for a first date. Tell me about your week instead.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "The tell: how he reacts to “slow down”. A steady guy laughs and matches your pace. A guy who sulks, or turns the intensity up, needs things on his timeline.",
        },
        {
          kind: "flags",
          title: "3. Every ex was crazy, and nothing is his fault",
          flags: [
            {
              sign: "The crazy ex story",
              looksLike: "“My ex was a psycho.” “All my exes were drama.” A long, bitter story about her on a first date.",
              why: "Bancroft flags men who speak about former partners with contempt, or who pour out their bitterness early on. How he talks about her now is a preview of how he may talk about you.",
              tone: "red",
            },
            {
              sign: "It's always someone else",
              looksLike: "His boss is an idiot, his friends let him down, his last job was “toxic”. No story ends with “I messed up”.",
              why: "“Nothing is ever his fault” is another of Bancroft's early signs. A study by Dustin Wood and colleagues also found that people who describe others negatively tend to be more self-centred and less kind themselves.",
              tone: "amber",
            },
            {
              sign: "The fair breakup story",
              looksLike: "“We wanted different things.” “I wasn't great at talking about stuff back then. I'm working on it.”",
              why: "Owning his part is a strong green flag. It's the growth mindset that Ury lists among the traits that matter most long term.",
              tone: "green",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He brings up a “crazy” ex",
              say: "That sounds hard. What do you think your part in it was?",
              ifTheyPush: "Fair enough. So what are you looking for now?",
            },
            {
              moment: "The bitterness keeps going",
              say: "Sounds rough. Can we talk about something happier? What's been the best bit of your week?",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Ask once, lightly: “What do you think your part in it was?” A guy who can name something, even small, passes. A guy who says “nothing, she was crazy” has shown you how your story might be told one day. You don't need to argue. Just note it.",
        },
        {
          kind: "flags",
          title: "4. He's sweet to you and cold to the waiter",
          flags: [
            {
              sign: "Contempt for staff",
              looksLike:
                "Snaps his fingers. Rolls his eyes at the server. Goes from charming to icy the second an order is wrong.",
              why: "Relationship researcher John Gottman found that contempt (mocking, eye-rolling, sneering) is the strongest single predictor of a couple splitting up. If it shows up with a stranger on date one, it doesn't vanish. It just moves closer.",
              tone: "red",
            },
            {
              sign: "Put-down jokes",
              looksLike: "Jokes that mock women, a group of people, or someone at the next table. Then: “Relax, it's banter.”",
              why: "Put-downs dressed up as humour, and sexist or racist jokes, are listed as early warning signs in UK domestic abuse work. Bancroft also lists negative attitudes towards women.",
              tone: "amber",
            },
            {
              sign: "Two different men",
              looksLike: "All warmth when he's looking at you. Cold or rude the moment he turns away. Shows off to impress you at someone else's expense.",
              why: "Bancroft notes that controlling men often act differently around other people. On date one you get to see the switch for free.",
              tone: "amber",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He's rude to the server",
              say: "(Warmly, to the server) Thank you, this is great.",
              ifTheyPush: "(If he keeps going, you don't have to manage his mood. You can call it a night.) I'm going to head off. Take care.",
            },
            {
              moment: "He makes a nasty joke and calls it banter",
              say: "Hm. Not really my kind of joke.",
              ifTheyPush: "Yeah, still not funny to me.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "The tell: is he the same man with the waiter as he is with you? You're seeing how he treats people when he isn't trying to impress them. Over time, that's the man you'd be with.",
        },
        {
          kind: "flags",
          title: "5. The compliment with a sting",
          flags: [
            {
              sign: "The backhanded compliment",
              looksLike: "“You're pretty for someone so smart.” “You'd be perfect if you smiled more.” “Brave outfit.”",
              why: "A compliment with an insult inside keeps you slightly off balance and trying to win him back. UK domestic abuse work lists these “compliments” as an early warning sign.",
              tone: "amber",
            },
            {
              sign: "The label you're meant to disprove",
              looksLike: "“You're probably too high-maintenance for me.” “I bet you're one of those girls who…” “You're not like other girls.”",
              why: "De Becker calls this typecasting: a small insult that makes you want to prove him wrong. The moment you start proving you're not “one of those girls”, he's steering the conversation.",
              tone: "amber",
            },
            {
              sign: "It's “just a joke” when you react",
              looksLike: "You look hurt. He laughs: “God, you're sensitive.” “Can't you take a joke?”",
              why: "A put-down, followed by making your reaction the problem, is how a lot of disrespect hides in plain sight.",
              tone: "red",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He puts a label on you",
              say: "Ha. You don't know me well enough for that yet.",
              ifTheyPush: "Maybe. I'm not going to try to prove it.",
            },
            {
              moment: "He calls you sensitive",
              say: "Maybe. It still wasn't nice.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "You never have to prove you're not “that type of girl”. Notice the pull to win him over, and let it pass. Being likable on a first date is his job too.",
        },
        {
          kind: "flags",
          title: "6. The favour with a price tag",
          flags: [
            {
              sign: "He pays, then hints you owe him",
              looksLike: "“I got dinner, so the least you can do is come back for a drink.” A sulk, or a “joke” about it, when you split the bill or head home.",
              why: "De Becker calls this loan sharking: help you didn't ask for, used to create a debt. Bancroft warns about favours you didn't want for the same reason. A gift with a bill attached isn't generosity.",
              tone: "red",
            },
            {
              sign: "Help you didn't ask for",
              looksLike: "Insists on driving you home. Pushes to pay for your ride or carry your bag, even after you've said you're fine.",
              why: "Kindness listens. A favour that ignores your answer is about control, not care. Insisting on driving a partner everywhere is one of the early signs listed in UK domestic abuse work.",
              tone: "amber",
            },
            {
              sign: "Generosity with no strings",
              looksLike: "Offers to pay, and is fine if you split. Offers a lift, and says “cool” when you've already booked one.",
              why: "That's what real kindness looks like: offered, not pushed.",
              tone: "green",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "The bill comes and you want to keep it even",
              say: "Let's split it. I'd like to.",
              ifTheyPush: "I'm going to pay for mine. Thanks though.",
            },
            {
              moment: "He hints you owe him for dinner",
              say: "Thanks for dinner. I'm heading home now.",
              ifTheyPush: "Dinner wasn't a deal. Goodnight.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Rule of thumb: a gift is a gift. If “thank you” isn't enough for him, it wasn't a gift.",
        },
        {
          kind: "flags",
          title: "7. He tries to get you alone, or in his control",
          flags: [
            {
              sign: "Moving the date somewhere private",
              looksLike: "“Let's skip the bar, come to mine, I've got wine.” “My car's right here, I'll drive.” “It's too loud here” (meaning: his place).",
              why: "De Becker says the moments to stay most alert are when someone gains privacy and control over you. That doesn't make him a bad man. It means you'd have no backup if he were. Police and safety charities agree: stay in public and keep your own transport.",
              tone: "red",
            },
            {
              sign: "Collecting your details",
              looksLike: "Pushes for your home address, your work hours, which gym you go to, or whether you live alone.",
              why: "RAINN advises keeping your address, routine and other personal details to yourself early on. A curious guy asks what you love about your job, not what time you leave.",
              tone: "red",
            },
            {
              sign: "The promise you didn't ask for",
              looksLike: "“I promise I'm not a creep.” “I'll get you home safe, I promise.” “I'm one of the good guys.”",
              why: "De Becker calls this the unsolicited promise. A promise nobody asked for is usually trying to talk you out of a doubt. Ask yourself which doubt.",
              tone: "amber",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to do in the moment",
          scripts: [
            {
              moment: "He suggests going back to his",
              say: "I'm having a nice time here. I'm not going back to anyone's place tonight.",
              ifTheyPush: "No. I'm going to head home now.",
            },
            {
              moment: "He insists on driving you",
              say: "Thanks, my ride's already booked.",
              ifTheyPush: "I'm all set. Goodnight.",
            },
            {
              moment: "He wants your address or schedule",
              say: "I keep that stuff for later. What do you love doing at weekends?",
            },
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "If he keeps pushing after a clear no about going somewhere private, the date is over. Leave on your own, tell staff if you need help, and text your friend that you're on your way home.",
        },
        {
          kind: "flags",
          title: "5 more signs to keep on your radar",
          flags: [
            {
              sign: "He asks nothing about you",
              looksLike: "An hour in, he knows your name and your job. You know his whole life story.",
              why: "Being self-centred is on Bancroft's list of early signs. Research on conversation finds that follow-up questions are how people show they're listening.",
              tone: "amber",
            },
            {
              sign: "The jealous joke",
              looksLike: "“Who are you texting? Another guy?” On date one.",
              why: "Bancroft treats possessiveness and jealousy as some of the clearest warning signs, even when they're played as a joke.",
              tone: "amber",
            },
            {
              sign: "Digging for soft spots",
              looksLike: "Lots of questions about your last heartbreak, your family problems or how lonely you've been, with very little shared back.",
              why: "Bancroft notes that some controlling men seem drawn to people who look vulnerable. Real interest shares as much as it asks.",
              tone: "amber",
            },
            {
              sign: "Too many details",
              looksLike: "A long, polished story that answers questions you didn't ask. Or a story that changes when he tells it again.",
              why: "De Becker notes that people who are lying often pile on detail to sound believable. The truth is usually simpler.",
              tone: "amber",
            },
            {
              sign: "Pressure about sex",
              looksLike: "Sexual comments you don't return. Going for a kiss or touch after you've moved away. Sulking when you say goodnight.",
              why: "Pressure for sex is on Bancroft's list and on the warning lists of abuse charities like the US National Domestic Violence Hotline. On a first date it's a reason to leave.",
              tone: "red",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "You're not here to diagnose him or work out what's going on in his head. You're here to decide on a second date. Behaviour is all you need for that.",
        },
      ],
    },
    {
      id: "green-flags",
      eyebrow: "Part 3",
      title: "Green flags: what real interest looks like",
      intro:
        "Steady can feel strange if you're used to chaos. Here's what genuine interest looks like on date one, so you don't mistake calm for boring.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "If you've dated men who ran hot and cold, a calm guy can feel flat at first. No rush, no guessing game, no stomach drop when your phone lights up. That missing rush isn't always missing chemistry. Sometimes it's missing anxiety.",
            "Logan Ury argues the instant spark is overrated. It can grow over time, and some charming people give it to everyone. Amir Levine, co-author of Attached, says secure relationships feel calm, while the anxious kind are full of ups and downs. Calm isn't a lack of feeling. It's what feeling safe is like.",
          ],
        },
        {
          kind: "flags",
          title: "8 green flags on date one",
          flags: [
            {
              sign: "He's on time, or tells you",
              looksLike: "“Running 5 minutes late, so sorry. Grab a seat and order anything.”",
              why: "Reliability is small and boring and it's everything. Levine and Heller list consistency, reliability and predictability among the foundations of a secure relationship.",
              tone: "green",
            },
            {
              sign: "He asks, then asks again",
              looksLike: "You mention your sister. Later he says, “Wait, is that the sister who lives in Leeds?”",
              why: "Follow-up questions are one of the clearest signs someone is listening. In research by Karen Huang and colleagues at Harvard, people who asked more follow-ups were liked more.",
              tone: "green",
            },
            {
              sign: "He takes your no easily",
              looksLike: "“No more for me.” “Cool, want some water?” The topic changes. The mood doesn't.",
              why: "The mirror image of tiny thing number 1. An easy response to a small no is one of the best signs you'll get on a first date.",
              tone: "green",
            },
            {
              sign: "He notices your small moments",
              looksLike: "You point out a funny dog outside. He looks, laughs and says something back, instead of glancing at his phone.",
              why: "Gottman calls these moments bids. In his research, couples who stayed together responded to each other's bids 86% of the time. Couples who split did it 33% of the time.",
              tone: "green",
            },
            {
              sign: "He's kind when it costs him nothing",
              looksLike: "Thanks the server. Stays patient when the order's wrong. Talks warmly about a friend or his family.",
              why: "Ury puts kindness near the top of what matters long term. Research also links speaking well of others to being kinder and more stable yourself.",
              tone: "green",
            },
            {
              sign: "He can own a mistake",
              looksLike: "“I was a pretty rubbish boyfriend at 22, honestly.” “Sorry, I've talked loads about me. Your turn.”",
              why: "Taking responsibility is the opposite of “nothing is ever my fault”. It's one of the best signs he can grow.",
              tone: "green",
            },
            {
              sign: "He matches your pace",
              looksLike: "Interested, but not in a rush. Says he'd like to see you again, then actually messages with a plan.",
              why: "Clear interest plus a real plan is what steady looks like. It's not playing it cool, and it's not love bombing. It's just honest.",
              tone: "green",
            },
            {
              sign: "You feel like yourself",
              looksLike: "You laughed, you said what you thought, you didn't check every word. You leave feeling more like you, not less.",
              why: "Ury's after-date questions start here: what side of you did he bring out? How you feel about yourself around him matters more than fireworks.",
              tone: "green",
            },
          ],
        },
        {
          kind: "checklist",
          title: "Calm or boring? A quick check",
          items: [
            { label: "I felt relaxed rather than on edge." },
            { label: "I didn't have to guess whether he liked me." },
            { label: "I'm curious about at least one thing about him." },
            {
              label: "I'd happily spend another hour with him.",
              detail: "If you ticked most of these and still feel “meh”, that may be a slow burn. See the date-two rule in Part 6.",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Calm is not boring. Boring is when you're not curious about him at all. Calm is when you're curious and you don't feel anxious. The second one is worth another date.",
        },
      ],
    },
    {
      id: "questions",
      eyebrow: "Part 4",
      title: "Questions that reveal character",
      intro:
        "Light questions that sound like normal date talk, but show you how he treats people, handles problems and owns his mistakes.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "This isn't an interview. Two or three of these, dropped in when the moment's right, will tell you more than an hour of small talk.",
            "Listen less to the answer and more to its shape. Does he give credit to other people? Does he own his part? Does he ask you back?",
            "Levine and Heller suggest something similar: say a little about what you want early on, simply and without pressure, and see how he responds. A man who's interested in your answer is a good sign. A man who makes you feel silly for having one isn't.",
          ],
        },
        {
          kind: "questions",
          title: "12 questions, and what to listen for",
          questions: [
            {
              ask: "What's something you're really into right now?",
              listenFor: "Energy and detail. And whether he turns it around: “What about you?” Good conversation goes both ways.",
            },
            {
              ask: "Who's your closest friend? How did you meet?",
              listenFor: "Long friendships and warmth. A man with no close friends, or only stories of friends who let him down, is worth noting.",
            },
            {
              ask: "What's your family like?",
              listenFor: "Not whether his family is perfect. Whether he can talk about them with some fairness and warmth, even the hard parts.",
            },
            {
              ask: "What's the best job or boss you've had? And the worst?",
              listenFor: "Can he describe a bad boss without contempt? Or does every story end with him as the hero and everyone else as the idiot?",
            },
            {
              ask: "What's something you've changed your mind about in the last few years?",
              listenFor: "Real growth: “I used to think this, now I think that.” A blank, or “I'm usually right”, hints at how he'd handle a disagreement with you.",
            },
            {
              ask: "What does a good Sunday look like for you?",
              listenFor: "What his real life is like. Does it have room for someone else? Does it fit with yours at all?",
            },
            {
              ask: "What are you hoping to find on here?",
              listenFor: "A clear, honest answer, even if it's “not sure yet”. Dodging, or saying exactly what he thinks you want to hear, is worth noting.",
            },
            {
              ask: "How did your last relationship end? (Only if it comes up naturally.)",
              listenFor: "Some ownership. “We grew apart, and I wasn't great at…” is good. “She was crazy” is tiny thing number 3.",
            },
            {
              ask: "What do your friends tease you about?",
              listenFor: "Can he laugh at himself? A bit of humility and self-awareness is a good sign.",
            },
            {
              ask: "What's something you're proud of that isn't work?",
              listenFor: "What he values. Kindness, effort, loyalty and other people tend to show up in good answers.",
            },
            {
              ask: "What do you do when you're stressed?",
              listenFor: "Healthy ways to cope: the gym, friends, a long walk. Watch for “I just get drunk” or anger played as a joke (“I punch walls, ha”).",
            },
            {
              ask: "What made you laugh this week?",
              listenFor: "A sense of humour that isn't at someone else's expense.",
            },
          ],
        },
        {
          kind: "checklist",
          title: "Whatever you ask, notice this",
          items: [
            { label: "Does he ask you questions back?" },
            { label: "Does he listen to the answer, or wait for his turn to talk?" },
            { label: "Does he talk about people who aren't there (exes, bosses, friends) with basic respect?" },
            { label: "Does he ever say “I was wrong” or “that was on me”?" },
            { label: "Do his stories match what he told you in messages?" },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "If a question makes him defensive, don't push. You're not cross-examining him. His reaction is the answer.",
        },
      ],
    },
    {
      id: "scripts",
      eyebrow: "Part 5",
      title: "Word-for-word scripts",
      intro:
        "For the moments your mind goes blank. Short, polite and clear. Say them once. You don't owe anyone a reason.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Three rules help every script land. Say it once, calmly. Don't over-explain: every reason you give is something he can argue with. And silence after you've said it is fine.",
            "De Becker's point about discounting no applies here: someone who keeps negotiating after a clear no is trying to take over the decision. You don't need to win that argument. You've already learned what you needed to know.",
          ],
        },
        {
          kind: "scripts",
          title: "Holding a small boundary",
          scripts: [
            {
              moment: "He keeps touching your arm or leg and you don't want that",
              say: "I'd rather keep things hands-off for now. I'm enjoying talking.",
              ifTheyPush: "Please stop. I've asked once.",
            },
            {
              moment: "He asks something too personal",
              say: "I'll save that one for later. What about you, where's the best place you've lived?",
              ifTheyPush: "I'm not going to answer that one.",
            },
            {
              moment: "He wants your number, socials or address before you're ready",
              say: "Let's keep chatting on the app for now.",
              ifTheyPush: "Not yet. If that's a problem, no worries.",
            },
            {
              moment: "He wants you to drink faster or order shots",
              say: "I'm going at my own pace tonight.",
              ifTheyPush: "I've said I'm good. Let's talk about something else.",
            },
            {
              moment: "He gets on his phone while you're talking",
              say: "Do you need to get that? Happy to wait.",
            },
          ],
        },
        {
          kind: "scripts",
          title: "Slowing the pace",
          scripts: [
            {
              moment: "He's planning date two, date three and a holiday",
              say: "I'm enjoying this. Let's just see how tonight goes.",
              ifTheyPush: "I like to take things slowly. It's not about you.",
            },
            {
              moment: "He says he's “falling for you” on date one",
              say: "That's sweet, but we've only just met. Let's get to know each other first.",
            },
            {
              moment: "He wants to see you every day this week",
              say: "This week's full for me. How about next week?",
              ifTheyPush: "Once a week is my pace for now.",
            },
            {
              moment: "He goes in for a kiss you don't want",
              say: "Not tonight. I had a nice time though.",
              ifTheyPush: "I said not tonight. Goodnight.",
            },
            {
              moment: "He texts all evening after the date and expects instant replies",
              say: "I'm off my phone most evenings, so I'll reply when I can.",
            },
          ],
        },
        {
          kind: "scripts",
          title: "Leaving early, politely",
          scripts: [
            {
              moment: "It's just not a match",
              say: "I've enjoyed meeting you, but I don't think we're a match. I'm going to head off. Take care.",
              ifTheyPush: "I'm going to go now. Goodnight.",
            },
            {
              moment: "You'd rather not explain",
              say: "I'm going to call it a night. Thanks for the drink.",
              ifTheyPush: "I'm heading off now.",
            },
            {
              moment: "You feel uneasy and want to leave safely",
              say: "I'm just going to the bathroom.",
              ifTheyPush: "(Then text your friend, tell staff if you want help, book your ride and leave. You don't have to go back to the table.)",
            },
            {
              moment: "He offers to walk you to your car or home",
              say: "Thanks, I'm fine. My ride's here.",
              ifTheyPush: "No thanks. Goodnight.",
            },
            {
              moment: "He asks “Was it something I said?”",
              say: "No, I'm just ready to go. Take care.",
            },
          ],
        },
        {
          kind: "scripts",
          title: "Saying no to a second date",
          scripts: [
            {
              moment: "By text, after a nice date",
              say: "Thanks again for the other night, I enjoyed chatting. I don't think we're a match, but I wish you all the best.",
              ifTheyPush: "I've made up my mind. Take care.",
            },
            {
              moment: "In person, when he asks at the end",
              say: "Thank you for tonight. I don't think we're a match, but I'm glad we met.",
              ifTheyPush: "I'm sure. Goodnight.",
            },
            {
              moment: "In person, when you'd rather say it later",
              say: "I had a nice time. Let me get home and I'll message you.",
            },
            {
              moment: "He felt off and you want a short, final reply",
              say: "Thanks for meeting up. I'm not interested in another date. All the best.",
              ifTheyPush: "(No more replies needed. You can unmatch, block, or report him on the app.)",
            },
            {
              moment: "He asks for feedback",
              say: "Nothing you did wrong. I just didn't feel it. Good luck out there.",
            },
            {
              moment: "He gets angry or insulting after your no",
              say: "(Say nothing. Screenshot it, then block and report him on the app.)",
            },
          ],
        },
        {
          kind: "scripts",
          title: "When he comes back with “hey stranger”",
          scripts: [
            {
              moment: "He vanished for weeks and now: “hey stranger”",
              say: "Hey. You went quiet for a while there. What's up?",
              ifTheyPush: "(Judge the answer: an honest reason and a real plan, or more vague chat?)",
            },
            {
              moment: "You're interested, but want proof this time",
              say: "Good to hear from you. If you'd like to meet, I'm free Thursday evening.",
              ifTheyPush: "I'm not really a texting pen pal. Let me know if you want to meet up.",
            },
            {
              moment: "You've moved on",
              say: "Hey! I've moved on, but I hope you're well.",
            },
            {
              moment: "He sends late-night “u up?” or “thinking about you” messages",
              say: "If you want to see me, ask me out properly. Daytime's good.",
            },
            {
              moment: "He keeps popping up with likes and one-liners, but never a plan",
              say: "I'm looking for someone who actually wants to meet. Good luck with everything.",
            },
            {
              moment: "You just don't want to reply",
              say: "(Not replying is a complete answer too.)",
            },
          ],
        },
        {
          kind: "text",
          paragraphs: [
            "Why the “hey stranger” scripts matter: scraps of attention with no real plan (a like here, a “hey you” there) are often called breadcrumbing. In a 2020 study of 626 adults, people who'd been breadcrumbed reported lower life satisfaction and felt more helpless and lonely. You're allowed to ask for a plan, or to not reply at all.",
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Copy your favourite three lines into your notes app before a date. Having the words ready is half of using them.",
        },
      ],
    },
    {
      id: "after",
      eyebrow: "Part 6",
      title: "After the date: your 24-hour debrief",
      intro:
        "Before his texts start shaping your memory, check in with your body, compare his words with his actions, and use one simple rule to decide on date two.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Do this within 24 hours, ideally before you reply to him. Five minutes is enough. Be honest. Nobody will read it but you.",
            "Some of these questions build on Logan Ury's after-date checklist, which swaps “was there a spark?” for better questions about how you felt.",
          ],
        },
        {
          kind: "prompt",
          id: "fd-body-check",
          prompt: "Body check: how did my body feel during the date? How does it feel now when I picture seeing him again?",
          hint: "Relaxed, warm, tired, tense, buzzy, a knot in your stomach? Your body often notices things before you have words for them.",
        },
        {
          kind: "prompt",
          id: "fd-words-actions",
          prompt: "Words vs actions: what did he say about himself, and what did he actually do?",
          hint: "He said he's “super chill”. Did he stay chill when the order was wrong? He said he's “looking for something real”. Did he make a real plan?",
        },
        {
          kind: "checklist",
          title: "Words vs actions: 7-point check",
          items: [
            { label: "He was on time, or told me he'd be late." },
            { label: "He accepted my no the first time." },
            { label: "He was polite to staff the whole way through." },
            { label: "He asked me questions and followed up on my answers." },
            { label: "His stories matched what he'd said in messages." },
            { label: "He didn't push to go somewhere private or to drive me." },
            { label: "If he said he'd message, he did, with a clear plan." },
          ],
        },
        {
          kind: "prompt",
          id: "fd-me-around-him",
          prompt: "How did I feel about myself around him?",
          hint: "Smart, funny, relaxed? Or did you catch yourself shrinking, over-explaining or working hard to win him over?",
        },
        {
          kind: "prompt",
          id: "fd-curious",
          prompt: "What am I curious to know more about him?",
          hint: "If the honest answer is “nothing”, that's useful. If it's “a few things”, that's a reason for date two.",
        },
        {
          kind: "prompt",
          id: "fd-tiny-things",
          prompt: "Did any of the 7 tiny things show up? Which ones, and what did he do when I reacted?",
          hint: "Write his exact words if you remember them. Exact words are harder to explain away later.",
        },
        {
          kind: "prompt",
          id: "fd-best-friend",
          prompt: "If my best friend described this date to me, what would I tell her?",
          hint: "Most of us are clearer, and kinder, about a friend's date than our own.",
        },
        {
          kind: "flags",
          title: "The date-two rule",
          flags: [
            {
              sign: "No second date",
              looksLike: "He pushed past a no, tried to get you somewhere private, scared you, or showed contempt to you or the staff. Or you felt unsafe at any point.",
              why: "One of these is enough. You don't need a second example, and being nice the rest of the time doesn't cancel it out.",
              tone: "red",
            },
            {
              sign: "Maybe: one short, daytime date",
              looksLike: "One or two amber signs, like a clumsy joke or a bit too much “we”, but he took it well when you slowed things down.",
              why: "People are awkward on first dates. A short second date in public shows whether it was nerves or a pattern. If the same sign comes back, that's your answer.",
              tone: "amber",
            },
            {
              sign: "Yes to date two",
              looksLike: "You felt safe and like yourself, he respected your answers, and you're curious about him, even without fireworks.",
              why: "In her book, Ury suggests making a second date the default unless you have a real reason not to, because slow-burn connections often don't sparkle at first.",
              tone: "green",
            },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "The rule in one line: safe + respected + curious = yes. Any line crossed = no. Unsure = one short, daytime, public date, then decide.",
        },
        {
          kind: "note",
          tone: "safety",
          text: "If anything on the date felt frightening or happened without your consent, it is not your fault, whatever you drank, wore or said. If you think you were spiked, get medical help and report it as soon as you can, because some drugs leave the body within hours. You can report him to the dating app and to the police. If you're in danger, call 911 (US), 999 (UK) or 112 (EU). For free, confidential support, contact a domestic abuse or sexual assault helpline in your country. You don't need to be sure it “counts” to call.",
        },
      ],
    },
    {
      id: "card",
      eyebrow: "Keep this",
      title: "Your first date card",
      intro: "Screenshot this before you go. The whole kit in one glance.",
      blocks: [
        {
          kind: "card",
          title: "First Date Field Card",
          lines: [
            "Before: 3 non-negotiables. Public place. Own ride. A friend knows where you are.",
            "The big test: what he does with a small no. “Fair enough” = green. A third try = red.",
            "1. He nudges your no.",
            "2. He sprints to “us”.",
            "3. His ex was crazy and nothing is his fault.",
            "4. Sweet to you, cold to the waiter.",
            "5. Compliments with a sting.",
            "6. Favours with a price tag.",
            "7. He tries to get you alone or in his control.",
            "Green: on time, asks follow-ups, takes no easily, kind to staff, owns mistakes, you feel like yourself.",
            "Calm isn't boring. Anxious isn't chemistry.",
            "Say it once: “No thanks, I'm good.” “I'm going to head off now.”",
            "After: safe + respected + curious = date two. Any line crossed = no.",
            "Leave any time. Emergency: 911 US, 999 UK, 112 EU.",
          ],
        },
      ],
    },
  ],
  sources: [
    {
      author: "Gavin de Becker",
      title: "The Gift of Fear: Survival Signals That Protect Us from Violence",
      year: 1997,
      note: "Intuition as information, and the pre-incident indicators used in Part 2: forced teaming, charm, too many details, typecasting, loan sharking, the unsolicited promise and discounting “no”. Summary checked on Wikipedia.",
      url: "https://en.wikipedia.org/wiki/The_Gift_of_Fear",
    },
    {
      author: "Gavin de Becker, interviewed by Jordan Harbinger",
      title: "The Jordan Harbinger Show, episodes 329 and 330 (worksheet)",
      year: 2020,
      note: "Privacy and control as the moments to stay most alert.",
      url: "https://www.jordanharbinger.com/wp-content/uploads/2020/03/Worksheet-for-Gavin-de-Becker-The-Gift-of-Fear-Episodes-329-330.pdf",
    },
    {
      author: "Lundy Bancroft",
      title: "Why Does He Do That? Inside the Minds of Angry and Controlling Men",
      year: 2002,
      note: "Early warning signs: contempt for former partners, nothing is his fault, favours you didn't want, getting serious too quickly, possessiveness, self-centredness, pressure for sex, negative attitudes towards women, acting differently around others, attraction to vulnerability.",
      url: "https://www.penguinrandomhouse.com/books/289845/why-does-he-do-that-by-lundy-bancroft/9780425191651/",
    },
    {
      author: "Amir Levine and Rachel Heller",
      title: "Attached (excerpt: “Get Attached”, Scientific American)",
      year: 2010,
      note: "Secure, anxious and avoidant patterns in dating; stating your needs early and watching how he responds.",
      url: "https://www.scientificamerican.com/article/get-attached/",
    },
    {
      author: "The Gottman Institute",
      title: "Stable Instability in Relationships: An Interview with Amir Levine, Part II",
      note: "Secure relationships feel calm; consistency, availability, reliability, responsiveness and predictability.",
      url: "https://www.gottman.com/blog/stable-instability-relationships-interview-amir-levine-part-ii/",
    },
    {
      author: "The Gottman Institute (John Gottman's research)",
      title: "The Four Horsemen: Criticism, Contempt, Defensiveness and Stonewalling",
      note: "Contempt (mocking, eye-rolling, sneering) as the strongest single predictor of divorce.",
      url: "https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/",
    },
    {
      author: "The Gottman Institute (John Gottman's research)",
      title: "Turn Toward Instead of Away",
      note: "Bids for connection; couples who stayed married turned toward bids 86% of the time, couples who divorced 33%.",
      url: "https://www.gottman.com/blog/turn-toward-instead-of-away/",
    },
    {
      author: "Strutzenberg, C. C., Wiersma-Mosley, J. D., Jozkowski, K. N. and Becnel, J. N.",
      title: "Love-bombing: A Narcissistic Approach to Relationship Formation (Discovery, 18(1), 81-89)",
      year: 2017,
      note: "First empirical study of love bombing; 484 students aged 18 to 30. Linked to narcissistic traits and lower self-esteem.",
      url: "https://scholarworks.uark.edu/discoverymag/vol18/iss1/14/",
    },
    {
      author: "Back, M. D., Schmukle, S. C. and Egloff, B.",
      title: "Why Are Narcissists So Charming at First Sight? (Journal of Personality and Social Psychology, 98(1))",
      year: 2010,
      note: "Self-centred, entitled people were liked more at first meeting, through flashier looks, charming expressions and humour.",
      url: "https://pubmed.ncbi.nlm.nih.gov/20053038/",
    },
    {
      author: "Paulhus, D. L. (summarised by Scott Barry Kaufman, Scientific American)",
      title: "Interpersonal and Intrapsychic Adaptiveness of Trait Self-Enhancement: A Mixed Blessing? (JPSP, 74)",
      year: 1998,
      note: "Student groups over seven weeks: self-enhancers liked at first, seen as arrogant and less warm by week seven.",
      url: "https://www.scientificamerican.com/blog/beautiful-minds/why-do-narcissists-lose-popularity-over-time/",
    },
    {
      author: "Jonason, P. K., Li, N. P., Webster, G. D. and Schmitt, D. P.",
      title: "The Dark Triad: Facilitating a Short-Term Mating Strategy in Men (European Journal of Personality)",
      year: 2009,
      note: "Dark Triad traits linked to short-term, not long-term, mating, more strongly in men.",
      url: "https://researchers.westernsydney.edu.au/en/publications/the-dark-triad-facilitating-a-short-term-mating-strategy-in-men/",
    },
    {
      author: "Wood, D., Harms, P. and Vazire, S.",
      title: "Perceiver Effects as Projective Tests: What Your Perceptions of Others Say About You (JPSP)",
      year: 2010,
      note: "Describing others negatively went with higher narcissism and antisocial traits; describing them positively with kindness and stability.",
      url: "https://www.sciencedaily.com/releases/2010/08/100802165441.htm",
    },
    {
      author: "Huang, K., Yeomans, M., Brooks, A. W., Minson, J. and Gino, F.",
      title: "It Doesn't Hurt to Ask: Question-Asking Increases Liking (JPSP)",
      year: 2017,
      note: "People who ask more follow-up questions are liked more, including in speed dating.",
      url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking",
    },
    {
      author: "Navarro, R., Larrañaga, E., Yubero, S. and Víllora, B.",
      title: "Psychological Correlates of Ghosting and Breadcrumbing Experiences: A Preliminary Study among Adults (IJERPH, 17(3))",
      year: 2020,
      note: "626 adults; breadcrumbing linked to lower life satisfaction and more helplessness and loneliness.",
      url: "https://pubmed.ncbi.nlm.nih.gov/32050561/",
    },
    {
      author: "Logan Ury",
      title: "How to Not Die Alone: The Surprising Science That Will Help You Find Love",
      year: 2021,
      note: "The spark myth, the slow burn, and making a second date the default (as Ury describes the chapter on The Knowledge Project podcast).",
      url: "https://fs.blog/knowledge-project-podcast/logan-ury/",
    },
    {
      author: "Logan Ury, The Gottman Institute",
      title: "Go for the Life Partner, Not the Prom Date",
      note: "What matters less than we think (looks, hobbies) and more (kindness, loyalty, emotional stability, growth mindset).",
      url: "https://www.gottman.com/blog/go-for-the-life-partner-not-the-prom-date",
    },
    {
      author: "Logan Ury, interviewed by Brett McKay",
      title: "A Playbook for Modern Dating (The Art of Manliness podcast #778)",
      year: 2022,
      note: "The spark can grow over time, and some charismatic people give it to many people.",
      url: "https://www.artofmanliness.com/people/relationships/a-playbook-for-modern-dating-podcast",
    },
    {
      author: "The Attachment Project",
      title: "Post Date 8: Questions You Should Ask Yourself After a Date",
      note: "Ury's after-date questions (how your body felt, whether you felt heard, what side of you he brought out), adapted in Part 6.",
      url: "https://www.attachmentproject.com/blog/post-date-8-questions-you-should-ask-yourself/",
    },
    {
      author: "The Attachment Project",
      title: "Future Faking in Relationships: The Psychology of Empty Promises",
      note: "Telling big future talk apart from real interest: words alone vs plans that happen.",
      url: "https://www.attachmentproject.com/psychology/future-faking",
    },
    {
      author: "RAINN (reported by WDIV ClickOnDetroit)",
      title: "RAINN shares tips for staying safe while dating online, meeting someone for the first time",
      year: 2022,
      note: "Keep chat on the app, protect personal details, meet in public, own transport, tell a friend, leave whenever you want, it's never your fault.",
      url: "https://www.clickondetroit.com/news/local/2022/05/30/rainn-shares-tips-for-staying-safe-while-dating-online-meeting-someone-for-the-first-time",
    },
    {
      author: "Victoria Police",
      title: "Safety tips when meeting someone from online",
      note: "Busy public places, daylight, sharing your location with friends.",
      url: "https://www.police.vic.gov.au/safety-tips-when-meeting-someone-from-online",
    },
    {
      author: "GOV.UK (Home Office)",
      title: "Spiking: advice and support",
      note: "Signs of spiking, getting medical help, reporting early.",
      url: "https://www.gov.uk/guidance/spiking-advice-and-support",
    },
    {
      author: "Ask for Angela",
      title: "Frequently asked questions",
      note: "How to ask venue staff for discreet help.",
      url: "https://www.askforangela.co.uk/faqs",
    },
    {
      author: "National Centre for Domestic Violence (drawing on Pat Craven's Freedom Programme)",
      title: "Spot the warning signs of an abusive partner",
      note: "Early signs that can look romantic, put-down humour and backhanded compliments, insisting on driving, signs coming in clusters.",
      url: "https://www.ncdv.org.uk/news/spot-the-warning-signs-of-an-abusive-partner/",
    },
    {
      author: "NO MORE (Sarah Stewart)",
      title: "Early warning signs of abuse",
      note: "Love bombing, disrespecting others including exes, blaming everyone else, pushing boundaries.",
      url: "https://nomore.org/early-warning-signs-of-abuse/",
    },
    {
      author: "The National Domestic Violence Hotline (US)",
      title: "Warning signs of abuse",
      note: "Pressure around sex, drugs or alcohol; even one or two behaviours can be a warning sign.",
      url: "https://www.thehotline.org/identify-abuse/domestic-abuse-warning-signs/",
    },
  ],
};
