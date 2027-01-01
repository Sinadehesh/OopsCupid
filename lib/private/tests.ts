import type { PrivateTest, PrivateTestSlug } from "./types";

/**
 * The free checks of OopsCupid Private. Public: questions, scoring,
 * bands, free tips and the free first exercise all ship to the browser.
 * Nothing here may come from a kit (lib/private/kits/* is paid and server
 * only). Option order matters: the kits' notes and contradiction rules refer
 * to options by their position (tests/funnel/private.test.ts checks them).
 */

const PRIVACY_FAQ = {
  q: "Where do my answers go?",
  a: "Nowhere. They're kept in this browser so your result, and your kit if you buy it, can use them. No name, no email, no account, and nothing about your answers is sent to us.",
};

export const COUPLES_CHECK: PrivateTest = {
  slug: "couples-alignment-check",
  kit: "couples-offsite",
  name: "The Couples Alignment Check",
  situation: "We sold the company, or one of us stepped back, and something between us feels different.",
  h1: "After the exit: are you two still on the same page?",
  dek: "A private 3-minute check for couples after a company sale, a big promotion, retirement or sudden money. Five areas, a free result, and where to start.",
  metaTitle: "Couples Alignment Check: after an exit, a promotion or sudden money",
  metaDescription:
    "A free, private 3-minute check for couples after a company sale, a big promotion, retirement or an inheritance. See where you're in step and where you've drifted, with research-informed next steps.",
  questions: [
    {
      id: "c0",
      prompt: "What changed most recently?",
      options: [
        { label: "One of us sold a company or had a big payout", score: 0 },
        { label: "A big promotion or a much bigger role", score: 0 },
        { label: "One of us stepped back from work or retired", score: 0 },
        { label: "An inheritance or other sudden money", score: 0 },
        { label: "Nothing sudden: it crept up on us", score: 0 },
      ],
    },
    {
      id: "c1",
      area: "identity",
      prompt: "When someone asks \"So what do you do now?\", how does it land in your house?",
      options: [
        { label: "Fine. We both have an answer we're happy with.", score: 3 },
        { label: "One of us still answers with the old title.", score: 2 },
        { label: "One of us dodges it or jokes it away.", score: 1 },
        { label: "It stings, and we both notice.", score: 0 },
      ],
    },
    {
      id: "c2",
      area: "identity",
      prompt: "How would you describe the one whose working life changed most, these days?",
      options: [
        { label: "Busy with something that clearly matters to them", score: 3 },
        { label: "Still working out what's next, and talking it through with me", score: 2 },
        { label: "Restless: starting lots, finishing little", score: 1 },
        { label: "Fine on the surface, flat underneath", score: 0 },
      ],
    },
    {
      id: "c3",
      area: "money",
      prompt: "Big money decisions (a house, an investment, helping family) get made...",
      options: [
        { label: "Together, with the numbers on the table", score: 3 },
        { label: "Together in theory, but one of us usually decides", score: 1 },
        { label: "By an adviser, and we both just sign", score: 1 },
        { label: "By whoever earned it", score: 0 },
      ],
    },
    {
      id: "c4",
      area: "money",
      prompt: "If you each wrote down what the money is for, how close would your lists be?",
      options: [
        { label: "Very close. We've talked about it.", score: 3 },
        { label: "Close, but we've never actually said it out loud", score: 2 },
        { label: "Different, and it causes friction", score: 1 },
        { label: "I honestly don't know what my partner would write", score: 0 },
      ],
    },
    {
      id: "c5",
      area: "money",
      prompt: "Does either of you ever feel the money gives the other more say?",
      options: [
        { label: "No, it doesn't come up", score: 3 },
        { label: "Sometimes, and we can talk about it", score: 2 },
        { label: "One of us jokes about it, and the joke has an edge", score: 1 },
        { label: "Yes, and it isn't said out loud", score: 0 },
      ],
    },
    {
      id: "c6",
      area: "time",
      prompt: "A typical weekday now looks like...",
      options: [
        { label: "A rhythm we've both chosen", score: 3 },
        { label: "We're together far more than before, and it's a lot", score: 1 },
        { label: "We share a house but live on separate schedules", score: 1 },
        { label: "One of us is busier than ever, the other has empty hours", score: 0 },
      ],
    },
    {
      id: "c7",
      area: "time",
      prompt: "When did you last spend a full day together with nothing planned for anyone else?",
      options: [
        { label: "In the last month, and it was good", score: 3 },
        { label: "In the last month, but it felt like hard work", score: 1 },
        { label: "Months ago", score: 1 },
        { label: "I can't remember", score: 0 },
      ],
    },
    {
      id: "c8",
      area: "closeness",
      prompt: "When you share something small (\"Look at this\", \"Guess who called\"), your partner usually...",
      options: [
        { label: "Turns towards it: looks, asks, laughs", score: 3 },
        { label: "Asks a question back, most of the time", score: 2 },
        { label: "Half-listens while doing something else", score: 1 },
        { label: "Seems irritated by the interruption", score: 0 },
      ],
    },
    {
      id: "c9",
      area: "closeness",
      prompt: "How well do you know what's worrying your partner this month?",
      options: [
        { label: "Well. I could name it now.", score: 3 },
        { label: "I could make a good guess.", score: 2 },
        { label: "Less well than I did a few years ago.", score: 1 },
        { label: "Not well. We don't talk about that kind of thing.", score: 0 },
      ],
    },
    {
      id: "c10",
      area: "closeness",
      prompt: "Since the change, physical affection and sex have...",
      options: [
        { label: "Stayed good, or got better", score: 3 },
        { label: "Dropped a bit, and we both know why", score: 2 },
        { label: "Become something one of us wants more than the other", score: 1 },
        { label: "Dropped, and we don't talk about it", score: 0 },
      ],
    },
    {
      id: "c11",
      area: "future",
      prompt: "Ask you both \"Where will we be in five years?\" Your answers would...",
      options: [
        { label: "Match, give or take", score: 3 },
        { label: "Overlap in places", score: 2 },
        { label: "Surprise each other", score: 1 },
        { label: "Start an argument", score: 0 },
      ],
    },
    {
      id: "c12",
      area: "future",
      prompt: "\"What's the next chapter for us?\" is, in your house...",
      options: [
        { label: "Something we talk about often, and enjoy", score: 3 },
        { label: "Something we keep meaning to discuss", score: 2 },
        { label: "Something one of us raises and the other avoids", score: 1 },
        { label: "Off limits", score: 0 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what would you most like to be different between you a year from now?",
    hint: "Optional. It stays in this browser, and your kit will quote it back to you.",
  },
  areas: [
    {
      id: "identity",
      name: "Who you each are now",
      tip: "After a sale or a big change of role, the person whose work changed often loses the structure, status and daily meaning the work supplied, and the partner loses a version of them too. Stephen Goldbart and Joan DiFuria, who coined the term sudden wealth syndrome, describe identity confusion, guilt and isolation as common after a windfall, even a welcome one. Tonight, ask each other one question and only listen: \"What do you miss about how things were, and what don't you miss at all?\"",
    },
    {
      id: "money",
      name: "Money and say",
      tip: "In a study of more than 4,500 American couples, disagreements about money predicted divorce more strongly than disagreements about chores, sex, time together or in-laws (Dew, Britt and Huston, 2012). The fight is rarely about the sum. It's about say: who decides, and whether the other one feels like a guest in the decision. Start with one sentence each, written separately: \"The money is for...\" Then compare.",
    },
    {
      id: "time",
      name: "Time and the calendar",
      tip: "A Cornell study of couples moving into retirement found the most marital conflict when one partner had stopped working and the other hadn't, and that things improved once both settled into the new pattern (Moen, Kim and Hofmeister, 2001). An exit or a sabbatical creates the same mismatch: one of you has empty days, the other has none. Agree two fixed anchors this week, one together and one apart, and protect both.",
    },
    {
      id: "closeness",
      name: "Closeness",
      tip: "John Gottman followed newlyweds for six years. Couples who stayed together had turned towards each other's small bids for attention about 86 percent of the time; couples who later divorced, about 33 percent. Busy, rich or retired, the mechanism is the same: small moments, answered or missed. For the next three days, notice every \"Look at this\" and turn towards it, even briefly.",
    },
    {
      id: "future",
      name: "The next chapter",
      tip: "Gottman's research also found that most recurring conflicts between partners are perpetual: they come from lasting differences and are managed rather than solved. A vague future makes every difference feel like a threat. Sketch your own five-year picture separately (where you live, what fills a Tuesday, who you see), then swap. Look for the overlap before you argue about the gaps.",
    },
  ],
  bands: [
    {
      id: "aligned",
      min: 0.75,
      title: "In step",
      summary:
        "The change hasn't pulled you apart. You still talk, you still decide together, and you mostly want the same next chapter. That's worth protecting on purpose, because drift after a big change tends to start in the areas that are working, while nobody is watching them.",
      offer: "Protect what's working: a weekend that keeps you in step, and a rhythm for afterwards.",
    },
    {
      id: "drifting",
      min: 0.45,
      title: "Drifting in places",
      summary:
        "Most of it works. A couple of areas have moved apart since the change, and they're probably the ones nobody puts in the diary. This is the most common pattern after a big change, and the easiest to fix while it's small.",
      offer: "Fix the drift while it's small: a weekend built around the areas your answers flagged.",
    },
    {
      id: "apart",
      min: 0,
      title: "Out of step",
      summary:
        "Right now you're running on different maps: different days, different ideas about the money, maybe a different picture of the next five years. That's common after a sale, a promotion or a payout, and it's fixable. Waiting it out tends to make it harder, not easier.",
      offer: "Get back on the same map: a structured weekend that starts where your answers say you're furthest apart.",
    },
  ],
  tonight: {
    title: "Try this tonight: the 15-minute check-in",
    steps: [
      "Sit somewhere with no screens and set a timer for 15 minutes.",
      "Each of you names one thing the other did this week that you appreciated. Be specific.",
      "Each answers: \"What's taking up most of my head right now?\" The other only asks questions. No advice.",
      "Each says one thing that would help them feel close this week. Agree on one each.",
    ],
    source: "Adapted from the Gottman Institute's weekly State of the Union meeting.",
  },
  faq: [
    {
      q: "Who is this check for?",
      a: "Couples after a company sale, a big promotion, early retirement, an inheritance or any sudden change in money or work. It works whether the change happened to one of you or to both.",
    },
    {
      q: "Is this therapy or a diagnosis?",
      a: "No. It's a structured self-check that draws on published couples research. It can't diagnose anything. If either of you feels unsafe, or the conflict is serious, a qualified couples therapist is the right next step.",
    },
    {
      q: "Should we both take it?",
      a: "Yes, separately, each on your own phone, then compare. The differences between your two results are often more useful than either one.",
    },
    PRIVACY_FAQ,
  ],
  drawsOn: [
    "John Gottman's research on bids for connection, love maps and perpetual problems (The Seven Principles for Making Marriage Work, with Nan Silver).",
    "Dew, Britt and Huston (2012), \"Examining the relationship between financial issues and divorce\", Family Relations.",
    "Moen, Kim and Hofmeister (2001), \"Couples' work/retirement transitions, gender, and marital quality\", Social Psychology Quarterly.",
    "Stephen Goldbart and Joan DiFuria (Money, Meaning & Choices Institute) on sudden wealth.",
    "The Gottman Institute's weekly State of the Union meeting.",
  ],
  essays: ["life-after-selling-your-company-marriage", "when-one-partner-earns-far-more"],
  sendToPartner: true,
};

export const DATING_CHECK: PrivateTest = {
  slug: "dating-privacy-check",
  kit: "private-dating",
  name: "The Dating Exposure Check",
  situation: "I don't want a date to know my net worth before they know me.",
  h1: "How much can a date find out about your money?",
  dek: "A private 3-minute check for people dating with something to protect: what a match can find, how well you check they're real, and how fast your money enters the story.",
  metaTitle: "Dating Exposure Check: privacy and safety when you date with money",
  metaDescription:
    "A free, private 3-minute check for founders, executives and anyone dating with wealth: what a match can find about you, how well you verify them, and how fast you share. Your answers stay on your device.",
  questions: [
    {
      id: "d0",
      prompt: "Where do you meet people?",
      options: [
        { label: "Dating apps, mostly", score: 0 },
        { label: "Through friends and introductions", score: 0 },
        { label: "A matchmaker or a private service", score: 0 },
        { label: "I'm newly single and haven't started yet", score: 0 },
      ],
    },
    {
      id: "d1",
      area: "exposure",
      prompt: "If a match typed your full name into Google, the first page would show...",
      options: [
        { label: "Nothing that says much about my money", score: 3 },
        { label: "My job title and employer", score: 2 },
        { label: "My company, press coverage or a deal I was part of", score: 1 },
        { label: "I've never checked", score: 0 },
      ],
    },
    {
      id: "d2",
      area: "exposure",
      prompt: "Could someone work out your name from your dating photos?",
      options: [
        { label: "No, they aren't used anywhere else", score: 3 },
        { label: "Possibly: one is on a public social account", score: 2 },
        { label: "I don't know", score: 1 },
        { label: "Yes, they match my LinkedIn or press photos", score: 0 },
      ],
    },
    {
      id: "d3",
      area: "exposure",
      prompt: "What do your photos and profile show about how you live?",
      options: [
        { label: "Very little: me, my face, what I enjoy", score: 3 },
        { label: "A few hints: travel, a nice setting", score: 2 },
        { label: "I've been told it reads as wealthy", score: 1 },
        { label: "Quite a lot: the house, the car, the boat, the trips", score: 0 },
      ],
    },
    {
      id: "d4",
      area: "verify",
      prompt: "Before meeting someone from an app or an introduction, you usually...",
      options: [
        { label: "Have a short video call first", score: 3 },
        { label: "Swap messages and have a phone call", score: 2 },
        { label: "Just meet, if the chat feels right", score: 1 },
        { label: "Meet quickly. Checking feels unromantic.", score: 0 },
      ],
    },
    {
      id: "d5",
      area: "verify",
      prompt: "Have you ever run a match's photo through a reverse image search?",
      options: [
        { label: "Yes, it's a habit", score: 3 },
        { label: "Once or twice", score: 2 },
        { label: "No, but I'd know how", score: 1 },
        { label: "No, and I wouldn't know how", score: 0 },
      ],
    },
    {
      id: "d6",
      area: "verify",
      prompt: "A match you haven't met yet says they're stuck abroad and asks for help with a fee. You...",
      options: [
        { label: "End it and report the profile", score: 3 },
        { label: "Ask questions, then decide", score: 1 },
        { label: "Help, if the amount is small", score: 0 },
        { label: "It depends how long we've been talking", score: 0 },
      ],
    },
    {
      id: "d7",
      area: "pace",
      prompt: "When does your net worth, or the size of your business, usually come up?",
      options: [
        { label: "Not until there's real trust, months in", score: 3 },
        { label: "When they ask what I do: it's hard to hide", score: 2 },
        { label: "Early: it tends to come out on first dates", score: 1 },
        { label: "My profile makes it obvious before we even talk", score: 0 },
      ],
    },
    {
      id: "d8",
      area: "boundaries",
      prompt: "Where do first dates usually happen?",
      options: [
        { label: "Somewhere public and ordinary that I can leave easily", score: 3 },
        { label: "A place I like where the staff know me", score: 2 },
        { label: "Somewhere impressive: it's part of the fun", score: 1 },
        { label: "My place or theirs", score: 0 },
      ],
    },
    {
      id: "d9",
      area: "signals",
      prompt: "On recent dates, how did the bill go?",
      options: [
        { label: "Easily: we took turns, or one of us offered and it was fine", score: 3 },
        { label: "I paid, and they thanked me warmly", score: 2 },
        { label: "I paid, and it seemed expected", score: 0 },
        { label: "I paid, and a request followed later (a favour, a gift, a loan)", score: 0 },
      ],
    },
    {
      id: "d10",
      area: "signals",
      prompt: "Early on, what do your matches ask about most?",
      options: [
        { label: "Me: what I think, what I care about", score: 3 },
        { label: "A mix of me and my work", score: 2 },
        { label: "My work, my company, where I live", score: 1 },
        { label: "Holidays, the house, what I own", score: 0 },
      ],
    },
    {
      id: "d11",
      area: "signals",
      prompt: "When you set a limit (not ready to introduce your children, or to travel together yet), they...",
      options: [
        { label: "Take it in their stride", score: 3 },
        { label: "Ask why, then accept it", score: 2 },
        { label: "Joke about it, then go along", score: 1 },
        { label: "Push, then go quiet", score: 0 },
      ],
    },
    {
      id: "d12",
      area: "boundaries",
      prompt: "When you meet someone new, who knows where you are?",
      options: [
        { label: "A friend or my assistant, always", score: 3 },
        { label: "My driver or security, and that's enough", score: 2 },
        { label: "Sometimes I tell someone", score: 2 },
        { label: "No one. I'm a grown-up.", score: 0 },
      ],
    },
    {
      id: "d13",
      area: "pace",
      prompt: "How quickly do you share personal things (a divorce, your children, your health)?",
      options: [
        { label: "Gradually, as they share too", score: 3 },
        { label: "Slowly: I keep most of it back for a long time", score: 2 },
        { label: "Quickly: I'm an open book", score: 1 },
        { label: "It depends how much they seem to like me", score: 1 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what worries you most about dating right now?",
    hint: "Optional. It stays in this browser, and your kit will quote it back to you.",
  },
  areas: [
    {
      id: "exposure",
      name: "What a match can find",
      tip: "People with money are often easier to find than they think: a company name on a profile, a press photo reused on an app, or a house in the background of a picture is often enough. Spend ten minutes tonight: search your full name with your city in a private browser window, then run your main dating photo through a reverse image search such as Google Lens or TinEye. Whatever comes up, a curious match can find too.",
    },
    {
      id: "verify",
      name: "Checking they're real",
      tip: "The US Federal Trade Commission's advice is blunt: never send money or gifts to someone you haven't met in person, and only scammers insist on gift cards, cryptocurrency, wire transfers or a payment app. A five-minute video call before a first meeting is still worth asking for, and someone who keeps refusing one is telling you something. It isn't proof, though: faces and voices can now be faked live. So check one thing about them that doesn't come from them, such as a staff page or a friend in common.",
    },
    {
      id: "pace",
      name: "Pacing what you share",
      tip: "Social penetration theory (Altman and Taylor, 1973) describes closeness growing layer by layer, as two people disclose more, gradually and in turn. When your money shows up before the rest of you, the relationship skips layers, and you lose the chance to see who someone is before they know what you have. Decide in advance what you'll say about your work on a first date, and practise the sentence.",
    },
    {
      id: "signals",
      name: "Reading interest",
      tip: "Psychologists Margaret Clark and Judson Mills distinguished communal relationships, where people give because they care, from exchange relationships, where people keep score. You can't test someone into revealing which they are, and you shouldn't try. Watch instead: do they ask about you, offer in their own way, and take a \"not yet\" without sulking?",
    },
    {
      id: "boundaries",
      name: "Boundaries and safety",
      tip: "The basics protect everyone, and they matter more when you're a target: meet somewhere public that you can leave easily, arrange your own transport, keep your home address to yourself until you know someone, and let one person know where you are. None of this is unromantic. It's what lets you relax enough to enjoy the date.",
    },
  ],
  bands: [
    {
      id: "protected",
      min: 0.75,
      title: "Well protected",
      summary:
        "You date openly but carefully. A match would struggle to work out your net worth before you chose to share it, and your checks are habits, not luck. A few small gaps remain, and they're quick to close.",
      offer: "Close the last gaps and keep your guard light: a protocol you set once and then stop thinking about.",
    },
    {
      id: "partly",
      min: 0.45,
      title: "Partly exposed",
      summary:
        "A curious match could learn more about your money than you'd choose to tell, and some of your safety checks happen only when you remember them. None of this is unusual, and one evening is enough to close the biggest gaps.",
      offer: "Close the gaps in an evening: a privacy sweep, a verification routine and a plan for what to share, and when.",
    },
    {
      id: "open",
      min: 0,
      title: "Wide open",
      summary:
        "Right now a match could probably find your company, your home or your net worth before your first coffee, and you'd have little way to tell a real person from a practised one. That's not a judgement: most people never had a reason to think about it. Now you do.",
      offer: "Take back control of what's known about you: start with the 30-minute sweep, then set your rules.",
    },
  ],
  tonight: {
    title: "Try this tonight: the 10-minute search",
    steps: [
      "Open a private browser window, so your own history doesn't shape the results.",
      "Search your full name, then your name with your city, then your name with your company.",
      "Upload your main dating photo to a reverse image search (Google Lens or TinEye) and see where else it appears.",
      "Write down anything that reveals your wealth, your home or your workplace. That list is the start of your privacy sweep.",
    ],
  },
  faq: [
    {
      q: "Who is this check for?",
      a: "Anyone dating with money to protect: founders, executives, people after a business sale, an inheritance or a large settlement, and people in the public eye. Men and women, on apps, through friends or with a matchmaker.",
    },
    {
      q: "Is this about catching gold-diggers?",
      a: "No. It's about privacy and safety: what's findable about you, how to check someone is real, and how to pace what you share. Most people you meet are exactly who they say they are; good habits make it easier to relax with them.",
    },
    {
      q: "Is it legal to look into a date?",
      a: "Searching public information yourself is normal. Hiring investigators or buying background reports is a different matter and is restricted in many countries, especially under European data protection law. Everything here is a check you can do yourself, openly.",
    },
    PRIVACY_FAQ,
  ],
  drawsOn: [
    "US Federal Trade Commission guidance on romance scams.",
    "Altman and Taylor (1973), Social Penetration: The Development of Interpersonal Relationships.",
    "Clark and Mills (1979), \"Interpersonal attraction in exchange and communal relationships\", Journal of Personality and Social Psychology.",
    "California's Delete Request and Opt-out Platform (CalPrivacy) and the GDPR right to erasure.",
  ],
  essays: ["dating-with-money-how-much-to-share", "dating-app-privacy-when-you-have-money"],
  solo: true,
};

export const SECOND_MARRIAGE_CHECK: PrivateTest = {
  slug: "second-marriage-money-check",
  kit: "second-marriage",
  name: "The Second Marriage Readiness Check",
  situation: "We're marrying again, and nobody wants to be the one who brings up the prenup.",
  h1: "Marrying again: are you ready to talk to the lawyers?",
  dek: "A private 3-minute check for couples remarrying with children, a home, a business or an inheritance to think about. Five areas, a free result, and what to sort out first.",
  metaTitle: "Second Marriage Readiness Check: money, children and the prenup talk",
  metaDescription:
    "A free, private 3-minute check for couples marrying again: the full financial picture, the children and inheritance, the home, the paperwork and the prenup conversation. Your answers stay on your device.",
  questions: [
    {
      id: "m0",
      prompt: "Where are you two?",
      options: [
        { label: "Engaged, with a date set", score: 0 },
        { label: "Planning to marry, no date yet", score: 0 },
        { label: "Moving in for good, not marrying (for now)", score: 0 },
        { label: "Already married again, and never sorted this out", score: 0 },
      ],
    },
    {
      id: "m0b",
      prompt: "Children from before?",
      options: [
        { label: "I have children", score: 0 },
        { label: "My partner has children", score: 0 },
        { label: "We both do", score: 0 },
        { label: "Neither of us", score: 0 },
      ],
    },
    {
      id: "m1",
      area: "disclosure",
      prompt: "Has each of you seen the other's full financial picture: assets, debts, income, what you owe former partners?",
      options: [
        { label: "Yes, both ways, on paper", score: 3 },
        { label: "Roughly, in conversation", score: 2 },
        { label: "One of us has, the other hasn't", score: 1 },
        { label: "Not yet", score: 0 },
      ],
    },
    {
      id: "m2",
      area: "disclosure",
      prompt: "Is there anything about your money you'd rather your partner didn't know?",
      options: [
        { label: "No", score: 3 },
        { label: "Small things I'll get round to", score: 2 },
        { label: "I'm not sure what's worth mentioning", score: 1 },
        { label: "Yes, something significant", score: 0 },
      ],
    },
    {
      id: "m3",
      area: "children",
      prompt: "Do the children (yours, theirs or both) know what you each plan to leave them?",
      options: [
        { label: "Yes, we've talked about it plainly", score: 3 },
        { label: "They know the broad intention, not the detail", score: 2 },
        { label: "No, we've never discussed it", score: 1 },
        { label: "It's already a sore subject", score: 0 },
        { label: "No children involved", score: 0, na: true },
      ],
    },
    {
      id: "m4",
      area: "home",
      prompt: "If one of you died first, what would happen to the home you'll share?",
      options: [
        { label: "We've decided, and it's in writing", score: 3 },
        { label: "We've decided, but it isn't written down", score: 1 },
        { label: "I assume a will covers it", score: 1 },
        { label: "We haven't discussed it", score: 0 },
      ],
    },
    {
      id: "m5",
      area: "children",
      prompt: "How do the adult children feel about the marriage?",
      options: [
        { label: "Happy for us", score: 3 },
        { label: "Polite, but guarded", score: 2 },
        { label: "Worried, and some of it is about money", score: 1 },
        { label: "Openly against it", score: 0 },
        { label: "No adult children involved", score: 0, na: true },
      ],
    },
    {
      id: "m6",
      area: "home",
      prompt: "Whose name will the home be in, and have you agreed it?",
      options: [
        { label: "We've agreed, and the paperwork matches", score: 3 },
        { label: "We've agreed, but the paperwork is still to do", score: 2 },
        { label: "It's one person's, and we haven't really discussed it", score: 1 },
        { label: "It's a touchy subject", score: 0 },
      ],
    },
    {
      id: "m7",
      area: "home",
      prompt: "What you each bring (a business, savings, an inheritance) will be...",
      options: [
        { label: "Kept separate or shared, exactly as we've agreed", score: 3 },
        { label: "Shared. We haven't really thought about it.", score: 1 },
        { label: "Kept separate, we assume, but we haven't checked how the law sees it", score: 1 },
        { label: "Something we disagree about", score: 0 },
      ],
    },
    {
      id: "m8",
      area: "legal",
      prompt: "Your will and beneficiary forms (pensions, life insurance, retirement accounts) were last updated...",
      options: [
        { label: "Since we got together, with this marriage in mind", score: 3 },
        { label: "After my divorce or loss, but not since", score: 1 },
        { label: "Before my divorce or loss", score: 0 },
        { label: "I'm not sure", score: 0 },
      ],
    },
    {
      id: "m9",
      area: "legal",
      prompt: "Will you each have your own lawyer for any agreement?",
      options: [
        { label: "Yes, separate lawyers", score: 3 },
        { label: "Not yet, but we will", score: 2 },
        { label: "We're not planning an agreement", score: 1 },
        { label: "We'll share one to keep it simple", score: 0 },
      ],
    },
    {
      id: "m10",
      area: "legal",
      prompt: "How long before the wedding will you sign anything?",
      options: [
        { label: "Months before", score: 3 },
        { label: "A few weeks before", score: 2 },
        { label: "We haven't thought about timing", score: 1 },
        { label: "The week of the wedding", score: 0 },
        { label: "We're not marrying", score: 0, na: true },
      ],
    },
    {
      id: "m11",
      area: "talk",
      prompt: "When one of you mentions a prenup or the will, the mood...",
      options: [
        { label: "Stays calm. We can talk about it.", score: 3 },
        { label: "Gets a bit tense, but we get through it", score: 2 },
        { label: "Nobody has mentioned it yet", score: 1 },
        { label: "Turns cold, and we drop it", score: 0 },
      ],
    },
    {
      id: "m12",
      area: "talk",
      prompt: "If your partner asked for a prenup tomorrow, you'd feel...",
      options: [
        { label: "Fine. It's sensible.", score: 3 },
        { label: "A bit hurt, but I'd understand", score: 2 },
        { label: "Mistrusted", score: 1 },
        { label: "Like the marriage was off to a bad start", score: 0 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what do you most want to protect, and for whom?",
    hint: "Optional. It stays in this browser, and your kit will quote it back to you.",
  },
  areas: [
    {
      id: "disclosure",
      name: "The full picture",
      tip: "Courts in many places look hard at whether both people knew the other's full financial picture before signing. In England and Wales, the Supreme Court said in Radmacher v Granatino (2010) that an agreement can carry decisive weight, but a material lack of disclosure or advice weakens it. Before any lawyer, each of you writes one page: what you own, what you owe and what you expect. Then swap.",
    },
    {
      id: "children",
      name: "The children",
      tip: "Stepfamily psychologist Patricia Papernow describes children caught in loyalty binds, and stepparents stuck as outsiders, as core challenges for stepfamilies. With adult children, inheritance is often where those binds surface. Most worry less once they hear the plan plainly from their own parent. Agree with your partner who tells which children what, then tell your own.",
    },
    {
      id: "home",
      name: "The home and what you each bring",
      tip: "The home is where good intentions collide: one of you owns it, the other will live there, and both sets of children assume something about its future. Decide three things together: whose name it's in, who pays for what, and what happens to it, and to the person living in it, if the owner dies first.",
    },
    {
      id: "legal",
      name: "The paperwork",
      tip: "Old paperwork quietly overrides new intentions. In the US, beneficiary forms on pensions and life insurance usually beat what a will says; in England and Wales, marriage cancels a will made beforehand unless it was written with that marriage in mind. Before you meet the lawyers, list every will, pension, policy and account, and when each was last updated.",
    },
    {
      id: "talk",
      name: "Talking about it",
      tip: "Gottman's research found that the way a difficult conversation starts largely predicts how it ends: a harsh start rarely recovers. Raising a prenup is no different. Start with what you want for the marriage, not what you're protecting from it: \"I want us to never have to fight about money. Can we plan that together?\"",
    },
  ],
  bands: [
    {
      id: "ready",
      min: 0.75,
      title: "Ready to brief your lawyers",
      summary:
        "You've done most of the talking already: the numbers are shared, the children know the plan and the paperwork is close. What's left is putting it in a form your lawyers can turn into documents quickly, which saves time, fees and goodwill.",
      offer: "Turn what you've agreed into a brief your lawyers can use on day one.",
    },
    {
      id: "half",
      min: 0.45,
      title: "Half prepared",
      summary:
        "You've talked about some of it. The parts you haven't are usually the ones lawyers bill for and families argue about later: the home, the children's share, and paperwork that still reflects your last marriage.",
      offer: "Sort out the unspoken parts at home, together, before you pay anyone by the hour.",
    },
    {
      id: "notyet",
      min: 0,
      title: "Not ready yet",
      summary:
        "If you met your lawyers this week, you'd be paying them to start conversations you two haven't had. That's very common, because nobody wants to bring up money in the middle of planning a wedding. It's also fixable, in the right order.",
      offer: "Have the hard conversations in the right order, at home, before the first lawyer meeting.",
    },
  ],
  tonight: {
    title: "Try this tonight: the one-page swap",
    steps: [
      "Each of you takes one sheet of paper. Don't compare yet.",
      "Write three columns: what I own, what I owe, what I expect (an inheritance, a business sale, a pension).",
      "Add one line at the bottom: \"What I most want to protect, and for whom.\"",
      "Swap sheets. Read in silence first. Then each asks one question, and only one.",
    ],
  },
  faq: [
    {
      q: "Who is this check for?",
      a: "Couples marrying again, or moving in for good, where at least one of you has children, a home, a business, a pension or an inheritance to think about. It suits second and later marriages at any age.",
    },
    {
      q: "Is this legal advice?",
      a: "No. It prepares you for your lawyers, so the meetings are shorter and calmer. Family and inheritance law differs a lot between US states, England and Wales, Italy and the rest of Europe, and only a lawyer where you live can tell you what applies.",
    },
    {
      q: "Do we need a prenup?",
      a: "Not everyone does. The check, and the kit, help you decide what you want first. Whether that becomes a prenup, new wills, a trust or simply a written understanding is a question for your lawyers once you know.",
    },
    PRIVACY_FAQ,
  ],
  drawsOn: [
    "Radmacher v Granatino [2010] UKSC 42 (UK Supreme Court).",
    "California Family Code section 1615, and the US Uniform Premarital Agreement Act.",
    "Patricia Papernow, Surviving and Thriving in Stepfamily Relationships.",
    "Brown and Lin (2012), \"The gray divorce revolution\", Journals of Gerontology.",
    "John Gottman's research on how difficult conversations start.",
  ],
  essays: ["how-to-bring-up-a-prenup-second-marriage", "remarrying-with-adult-children-inheritance"],
};

export const SEPARATION_CHECK: PrivateTest = {
  slug: "separation-readiness-check",
  kit: "quiet-separation",
  name: "The Separation Readiness Check",
  situation: "I think it's over, and I need to know where I stand before I say a word.",
  h1: "Thinking about separating: do you know where you stand?",
  dek: "A private 3-minute check for anyone with a home, a business, investments or children at stake: how ready you are on safety, money, records, the children and the conversation, before anyone else knows.",
  metaTitle: "Separation Readiness Check: preparing for divorce, privately",
  metaDescription:
    "A free, private 3-minute check before you tell your partner or see a lawyer: safety, your money picture, your records, the children and the conversation. Your answers stay on your device, and you can clear them. No sign-up.",
  questions: [
    {
      id: "s0",
      prompt: "Where are you with it?",
      options: [
        { label: "Still deciding", score: 0 },
        { label: "I've decided, but they don't know yet", score: 0 },
        { label: "We've started talking about it", score: 0 },
        { label: "One of us has already seen a lawyer", score: 0 },
      ],
    },
    {
      id: "s1",
      area: "safety",
      prompt: "When you raise something difficult, your partner usually...",
      options: [
        { label: "Listens, even when it's hard", score: 3 },
        { label: "Gets upset, but we can talk it through", score: 2 },
        { label: "Gets angry, and it can turn nasty", score: 1 },
        { label: "I'm afraid of how they might react", score: 0 },
      ],
    },
    {
      id: "s2",
      area: "safety",
      prompt: "Does your partner check your phone, messages, spending or where you go?",
      options: [
        { label: "No", score: 3 },
        { label: "Now and then, and I let it go", score: 2 },
        { label: "Often, and I don't like it", score: 1 },
        { label: "Yes, and I have to account for everything", score: 0 },
      ],
    },
    {
      id: "s3",
      area: "safety",
      prompt: "If you looked up a lawyer on your usual phone or laptop, could your partner see it?",
      options: [
        { label: "No, nobody else uses my devices or accounts", score: 3 },
        { label: "Probably not, but I'm not certain", score: 2 },
        { label: "Maybe: we share devices, a cloud account or a family plan", score: 1 },
        { label: "Yes, very likely", score: 0 },
      ],
    },
    {
      id: "s4",
      area: "money",
      prompt: "If you had to list everything you both own and owe tomorrow, you could...",
      options: [
        { label: "List nearly all of it, with rough values", score: 3 },
        { label: "List most of it, but not the values", score: 2 },
        { label: "List my side, not theirs", score: 1 },
        { label: "Not really: my partner handles the money", score: 0 },
      ],
    },
    {
      id: "s5",
      area: "money",
      prompt: "The business, investments or trusts in your life...",
      options: [
        { label: "I know how they're owned and roughly what they're worth", score: 3 },
        { label: "I know they exist, but not how they're held", score: 1 },
        { label: "I've never seen the paperwork", score: 0 },
        { label: "We don't have any", score: 0, na: true },
      ],
    },
    {
      id: "s6",
      area: "money",
      prompt: "Money you could use in your own name...",
      options: [
        { label: "My own account, with enough for a few months", score: 3 },
        { label: "My own account, but not much in it", score: 2 },
        { label: "Everything is in joint accounts", score: 1 },
        { label: "Almost everything is in my partner's name", score: 0 },
      ],
    },
    {
      id: "s7",
      area: "records",
      prompt: "Copies of the key papers (tax returns, statements, the mortgage, pensions, insurance)...",
      options: [
        { label: "I have them, or could get them in an afternoon", score: 3 },
        { label: "I know where they are", score: 2 },
        { label: "Some are where only my partner can reach them", score: 1 },
        { label: "I'm not sure where most of them are", score: 0 },
      ],
    },
    {
      id: "s8",
      area: "records",
      prompt: "Before you've seen a lawyer, which of these would you consider?",
      options: [
        { label: "Only gathering copies of what's mine or ours", score: 3 },
        { label: "Copying the household papers lying around at home", score: 2 },
        { label: "Looking through their phone, email or accounts", score: 0 },
        { label: "Moving some money where they can't reach it", score: 0 },
      ],
    },
    {
      id: "s9",
      area: "records",
      prompt: "Where would you keep copies of anything you gather?",
      options: [
        { label: "Somewhere only I can open: my own email, a private cloud account or a lawyer's office", score: 3 },
        { label: "In my own email or cloud, though I'm not sure it's private", score: 2 },
        { label: "At home, somewhere I hope they won't look", score: 1 },
        { label: "I hadn't thought about it", score: 0 },
      ],
    },
    {
      id: "s10",
      area: "children",
      prompt: "If you separated, where the children would live and how they'd see you both...",
      options: [
        { label: "We'd probably agree, and I know what I'd want", score: 3 },
        { label: "I know what I'd want, but not what they would", score: 2 },
        { label: "I haven't thought it through", score: 1 },
        { label: "It would be the biggest fight", score: 0 },
        { label: "No children at home", score: 0, na: true },
      ],
    },
    {
      id: "s11",
      area: "children",
      prompt: "Where you would live in the first months after telling them...",
      options: [
        { label: "I know, and I can afford it", score: 3 },
        { label: "I have an idea, but haven't checked the cost", score: 2 },
        { label: "I haven't worked it out", score: 1 },
        { label: "I'd have nowhere to go", score: 0 },
      ],
    },
    {
      id: "s12",
      area: "plan",
      prompt: "Who could you talk to in confidence this week?",
      options: [
        { label: "A lawyer or a therapist, and a friend I trust", score: 3 },
        { label: "A friend or someone in my family", score: 2 },
        { label: "Nobody I'd trust with this", score: 0 },
      ],
    },
    {
      id: "s13",
      area: "plan",
      prompt: "When you picture telling your partner, you...",
      options: [
        { label: "Know roughly what I'd say, and where and when", score: 3 },
        { label: "Have the first sentence, but not the rest", score: 2 },
        { label: "Avoid picturing it", score: 1 },
        { label: "Expect it to come out in an argument", score: 0 },
      ],
    },
    {
      id: "s14",
      area: "plan",
      prompt: "For a first lawyer meeting, you would...",
      options: [
        { label: "Know what to ask, and have two or three names", score: 3 },
        { label: "Ask a friend to recommend someone", score: 2 },
        { label: "Not know where to start", score: 1 },
        { label: "Use the lawyer our family or business already uses", score: 0 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what worries you most about what comes next?",
    hint: "Optional. It stays in this browser, and your playbook will quote it back to you.",
  },
  areas: [
    {
      id: "safety",
      name: "Safety and privacy",
      tip: "Assume anything on a shared phone, laptop, cloud account or family plan can be seen: searches, emails, photos, locations. For everything to do with this, use a device only you use, a private browsing window and an email address nobody else can open. If you're afraid of how your partner might react, start with a domestic abuse advocate rather than a lawyer: advocates are free, confidential and used to planning this safely.",
    },
    {
      id: "money",
      name: "The money picture",
      tip: "Much of a first meeting with a family lawyer is spent on a list: what you own, what you owe, roughly what each is worth, and whose name it's in. Start yours from memory tonight, on paper you keep to yourself. You'll fill the gaps later, lawfully, with your lawyer's help. In a divorce both of you will normally have to disclose everything anyway.",
    },
    {
      id: "records",
      name: "Your records",
      tip: "Gather copies only of what you're entitled to see: your own accounts, joint accounts, joint tax returns, the mortgage, shared bills. Don't log in to your partner's email, phone or accounts, open their post or record them without their consent. Depending on where you live, that can be against the law, and it can count against you.",
    },
    {
      id: "children",
      name: "Children and home",
      tip: "In a well-known study of 522 teenagers whose parents had separated, those who felt caught in the middle did worse, and they felt it more when their parents were hostile and didn't cooperate (Buchanan, Maccoby and Dornbusch, 1991). Before anything else, write down what you'll never do in front of them, such as asking them to carry messages, and keep to it from the first conversation on.",
    },
    {
      id: "plan",
      name: "Support and the conversation",
      tip: "The first conversation sets the tone for what follows. Choose a calm, private time, not the middle of an argument or the night before a big event. Keep the first sentence short and clear, and don't try to negotiate anything that night. Then choose your own lawyer: not the one your family or business already uses, who may not be able to act for you.",
    },
  ],
  bands: [
    {
      id: "ready",
      min: 0.75,
      title: "Ready for a first meeting",
      summary:
        "You know most of what you own, where the papers are and what you'd want for the children, and you have people to talk to. You could walk into a first lawyer meeting prepared, so it can be about advice rather than piecing together the basics.",
      offer: "Turn what you know into a one-page brief for your first meeting, and plan the conversation as carefully as the paperwork.",
    },
    {
      id: "partly",
      min: 0.45,
      title: "Partly ready",
      summary:
        "You have part of the picture, with gaps in what you know about the money, in your records or in your plan for the conversation. None of this is unusual, and most of it can be put right quietly and lawfully before anyone else knows.",
      offer: "Close the gaps quietly and lawfully: your money picture, your records, the children and the conversation, in your order.",
    },
    {
      id: "not",
      min: 0,
      title: "Not ready yet",
      summary:
        "Right now you'd be going in with little of the picture: the money, the papers or a plan for the children. That often happens when one partner has handled the finances, and it can be fixed, if you start before you say anything.",
      offer: "Start with what you can do privately this week, in the order your answers need, and walk into the first meeting prepared.",
    },
  ],
  tonight: {
    title: "Try this tonight: the 15-minute private list",
    steps: [
      "On a device only you use, or on paper you keep somewhere private, write three headings: what we own, what we owe, what comes in each month.",
      "Under each, list everything you can remember: homes, accounts, the business, pensions, cars, loans, cards. Don't look anything up yet.",
      "Next to each line, write whose name it's in, if you know, and a rough value.",
      "Circle every line where you wrote \"not sure\". Those circles are your first questions for a lawyer.",
    ],
  },
  faq: [
    {
      q: "Who is this check for?",
      a: "Anyone thinking about separating when there's something substantial at stake: a home, a business, investments, pensions or children. Married or not, before you've said anything or soon after.",
    },
    {
      q: "Is this legal advice?",
      a: "No. It helps you get organised, lawfully, so the first meeting with your own lawyer can be about advice rather than piecing together the basics. Family law differs between countries and states; your lawyer applies yours.",
    },
    {
      q: "Will anyone know I took it?",
      a: "Not from us: your answers stay in this browser and are never sent anywhere. For more privacy, use a private browsing window on a device only you use, and closing it clears the visit and your answers. The Quick exit button leaves this page at once, and you can clear your answers from the device at any time.",
    },
    {
      q: "What if I'm afraid of my partner?",
      a: "Then speak to a domestic abuse advocate before you do anything else. In the US call 1-800-799-7233 or text START to 88788; in England call 0808 2000 247, in Wales 0808 80 10 800, in Scotland 0800 027 1234 and in Northern Ireland 0808 802 1414; in Italy call 1522. In an emergency call 911, 999 or 112.",
    },
    PRIVACY_FAQ,
  ],
  drawsOn: [
    "Buchanan, Maccoby and Dornbusch (1991), \"Caught between parents: adolescents' experience in divorced homes\", Child Development.",
    "Emery and colleagues (2001), \"Child custody mediation and litigation\", Journal of Consulting and Clinical Psychology.",
    "Financial disclosure rules in family cases in the US, England and Wales, and Italy.",
    "Safety planning guidance from the US National Domestic Violence Hotline and Refuge.",
  ],
  essays: ["preparing-for-divorce-checklist", "how-to-tell-your-spouse-you-want-a-divorce"],
  solo: true,
  discreet: true,
  safety: {
    triggers: [
      { q: "s1", any: [3] },
      { q: "s2", any: [3] },
    ],
    title: "First, your safety",
    text: "You said you're afraid of how your partner might react, or that you have to account for everything you do. If that's how it is, the order of everything changes: talk to a domestic abuse advocate before you tell your partner or gather anything. Advocates are free and confidential, and they help people plan a safe way through exactly this. If you're in danger now, call 911 in the US, 999 in the UK or 112 in Europe.",
    lines: [
      { label: "US", detail: "National Domestic Violence Hotline: 1-800-799-7233, or text START to 88788", href: "https://www.thehotline.org" },
      { label: "England", detail: "National Domestic Abuse Helpline: 0808 2000 247, free, 24 hours", href: "https://www.nationaldahelpline.org.uk" },
      { label: "Wales", detail: "Live Fear Free: 0808 80 10 800, free, 24 hours", href: "https://www.gov.wales/live-fear-free" },
      { label: "Scotland", detail: "Domestic Abuse and Forced Marriage Helpline: 0800 027 1234, free, 24 hours", href: "https://www.sdafmh.org.uk" },
      { label: "Northern Ireland", detail: "Domestic and Sexual Abuse Helpline: 0808 802 1414, free, 24 hours", href: "https://dsahelpline.org" },
      { label: "Italy", detail: "1522: free, 24 hours, with English on weekdays from 8:00 to 20:00", href: "https://www.1522.eu" },
    ],
    offerNote:
      "If you're afraid of your partner, speak to an advocate first. The playbook can help you get organised after that, but it isn't a safety plan.",
  },
};

export const WEALTH_GAP_CHECK: PrivateTest = {
  slug: "wealth-gap-check",
  kit: "rich-one",
  name: "The Wealth Gap Check",
  situation: "I have far more money than my partner, and it's starting to sit between us.",
  h1: "When you're the one with the money: is it shaping your relationship?",
  dek: "A private 3-minute check for whoever earns, owns or inherited far more: how you split the costs, who decides, what family asks of you, and what the gap is doing to you both.",
  metaTitle: "Wealth Gap Check: when you earn far more than your partner",
  metaDescription:
    "A free, private 3-minute check for the partner with more money: how you split costs, who decides, family requests for money, and what the gap is doing to you both. Your answers stay on your device.",
  questions: [
    {
      id: "w0",
      prompt: "Where does the gap mostly come from?",
      options: [
        { label: "I earn far more", score: 0 },
        { label: "A business, or the sale of one", score: 0 },
        { label: "Family money or an inheritance", score: 0 },
        { label: "A mix of these", score: 0 },
      ],
    },
    {
      id: "w1",
      area: "split",
      prompt: "How do you two split shared costs now?",
      options: [
        { label: "In a way we chose together, and both think is fair", score: 3 },
        { label: "Fifty-fifty, though our incomes are very different", score: 1 },
        { label: "I pay for almost everything, and we've never discussed it", score: 0 },
        { label: "It changes from month to month, and neither of us is sure", score: 1 },
      ],
    },
    {
      id: "w2",
      area: "split",
      prompt: "When you plan a holiday or a night out, the budget is usually...",
      options: [
        { label: "Something we both enjoy without either of us feeling awkward", score: 3 },
        { label: "Set at my level, and I cover the difference", score: 2 },
        { label: "Set at my level, and my partner struggles to keep up", score: 0 },
        { label: "Set at their level, and I quietly mind", score: 1 },
      ],
    },
    {
      id: "w3",
      area: "split",
      prompt: "Your partner's own income and savings...",
      options: [
        { label: "Are theirs to keep and grow, and we've agreed that", score: 3 },
        { label: "Mostly go on shared costs, to keep things even", score: 1 },
        { label: "I honestly don't know what happens to them", score: 1 },
        { label: "Hardly matter any more, since I cover everything", score: 0 },
      ],
    },
    {
      id: "w4",
      area: "say",
      prompt: "Big decisions (a home, a move, schooling) get made...",
      options: [
        { label: "Together, with equal say", score: 3 },
        { label: "By whichever of us cares more about it", score: 2 },
        { label: "Together, but I have the last word because I'm paying", score: 1 },
        { label: "By me, and then I tell my partner", score: 0 },
      ],
    },
    {
      id: "w5",
      area: "say",
      prompt: "Has \"my money\" ever come up in an argument?",
      options: [
        { label: "Never", score: 3 },
        { label: "Once or twice, and we talked about it afterwards", score: 2 },
        { label: "Yes, from my partner, about my money", score: 1 },
        { label: "Yes, from me, more than once", score: 0 },
      ],
    },
    {
      id: "w6",
      area: "say",
      prompt: "Can your partner spend money without asking you?",
      options: [
        { label: "Yes: their own, and some of our shared money too", score: 3 },
        { label: "Their own, but it isn't much", score: 2 },
        { label: "I've never really thought about it", score: 1 },
        { label: "They ask me for most things", score: 0 },
      ],
    },
    {
      id: "w7",
      area: "family",
      prompt: "How often do family or friends ask you for money or help?",
      options: [
        { label: "Rarely, and it's easy to say yes or no", score: 3 },
        { label: "Now and then, and saying no is hard", score: 1 },
        { label: "Often, and I usually say yes to keep the peace", score: 0 },
        { label: "Often, and I've started avoiding some of them", score: 1 },
      ],
    },
    {
      id: "w8",
      area: "family",
      prompt: "When you lend money to family or friends, you...",
      options: [
        { label: "Decide first whether it's a gift or a loan, and say so", score: 3 },
        { label: "Call it a loan, but don't expect it back", score: 1 },
        { label: "Never know if I'll see it again, and it sours things", score: 0 },
        { label: "I don't lend to family or friends", score: 0, na: true },
      ],
    },
    {
      id: "w9",
      area: "family",
      prompt: "Requests from your partner's family...",
      options: [
        { label: "Are handled the way we've agreed together", score: 3 },
        { label: "Leave my partner caught in the middle", score: 1 },
        { label: "Come through my partner, and I end up paying", score: 0 },
        { label: "Haven't happened", score: 0, na: true },
      ],
    },
    {
      id: "w10",
      area: "giving",
      prompt: "When you give your partner something big, or pay for something for them, it...",
      options: [
        { label: "Feels good for both of us", score: 3 },
        { label: "Sometimes seems to leave them feeling they owe me", score: 1 },
        { label: "Has come up later in an argument", score: 0 },
        { label: "Makes them uncomfortable, so I've stopped", score: 1 },
      ],
    },
    {
      id: "w11",
      area: "giving",
      prompt: "Do you have a plan for how much you give away, and to whom?",
      options: [
        { label: "Yes: a budget and a few rules my partner knows", score: 3 },
        { label: "Roughly, in my head", score: 2 },
        { label: "No, I decide each time", score: 1 },
        { label: "No, and I give more than I'd like", score: 0 },
      ],
    },
    {
      id: "w12",
      area: "feelings",
      prompt: "Does your partner ever seem to feel smaller because of the money?",
      options: [
        { label: "No, they seem secure in what they bring", score: 3 },
        { label: "Sometimes, around friends or family", score: 2 },
        { label: "I don't know; we've never talked about it", score: 1 },
        { label: "Often, and it shows", score: 0 },
      ],
    },
    {
      id: "w13",
      area: "feelings",
      prompt: "And you: do you ever wonder whether people value you for the money?",
      options: [
        { label: "No", score: 3 },
        { label: "Occasionally", score: 2 },
        { label: "With family or friends, not my partner", score: 1 },
        { label: "Often, my partner included", score: 0 },
      ],
    },
    {
      id: "w14",
      area: "feelings",
      prompt: "When money comes up between you, it...",
      options: [
        { label: "Is easy to talk about", score: 3 },
        { label: "Is fine, if a bit careful", score: 2 },
        { label: "Gets tense quickly", score: 1 },
        { label: "Gets avoided", score: 0 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what would you most like to change about money between you?",
    hint: "Optional. It stays in this browser, and your plan will quote it back to you.",
  },
  areas: [
    {
      id: "split",
      name: "Splitting the costs",
      tip: "Fifty-fifty sounds fair until your incomes are far apart: then the partner with less pays a much bigger share of what they earn, for a life set at your level. Two fairer ways are common. Each of you pays the same percentage of your income, or shared costs are set at a level you can both afford and you pay for any upgrade as a gift. Try the numbers tonight.",
    },
    {
      id: "say",
      name: "Who decides",
      tip: "Research by sociologists Carolyn Vogler and Jan Pahl links control over the money with power at home more generally. Even when couples pool what they have, they found, one of them usually controls the pool. Watch for the quiet signs: one of you asking permission, decisions announced rather than made, \"my money\" in an argument. The simplest fix is money your partner can spend without asking.",
    },
    {
      id: "family",
      name: "Requests from family and friends",
      tip: "A request answered on the spot is usually answered badly, in either direction. Give yourself one rule: no money decision in the same conversation as the request. Then decide two things before you say yes: is it a gift or a loan, and could you afford never to see it again?",
    },
    {
      id: "giving",
      name: "Generosity without strings",
      tip: "Psychologists Margaret Clark and Judson Mills distinguished communal relationships, where people give because they care, from exchange relationships, where people keep score. Gifts between partners work best when nobody keeps score. If a gift has strings, say what they are before you give it, or don't give it.",
    },
    {
      id: "feelings",
      name: "What it's doing to you both",
      tip: "In a study of US couples, economists Marianne Bertrand, Emir Kamenica and Jessica Pan found that where a wife out-earns her husband, couples report less satisfaction with their marriage and are more likely to divorce. Later research found that link with divorce in couples who married in the late 1960s and 1970s, but not in those who married in the 1990s. The gap itself isn't the problem so much as what you both make it mean. Ask your partner one question this week: \"What does the money difference feel like from your side?\"",
    },
  ],
  bands: [
    {
      id: "balanced",
      min: 0.75,
      title: "Money in its place",
      summary:
        "The gap is real, but it isn't running your relationship. Costs feel fair, decisions are shared, and requests from family don't land on the two of you. A few habits will keep it that way as the gap grows.",
      offer: "Put what already works in writing: a money charter you both sign, and a plan for the requests that will keep coming.",
    },
    {
      id: "leaning",
      min: 0.45,
      title: "Starting to lean",
      summary:
        "In some places the money is starting to decide things: who pays, who chooses, who feels they owe whom. Nobody planned it, and that's usually how it happens. It's much easier to rebalance now than after it hardens.",
      offer: "Rebalance before it hardens: a fair split, money that isn't power, and an answer ready for every request.",
    },
    {
      id: "between",
      min: 0,
      title: "The money is between you",
      summary:
        "Right now the gap is shaping who decides, who feels small and who feels used, inside your relationship and around it. That's a lot to carry, for both of you. Most of it comes down to arrangements, and arrangements can be changed.",
      offer: "Change the arrangements, not the people: a fair split, shared say, rules for family requests and a generosity plan you both trust.",
    },
  ],
  tonight: {
    title: "Try this tonight: the fair-split numbers",
    steps: [
      "Write down your yearly income and your partner's, as best you know them.",
      "Add up what your shared life costs in a month: home, food, bills, and holidays averaged out.",
      "Work out your share if you each paid the same percentage of income: your income divided by both incomes together. Your partner's share is the rest.",
      "Compare that with what each of you pays now. The difference is the conversation worth having.",
    ],
  },
  faq: [
    {
      q: "Who is this check for?",
      a: "Whoever has far more money in a relationship: a higher earner, a founder, someone with family money or an inheritance. Married or not, any gender, any age.",
    },
    {
      q: "Is it only about my partner?",
      a: "No. Requests from family and friends are part of it too, because they land on the relationship.",
    },
    {
      q: "Will my partner see my answers?",
      a: "Only if you show them. Your answers stay in this browser, and the plan has parts designed to do together when you're ready.",
    },
    PRIVACY_FAQ,
  ],
  drawsOn: [
    "Bertrand, Kamenica and Pan (2015), \"Gender identity and relative income within households\", Quarterly Journal of Economics.",
    "Schwartz and Gonalons-Pons (2016), \"Trends in relative earnings and marital dissolution\", RSF: The Russell Sage Foundation Journal of the Social Sciences.",
    "Vogler and Pahl (1994), \"Money, power and inequality within marriage\", The Sociological Review.",
    "Clark and Mills (1979), \"Interpersonal attraction in exchange and communal relationships\", Journal of Personality and Social Psychology.",
    "Dew, Britt and Huston (2012), \"Examining the relationship between financial issues and divorce\", Family Relations.",
  ],
  essays: ["how-to-split-bills-when-one-partner-earns-more", "family-asking-for-money-how-to-say-no"],
};

/**
 * The free-only check (Dec 30, 2026): no kit, no price, nothing to buy. The
 * owner chose to sell something here only after about 100 women have finished
 * it; the "what would help you most" tap (WantPoll) says what. Sources were
 * looked up on Dec 30, 2026 (docs/growth/PRIVATE-LINE.md).
 */
export const READING_HIM_CHECK: PrivateTest = {
  slug: "reading-him-check",
  name: "The Reading Him Check",
  situation: "I read people for a living. It took me four months to read him.",
  h1: "You read people for a living. Why not him?",
  dek: "Your judgement isn't missing. Somewhere between the office and dinner, it gets overruled. This check shows you where: five areas, a free result, and ten minutes for tonight.",
  metaTitle: "You read people for a living. Why not him? A free 3-minute check",
  metaDescription:
    "Good at judging people, less sure about the man you're seeing? A free, private 3-minute check: are you reading what he does or what he could be, do calm men bore you, and are you too independent to let him help?",
  questions: [
    {
      id: "r0",
      prompt: "Pick one man and answer about him. Who is he?",
      options: [
        { label: "Someone I'm seeing now", score: 0 },
        { label: "Someone I've only just met", score: 0 },
        { label: "The last one. I'll answer as it was then.", score: 0 },
        { label: "No one right now. I'll answer for how it usually goes.", score: 0 },
      ],
    },
    {
      id: "r1",
      area: "evidence",
      prompt: "A friend asks what he's like. What do you tell her first?",
      options: [
        { label: "Something he did last week", score: 3 },
        { label: "How I feel when I'm with him", score: 2 },
        { label: "What he's been through, and why he is the way he is", score: 1 },
        { label: "What he'll be like once things calm down", score: 0 },
      ],
    },
    {
      id: "r2",
      area: "evidence",
      prompt: "He said he'd sort out Saturday. It's Friday morning. What do you have?",
      options: [
        { label: "A time and a place", score: 3 },
        { label: "A rough idea, and I know it'll happen", score: 2 },
        { label: "\"Let's see how the week goes\"", score: 1 },
        { label: "Nothing, so I've started planning it myself", score: 0 },
      ],
    },
    {
      id: "r3",
      area: "evidence",
      prompt: "Someone applies for a job with you, with his record so far. What do you do?",
      options: [
        { label: "Hire him", score: 3 },
        { label: "Ask him back for a second interview", score: 2 },
        { label: "Ask why the dates don't add up", score: 1 },
        { label: "Close the file. I'd never hire him.", score: 0 },
      ],
    },
    {
      id: "r4",
      area: "time",
      prompt: "When will you know whether this is going where you want it to go?",
      options: [
        { label: "I have a date in mind, and I'd keep to it", score: 3 },
        { label: "I have a rough idea", score: 2 },
        { label: "When it feels right", score: 1 },
        { label: "I had a date in mind. It has already gone by.", score: 0 },
      ],
    },
    {
      id: "r5",
      area: "time",
      prompt: "How did the two of you get to where you are now?",
      options: [
        { label: "We talked about it, and we both chose it", score: 3 },
        { label: "One of us asked, the other said yes", score: 2 },
        { label: "It just carried on", score: 1 },
        { label: "I couldn't tell you where we are", score: 0 },
      ],
    },
    {
      id: "r6",
      area: "time",
      prompt: "On a day you're not sure about him, what makes you stay?",
      options: [
        { label: "Things he does. I could list them.", score: 3 },
        { label: "Remembering the good weeks", score: 2 },
        { label: "I'd feel awful hurting him", score: 1 },
        { label: "All the time I've already put in", score: 0 },
      ],
    },
    {
      id: "r7",
      area: "calm",
      prompt: "A man is kind, on time, and clearly likes you. What's your first thought?",
      options: [
        { label: "\"Good.\"", score: 3 },
        { label: "\"Nice. Let's see.\"", score: 2 },
        { label: "\"What's wrong with him?\"", score: 1 },
        { label: "\"I'm bored.\"", score: 0 },
      ],
    },
    {
      id: "r8",
      area: "calm",
      prompt: "Which men stay in your head the day after a date?",
      options: [
        { label: "The ones I had a good evening with", score: 3 },
        { label: "It varies", score: 2 },
        { label: "The ones I couldn't work out", score: 1 },
        { label: "The ones who haven't written back", score: 0 },
      ],
    },
    {
      id: "r9",
      area: "calm",
      prompt: "After an ordinary evening with him, how do you sleep?",
      options: [
        { label: "Well", score: 3 },
        { label: "Fine, most of the time", score: 2 },
        { label: "I go over what he meant", score: 1 },
        { label: "Phone in my hand", score: 0 },
      ],
    },
    {
      id: "r10",
      area: "lean",
      prompt: "Your car won't start and you're late. He's ten minutes away. What do you do?",
      options: [
        { label: "Call him", score: 3 },
        { label: "Text him, and say it's fine if he can't", score: 2 },
        { label: "Sort it out, and tell him about it later", score: 1 },
        { label: "Sort it out. He never hears about it.", score: 0 },
      ],
    },
    {
      id: "r11",
      area: "lean",
      prompt: "Someone looks after you for an evening. What happens?",
      options: [
        { label: "I enjoy it", score: 3 },
        { label: "I enjoy it, and make sure I do the same for them soon", score: 2 },
        { label: "I tell them there was no need", score: 1 },
        { label: "I end up doing it myself", score: 0 },
      ],
    },
    {
      id: "r12",
      area: "lean",
      prompt: "How much does he know about what's hard for you at the moment?",
      options: [
        { label: "The real version", score: 3 },
        { label: "The short version", score: 2 },
        { label: "That I'm busy", score: 1 },
        { label: "That everything's great", score: 0 },
      ],
    },
    {
      id: "r13",
      area: "ask",
      prompt: "You'd like to know if he's seeing anyone else. What do you do?",
      options: [
        { label: "Ask him", score: 3 },
        { label: "Wait for the right moment to ask", score: 2 },
        { label: "Mention another man and watch his face", score: 1 },
        { label: "Look at who he follows", score: 0 },
      ],
    },
    {
      id: "r14",
      area: "ask",
      prompt: "What have you told him you're looking for?",
      options: [
        { label: "Exactly what I want, in plain words", score: 3 },
        { label: "Roughly", score: 2 },
        { label: "That I'm easy about it", score: 1 },
        { label: "Nothing yet. I'm waiting to see what he wants.", score: 0 },
      ],
    },
  ],
  words: {
    prompt: "In one line: what did you notice about him early on, and explain away?",
    hint: "Optional. It stays in this browser, and your result will show it back to you.",
  },
  areas: [
    {
      id: "evidence",
      name: "What he does, not what he could be",
      tip: "Wanting someone changes what we accept. In one study of single students, 54% said they would turn down a date with one of their own dealbreakers. When they believed the person was real, 26% did. So go by the record: what he did, counting only things a camera would have caught. \"He's under a lot of pressure\" is a reason, not something he did. The ten minutes for tonight, below, start exactly here.",
      next: { href: "/is-he-breadcrumbing-me", label: "Is he breadcrumbing me?", why: "Tap only what he has actually done. It adds it up for you." },
    },
    {
      id: "time",
      name: "Deciding, not drifting",
      tip: "Pick a day now, while nothing is wrong, and write down what you'd need to have seen by then. You don't have to announce it. Relationship researchers Scott Stanley, Galena Rhoades and Howard Markman call the other way sliding: one small yes after another, until you're somewhere you never chose. The months you've already put in are gone either way. The question is only about the next ones.",
      next: { href: "/is-it-a-situationship", label: "Is it a situationship?", why: "Tap everything that's true about the two of you right now." },
    },
    {
      id: "calm",
      name: "Calm, not boring",
      tip: "Not knowing makes us think about someone more, and thinking about someone feels a lot like liking them. In a small experiment with 47 women at university, they were most drawn to the men whose interest was uncertain, even more than to the men who liked them most. So a racing mind the day after isn't proof of anything. Give a calm man three evenings of doing something together before you decide, and notice how you feel on the way home.",
      next: { href: "/am-i-scared-of-love", label: "Am I scared of love?", why: "For when it goes well, and that's the problem." },
    },
    {
      id: "lean",
      name: "Letting him carry something",
      tip: "Ask him for one small, real thing this week: pick something up, read something through, come with you. People say yes to a direct request far more often than we expect them to. And needing someone now and then doesn't make you less independent: in studies of couples, the people whose partners were there when they needed them managed more on their own, not less. How he carries something small also tells you more than what he says about someday.",
      next: { href: "/am-i-avoidant", label: "Am I avoidant?", why: "For when \"I've got it\" is your answer to everything." },
    },
    {
      id: "ask",
      name: "Asking him straight out",
      tip: "Say it once, in one sentence, with no joke to soften it: \"I'm looking for something serious. What are you looking for?\" Many of us test instead of asking: mention another man, go quiet, drop a hint. Researchers have studied this since the 1980s and call them secret tests. A test only shows you how he does in a test. A question gives you an answer, and then you can watch whether what he does matches it.",
      next: { href: "/do-i-have-trust-issues", label: "Do I have trust issues?", why: "For when you'd sooner check than ask." },
    },
  ],
  bands: [
    {
      id: "clear",
      min: 0.75,
      title: "You're reading him well",
      summary:
        "You go by what he does, you ask when you want to know something, and calm doesn't scare you off. If something about him still bothers you, take it seriously: it's more likely to be him than your judgement. The weakest area below is the only place left to look.",
    },
    {
      id: "exceptions",
      min: 0.45,
      title: "You see it. Then you make an exception.",
      summary:
        "You notice most things early, the way you do at work. The difference is what happens next: with him there's a reason, a better week coming, one more chance. You wouldn't give a supplier that many. The areas below show where your exceptions are.",
    },
    {
      id: "could-be",
      min: 0,
      title: "With him, you're reading the man he could be",
      summary:
        "That happens to very good judges of people, because at work a \"no\" costs you nothing and here it does. You don't need better instincts. You need to use the ones you have, with him, the way you'd use them for anyone else. Start with the two areas below.",
    },
  ],
  tonight: {
    title: "Ten minutes tonight: read him like anyone else",
    steps: [
      "Take a note on your phone and write two headings: \"What he did\" and \"What I told myself about it\".",
      "Think of the last two weeks and fill in three lines. Under the first heading, only things a camera would have caught: what he said, when he came, what he cancelled.",
      "Now read only the first heading, as if a friend had sent it to you about a man you've never met.",
      "Write her one honest sentence back.",
      "Choose one question you'd like him to answer, and the day you'll ask it.",
    ],
    source:
      "Draws on research into how differently we choose once the person is real (Joel, Teper and MacDonald, 2014) and on deciding instead of sliding (Stanley, Rhoades and Markman, 2006).",
  },
  faq: [
    {
      q: "Why can I read everyone at work, but not the man I'm seeing?",
      a: "Partly because at work you can say no and go home. In a study of single students, 54% said they would turn down a date with one of their own dealbreakers, but only 26% did when they believed the person was real. And nobody is as good at spotting a lie as they think: a review of 108 studies found that police officers, judges and psychologists did no better at it than students. What works at work also works here: look at what someone does, over time, and ask.",
    },
    {
      q: "Am I too independent for a relationship?",
      a: "Managing on your own isn't the problem. In studies of couples, people whose partners were there when they needed them became more independent, not less. What can get in the way is that nobody ever finds out you could use a hand. That's what this check looks at.",
    },
    {
      q: "Why do calm men bore me?",
      a: "Sometimes because he really is a bad match, and that's allowed. But uncertainty keeps us thinking about someone, and it's easy to take that for attraction. A fair way to tell: after three evenings of doing something together, do you come home rested, or just flat?",
    },
    {
      q: "What if I'm scared of him?",
      a: "Then this isn't the right check, and it isn't about how well you read him. Please talk to someone who does this every day. In the US, call 1-800-799-7233 or text START to 88788. In England, call 0808 2000 247. In Italy, call 1522. They're free, and they answer day and night.",
    },
    {
      q: "What does it cost?",
      a: "Nothing. The check, your result and the exercise for tonight are free, and there's nothing to buy on this page.",
    },
    {
      q: "Where do my answers go?",
      a: "Nowhere. They're kept in this browser so your result can use them. No name, no email, no account, and nothing about your answers is sent to us.",
    },
  ],
  drawsOn: [
    "Joel, Teper and MacDonald (2014), \"People overestimate their willingness to reject potential romantic partners by overlooking their concern for other people\", Psychological Science.",
    "Stanley, Rhoades and Markman (2006), \"Sliding versus deciding: Inertia and the premarital cohabitation effect\", Family Relations.",
    "Whitchurch, Wilson and Gilbert (2011), \"He loves me, he loves me not: Uncertainty can increase romantic attraction\", Psychological Science.",
    "Feeney (2007), \"The dependency paradox in close relationships: Accepting dependence promotes independence\", Journal of Personality and Social Psychology.",
    "Flynn and Lake (2008), \"If you need help, just ask: Underestimating compliance with direct requests for help\", Journal of Personality and Social Psychology.",
    "Baxter and Wilmot (1984), \"Secret tests: Social strategies for acquiring information about the state of the relationship\", Human Communication Research.",
    "Aamodt and Custer (2006), \"Who can best catch a liar? A meta-analysis of individual differences in detecting deception\", The Forensic Examiner.",
  ],
  essays: [],
  shareImage: "/images/share/reading-him-check.png",
  sendToFriend: "You read everyone. Three minutes, and it stays on your phone. Tell me what you got.",
};

export const PRIVATE_TESTS: PrivateTest[] = [READING_HIM_CHECK, COUPLES_CHECK, DATING_CHECK, SECOND_MARRIAGE_CHECK, SEPARATION_CHECK, WEALTH_GAP_CHECK];

export function privateTestBySlug(slug: string): PrivateTest | undefined {
  return PRIVATE_TESTS.find((t) => t.slug === slug);
}

export function privateTestForKit(kit: string): PrivateTest | undefined {
  return PRIVATE_TESTS.find((t) => t.kit === kit);
}

export const PRIVATE_TEST_SLUGS = PRIVATE_TESTS.map((t) => t.slug) as PrivateTestSlug[];
