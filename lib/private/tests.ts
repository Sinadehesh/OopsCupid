import type { PrivateTest, PrivateTestSlug } from "./types";

/**
 * The three free checks of OopsCupid Private. Public: questions, scoring,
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
    "A free, private 3-minute check for founders, executives and anyone dating with wealth: what a match can find about you, how well you verify them, and how fast you share. Research-informed, nothing stored.",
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
      tip: "The US Federal Trade Commission's advice is blunt: never send money or gifts to someone you haven't met in person, and only scammers ask for gift cards, wire transfers or cryptocurrency. Americans report losing hundreds of millions of dollars a year to romance scams. A five-minute video call before a first meeting filters out most fake profiles, and anyone real who keeps refusing one is telling you something too.",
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
    "A free, private 3-minute check for couples marrying again: the full financial picture, the children and inheritance, the home, the paperwork and the prenup conversation. Research-informed, nothing stored.",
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

export const PRIVATE_TESTS: PrivateTest[] = [COUPLES_CHECK, DATING_CHECK, SECOND_MARRIAGE_CHECK];

export function privateTestBySlug(slug: string): PrivateTest | undefined {
  return PRIVATE_TESTS.find((t) => t.slug === slug);
}

export function privateTestForKit(kit: string): PrivateTest | undefined {
  return PRIVATE_TESTS.find((t) => t.kit === kit);
}

export const PRIVATE_TEST_SLUGS = PRIVATE_TESTS.map((t) => t.slug) as PrivateTestSlug[];
