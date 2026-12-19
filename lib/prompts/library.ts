/**
 * HINGE PROMPT LIBRARY (Dec 18, 2026): the free example answers behind
 * /hinge-prompts and /hinge-prompts/<slug>. Hand-written, three tones per
 * prompt, so every page is something a person can copy and adapt today.
 *
 * Free content, safe for the browser. The paid Prompt Pack is written from
 * her own answers by lib/prompts/engine.ts (server only), never from here.
 *
 * House rules for this file: British spelling, US words where they differ
 * (fries, gas station), no em or en dashes, no answer that mocks anyone,
 * nothing that contradicts the roast's cliché list (lib/prompts/roast.ts).
 * tests/funnel/prompts.test.ts checks the dashes, the 150-character limit
 * and that no example trips the roast.
 */

import { TONES, type PromptKind, type Tone } from "./tones";

export { TONES, TONE_LABEL, TONE_EMOJI, KIND_LABEL, type Tone, type PromptKind } from "./tones";

export interface PromptPage {
  slug: string;
  /** The prompt exactly as the app shows it. */
  prompt: string;
  kind: PromptKind;
  /** One or two sentences: what this prompt is for. */
  intro: string;
  /** A fill-in formula she can follow. */
  formula: string;
  examples: Record<Tone, string[]>;
  /** What to skip on this prompt. */
  avoid: string[];
}

export const PROMPTS: PromptPage[] = [
  {
    slug: "two-truths-and-a-lie",
    prompt: "Two truths and a lie",
    kind: "starter",
    intro: "Easy to reply to, because it hands him a game: spot the lie. The trick is a lie that sounds true and truths that sound made up.",
    formula: "One true thing that sounds made up. One true thing that sounds normal. One lie that sounds true.",
    examples: {
      funny: [
        "I once got a standing ovation at karaoke. I've never seen Titanic. I can fold a fitted sheet.",
        "I've been banned from a bowling alley. I cried at a car advert last week. I'm good at keeping secrets.",
        "I've eaten at the same taco truck 61 times. I can't whistle. I've never been late to anything.",
      ],
      flirty: [
        "I make a better margarita than you. I'll laugh at your worst joke. I'm terrible at texting back.",
        "I've never had a second date I didn't enjoy. I know every word to Mamma Mia. I'm easy to impress.",
        "I'm a great cook. I give the best hugs. I'll let you pick the restaurant.",
      ],
      sincere: [
        "I've lived in four countries. I still call my grandma every Sunday. I've never been homesick.",
        "I ran a half marathon last spring. I'm learning Italian. I've never broken a bone.",
        "I volunteer at an animal shelter on Saturdays. I once flew across the world for a concert. I don't like the beach.",
      ],
    },
    avoid: [
      "A lie so obvious it ends the game (two dog facts and \"I hate dogs\")",
      "Three facts with no story in any of them",
      "Telling him which one is the lie",
    ],
  },
  {
    slug: "typical-sunday",
    prompt: "Typical Sunday",
    kind: "about",
    intro: "He's picturing a day with you, so give him one he can see. A real habit or a real place beats a generic lazy day every time.",
    formula: "The morning thing + the slightly embarrassing thing + how it ends.",
    examples: {
      funny: [
        "Farmers market, buying vegetables I'll ignore all week, then a nap I'm not sorry about.",
        "Planning a 9am pilates class, then going for 11am pancakes instead.",
        "Long walk, big coffee, and losing to the Sunday crossword. Every single week.",
      ],
      flirty: [
        "Slow coffee, a long walk and a spot on my sofa for someone who brings pastries.",
        "Breakfast in bed that I made. Next one's your turn.",
        "Bookshop, tacos, sunset. You can come, but I choose the tacos.",
      ],
      sincere: [
        "Phone off, a long run, then cooking something that takes all afternoon.",
        "Market in the morning, calling my family, and a quiet night with a good book.",
        "A long lunch with my best friends that turns into dinner. I want someone who'd fit right in.",
      ],
    },
    avoid: ["A day with no details at all", "A list of chores", "Anything that reads like a hangover report"],
  },
  {
    slug: "im-weirdly-attracted-to",
    prompt: "I'm weirdly attracted to",
    kind: "want",
    intro: "This is where you hint at your type without writing a shopping list. The best answers are small, oddly specific and true.",
    formula: "Someone who [a tiny, specific behaviour].",
    examples: {
      funny: [
        "People who say \"I'll be there in 5\" and are actually there in 5.",
        "Anyone who can parallel park first try without saying \"watch this\".",
        "People who read the instructions before building the flat-pack furniture.",
      ],
      flirty: [
        "Rolled-up sleeves and forearms. I don't make the rules.",
        "Someone who remembers my coffee order after hearing it once.",
        "Confidence at karaoke, especially when you can't sing.",
      ],
      sincere: [
        "People who are kind to waiters when they think nobody's watching.",
        "Someone who asks a follow-up question and actually listens to the answer.",
        "People who light up when they talk about the thing they love.",
      ],
    },
    avoid: ["Height requirements", "\"Tall, funny and kind\" (that's a wish list, not a weird attraction)", "Anything about salary"],
  },
  {
    slug: "the-way-to-win-me-over-is",
    prompt: "The way to win me over is",
    kind: "want",
    intro: "He's literally asking for instructions. Make them easy, specific and a little bit fun to follow.",
    formula: "A small, doable thing + why it matters to you.",
    examples: {
      funny: [
        "Share your fries without being asked. Then let me have the last one.",
        "Laugh at my jokes. Even the bad ones. Especially the bad ones.",
        "Know a good dumpling spot I haven't tried. I'll take it from there.",
      ],
      flirty: [
        "Plan the date. I'll pick the dessert.",
        "Send me a song that made you think of me. I'll pretend I'm not flattered.",
        "Be a little bit nervous on the first date. It's cute.",
      ],
      sincere: [
        "Be consistent. Text when you say you will, show up when you say you will.",
        "Ask about my day and remember what I said tomorrow.",
        "Be curious about the people I love.",
      ],
    },
    avoid: ["\"Just be yourself\" (he can't do anything with that)", "Expensive gifts", "Demands in capital letters"],
  },
  {
    slug: "my-simple-pleasures",
    prompt: "My simple pleasures",
    kind: "about",
    intro: "Three tiny things that make your day. Small and specific reads warm; generic reads like a candle label.",
    formula: "Something you can see + something you can taste + something a bit weird.",
    examples: {
      funny: [
        "Peeling the plastic off a new phone screen. Fresh sheets. Cancelled plans I didn't want to go to.",
        "The first sip of iced coffee, a parking spot right outside and finding money in an old coat.",
        "Popping bubble wrap, a perfectly ripe avocado and being right in an argument.",
      ],
      flirty: [
        "Fresh sheets, a long kiss in the kitchen and someone else making the coffee.",
        "Slow dancing in the kitchen and stealing your hoodie.",
        "Good-morning texts, the window seat and a hand on my knee in the car.",
      ],
      sincere: [
        "Sunday calls with my grandma, sunsets and a hot bath after a long week.",
        "Cooking for the people I love, a long walk and a book I can't put down.",
        "Morning light, my plants doing well and a friend who texts \"thinking of you\".",
      ],
    },
    avoid: ["Three things everyone likes, with no detail", "More than four things", "Anything that needs a disclaimer"],
  },
  {
    slug: "i-go-crazy-for",
    prompt: "I go crazy for",
    kind: "about",
    intro: "An easy prompt to turn into a conversation. Pick something he can agree with, argue with or take you to.",
    formula: "The specific thing + how far you'd go for it.",
    examples: {
      funny: [
        "A really good breakfast burrito. I'd drive 40 minutes. I have driven 40 minutes.",
        "Hotel breakfast buffets. I eat like it's my last day on Earth.",
        "Stationery shops. Do not let me near a new pen.",
      ],
      flirty: [
        "Spicy vodka pasta. Cook it for me and I'll do the dishes.",
        "A dark little wine bar. Bonus points if it has a fireplace.",
        "Surprise picnics. Hint, hint.",
      ],
      sincere: [
        "Live music in small venues. Tell me your best gig and I'll tell you mine.",
        "Long dinners where nobody checks their phone.",
        "Second-hand bookshops. I always leave with more than I meant to.",
      ],
    },
    avoid: ["One food word with no detail", "\"Dogs\" (everyone does)", "Something that sounds like a ransom note"],
  },
  {
    slug: "together-we-could",
    prompt: "Together, we could",
    kind: "want",
    intro: "This is your first date pitch. Make it something he could say yes to this week.",
    formula: "A doable plan + a playful stake.",
    examples: {
      funny: [
        "Go to trivia night and lose with dignity. Or win and be unbearable.",
        "Try every taco place in the city and rank them in a spreadsheet. I'm serious about the spreadsheet.",
        "Buy one houseplant each and see whose survives longest.",
      ],
      flirty: [
        "Get a drink somewhere with dim lighting and see what happens.",
        "Cook a three-course dinner. You do the starter and dessert, I'll supervise.",
        "Play mini golf, loser buys dinner. I don't plan on paying.",
      ],
      sincere: [
        "Walk somewhere new every weekend and find our favourite coffee spot.",
        "Take a pottery class and make very wonky mugs.",
        "Plan a weekend away and actually go.",
      ],
    },
    avoid: ["\"Travel the world\" (lovely, not a first date)", "\"Anything, I'm easy\"", "Plans that need a passport"],
  },
  {
    slug: "im-looking-for",
    prompt: "I'm looking for",
    kind: "want",
    intro: "Say what you want without writing a job advert. One line about the feeling, one detail about the person.",
    formula: "What you want + one small sign you've found it.",
    examples: {
      funny: [
        "Someone to split appetisers with. Long term. Like, 40 years of appetisers.",
        "A teammate for trivia, flat-pack furniture and life.",
        "Someone who'll tell me when there's spinach in my teeth. Then stay anyway.",
      ],
      flirty: [
        "Someone who makes the first move. I'll make the second.",
        "Someone who makes a Tuesday feel like a Friday.",
        "Butterflies, but the sustainable kind.",
      ],
      sincere: [
        "Something real. Someone who texts back, shows up and means it.",
        "A best friend I also want to kiss.",
        "A partner to build a calm, fun life with. Kind, curious and consistent.",
      ],
    },
    avoid: ["Only saying what you don't want", "A list of non-negotiables", "One word on its own"],
  },
  {
    slug: "dating-me-is-like",
    prompt: "Dating me is like",
    kind: "about",
    intro: "A metaphor prompt. Funny works best here, but the comparison should say something true about you.",
    formula: "Dating me is like [thing] because [true trait].",
    examples: {
      funny: [
        "A group project, except I actually do my half.",
        "A sourdough starter. Needs attention, totally worth it.",
        "Getting a golden retriever, but I can cook.",
      ],
      flirty: [
        "A good playlist. You'll keep coming back.",
        "Dessert. You'll say you're full, then you'll want more.",
        "A long weekend. Fun, a little reckless and over too fast.",
      ],
      sincere: [
        "Coming home after a long trip. Comfy, warm and someone's made tea.",
        "A good friendship with better hugs.",
        "A slow Sunday. No rush, lots of laughing.",
      ],
    },
    avoid: ["\"A rollercoaster\" (that's a warning, not a pitch)", "Comparisons that need explaining", "Putting yourself down"],
  },
  {
    slug: "my-most-irrational-fear",
    prompt: "My most irrational fear",
    kind: "about",
    intro: "A soft, funny way to show some personality. Keep it light: this isn't the place for real phobias.",
    formula: "The fear + the oddly specific reason.",
    examples: {
      funny: [
        "That a duck is watching me. They're always watching.",
        "Accidentally liking a 2019 photo while I'm looking through someone's profile.",
        "Saying \"you too\" when the waiter says \"enjoy your meal\". I've done it. Twice.",
      ],
      flirty: [
        "That you'll be a better cook than me and I'll have to fall for you.",
        "Running out of things to talk about. Prove me wrong.",
        "That you'll steal my hoodie and I'll never see it again. I'd let you.",
      ],
      sincere: [
        "Deep water where I can't see the bottom. Beaches yes, open sea no thanks.",
        "Forgetting a friend's birthday. I have three reminders set.",
        "Butterflies. The insect kind. The other kind I'm fine with.",
      ],
    },
    avoid: ["Real trauma or serious phobias", "\"Commitment\" (it reads as a red flag)", "Anything too heavy for a first impression"],
  },
  {
    slug: "unusual-skills",
    prompt: "Unusual skills",
    kind: "about",
    intro: "Show him something he can test on a date. The more specific the skill, the easier the opener.",
    formula: "The skill + proof or a challenge.",
    examples: {
      funny: [
        "Naming any Taylor Swift song from the first two seconds.",
        "Parallel parking first try. Every time. Witnesses available.",
        "Finding the best taco place in any city within 20 minutes of landing.",
      ],
      flirty: [
        "Excellent back scratches. References available on request.",
        "Making a cocktail out of whatever's in your fridge.",
        "Picking the perfect restaurant. Let me prove it.",
      ],
      sincere: [
        "Remembering everyone's birthday without a calendar.",
        "Fixing things. Shelves, bikes, bad days.",
        "Making strangers feel welcome at a party.",
      ],
    },
    avoid: ["\"Sarcasm\" (not a skill)", "\"Eating\" as the joke", "Skills that read like a CV"],
  },
  {
    slug: "ill-fall-for-you-if",
    prompt: "I'll fall for you if",
    kind: "want",
    intro: "A playful condition he can actually meet. Keep it easy and fun, not a test he has to pass.",
    formula: "A small, specific thing he could do this week.",
    examples: {
      funny: [
        "You can beat me at Mario Kart. You can't, but you can try.",
        "You split the last dumpling exactly down the middle.",
        "You don't make me choose the restaurant.",
      ],
      flirty: [
        "You steal my fries on the first date and kiss me on the second.",
        "You walk on the road side without making a big deal of it.",
        "You know your coffee order and mine by date three.",
      ],
      sincere: [
        "You're the same person over text and in real life.",
        "You ask good questions and you're curious about the answers.",
        "You're kind to people who can't do anything for you.",
      ],
    },
    avoid: ["Height or income", "Asking for perfection", "A list of ten conditions"],
  },
  {
    slug: "dont-hate-me-if-i",
    prompt: "Don't hate me if I",
    kind: "starter",
    intro: "Confess a harmless quirk. It makes you relatable and gives him something to tease you about.",
    formula: "The quirk + an honest reason or a warning.",
    examples: {
      funny: [
        "Narrate what dogs are thinking when we walk past them.",
        "Ask the waiter for their recommendation and then order something else.",
        "Sing the wrong lyrics with full confidence.",
      ],
      flirty: [
        "Steal your hoodie. And your fries. And maybe your heart, we'll see.",
        "Fall asleep on you halfway through the film.",
        "Send you a meme at 2am. It means I like you.",
      ],
      sincere: [
        "Need an early night on a Friday sometimes. I'm a better person on Saturday.",
        "Cry at films, adverts and very good sandwiches.",
        "Ask a lot of questions. I'm curious about people.",
      ],
    },
    avoid: ["Real red flags dressed up as quirks", "\"Ghost you\" (even as a joke)", "Anything mean"],
  },
  {
    slug: "lets-debate-this-topic",
    prompt: "Let's debate this topic",
    kind: "starter",
    intro: "The easiest prompt to reply to, as long as the topic has two sides he can actually take.",
    formula: "A light hot take + a stake for the loser.",
    examples: {
      funny: [
        "Cereal is soup. I will not be taking questions.",
        "Breakfast for dinner is the best dinner. Loser cooks it.",
        "A hot dog is a sandwich. Bring your best argument.",
      ],
      flirty: [
        "Is it a date if we split the bill? Discuss over drinks.",
        "The window seat is the only seat. Loser buys the snacks.",
        "Best first date drink: margarita or espresso martini? Loser buys round two.",
      ],
      sincere: [
        "Is it better to be early or exactly on time? I'm an early person, convince me otherwise.",
        "Are books better than the films? Name your exception.",
        "Best season: autumn. I'm open to arguments, I'm just not expecting good ones.",
      ],
    },
    avoid: ["Politics as a first impression", "Pineapple on pizza (it has been debated to death)", "Topics that are really insults"],
  },
  {
    slug: "i-geek-out-on",
    prompt: "I geek out on",
    kind: "starter",
    intro: "Your passion makes the best openers because you'll enjoy the reply. Be specific about the nerdy bit.",
    formula: "The topic + the very specific bit you love.",
    examples: {
      funny: [
        "Airport design. Ask me about baggage carousels. Actually, don't.",
        "Reality TV reunions. I have notes. Many notes.",
        "Fonts. Yes, really. Your menu uses Comic Sans and I've noticed.",
      ],
      flirty: [
        "Making cocktails. Come over and be my taste tester.",
        "Astrology, a little. What's your rising sign? Asking for compatibility reasons.",
        "Planning trips. I'd plan ours down to the snack stops.",
      ],
      sincere: [
        "Space documentaries. I'll happily watch one about black holes on a Friday night.",
        "Baking bread. My sourdough starter has a name and I'm not embarrassed.",
        "History podcasts, especially anything about ancient Rome.",
      ],
    },
    avoid: ["\"Everything\" (that's nothing)", "A topic you can't talk about for two minutes", "Gatekeeping (\"you wouldn't get it\")"],
  },
  {
    slug: "my-love-language-is",
    prompt: "My love language is",
    kind: "want",
    intro: "Everyone knows the five love languages, so don't just name one. Show what it looks like on an ordinary day.",
    formula: "The love language + what it looks like on a Tuesday.",
    examples: {
      funny: [
        "Sending you memes at work. Four in a row means it's serious.",
        "Quality time, but specifically sitting in the same room on our phones.",
        "Sharing food. If I offer you a bite, that's basically a proposal.",
      ],
      flirty: [
        "Physical touch. A hand on my back in a crowded bar, that sort of thing.",
        "Words of affirmation. Tell me I look nice and watch me pretend I'm not blushing.",
        "Acts of service. Warm up the car for me in winter and I'm yours.",
      ],
      sincere: [
        "Quality time. Phones away, long dinner, real conversation.",
        "Acts of service. I notice the small things, like you refilling my water.",
        "Words of affirmation. I'll always tell you when you've done well.",
      ],
    },
    avoid: ["Just the name of a love language", "\"All of them\"", "Gifts as a joke about money"],
  },
  {
    slug: "green-flags-i-look-for",
    prompt: "Green flags I look for",
    kind: "want",
    intro: "Positive and specific beats a list of rules. Name the small things that tell you someone's a good one.",
    formula: "Two or three tiny behaviours that say a lot.",
    examples: {
      funny: [
        "Owns a plant that's still alive. Uses a coaster. Has a bed frame.",
        "Says \"drive safe\" and means it. Knows how to work a washing machine.",
        "Can laugh at himself. Has at least one friend he's known since school.",
      ],
      flirty: [
        "Makes the plan, picks the place, walks me to the door.",
        "Texts back in full sentences. Sends me songs he thinks I'd like.",
        "Holds eye contact a little too long. Laughs at my jokes a little too hard.",
      ],
      sincere: [
        "Close with his friends. Kind to waiters. Talks about the past without bitterness.",
        "Talks about it when things are hard. Apologises properly.",
        "Curious, consistent and good with my friends.",
      ],
    },
    avoid: ["A list of red flags instead", "Height or job requirements", "Only saying what you won't put up with"],
  },
  {
    slug: "the-key-to-my-heart-is",
    prompt: "The key to my heart is",
    kind: "want",
    intro: "Like \"the way to win me over\", but softer. A food, a small gesture or a kind of conversation all work.",
    formula: "One concrete thing + one feeling.",
    examples: {
      funny: [
        "Snacks. I'm not complicated. Sour gummy worms, specifically.",
        "A good meme sent at exactly the right moment.",
        "Remembering I hate olives and picking them off without being asked.",
      ],
      flirty: [
        "Forehead kisses and being picked up on time.",
        "A playlist made just for me. Give it an embarrassing name.",
        "Making me laugh so hard I snort. Then pretending you didn't hear.",
      ],
      sincere: [
        "Patience, a terrible pun now and then, and showing up when it counts.",
        "Being someone my friends like and my family trusts.",
        "Small, steady effort. It means more than grand gestures.",
      ],
    },
    avoid: ["\"Diamonds\" as a joke", "A food with no detail", "Something he'd need a map for"],
  },
  {
    slug: "i-want-someone-who",
    prompt: "I want someone who",
    kind: "want",
    intro: "Honest by design. Say what you want in one clear line, with one detail that makes it yours.",
    formula: "Someone who [behaviour], and [a small extra].",
    examples: {
      funny: [
        "Will split dessert with me even after saying \"I'm not hungry\".",
        "Knows the difference between \"I'm fine\" and \"I'm fine\".",
        "Can carry all the shopping bags in one trip and isn't smug about it.",
      ],
      flirty: [
        "Kisses me like we're in a film.",
        "Plans the second date before the first one ends.",
        "Notices when I've changed my hair.",
      ],
      sincere: [
        "Is kind, curious and consistent. The rest we can figure out.",
        "Makes plans and keeps them.",
        "Is as excited about my wins as I am.",
      ],
    },
    avoid: ["A list of 12 traits", "Comparisons with your ex", "Anything about his car"],
  },
  {
    slug: "a-life-goal-of-mine",
    prompt: "A life goal of mine",
    kind: "about",
    intro: "Ambition is attractive, especially when it's specific. Big or small, make it something he can ask about.",
    formula: "The goal + why, or how close you are.",
    examples: {
      funny: [
        "Get a dog and give it a very serious name, like Gerald.",
        "Become a regular somewhere. Walk in, \"the usual, please\".",
        "Finish a 1,000-piece puzzle with all 1,000 pieces still in the box.",
      ],
      flirty: [
        "Find someone to grow old and slightly chaotic with.",
        "A New Year's kiss at midnight with someone I actually like.",
        "A little house in the countryside with someone who can fix the roof.",
      ],
      sincere: [
        "Run a marathon before I'm 35. Currently on 10k, so be patient.",
        "Learn Spanish well enough to argue in it.",
        "A home that always smells like something good is cooking.",
      ],
    },
    avoid: ["\"Be happy\" (true, but nothing to reply to)", "Goals that are really bragging", "Anything that sounds like a job interview"],
  },
  {
    slug: "well-get-along-if",
    prompt: "We'll get along if",
    kind: "starter",
    intro: "A filter that doesn't feel like one. Name the shared quirk that tells you you're on the same page.",
    formula: "A small shared habit or opinion.",
    examples: {
      funny: [
        "You also think the best part of a holiday is the airport snacks.",
        "You know every word to at least one terrible 2000s song.",
        "You're also a \"leave the party without saying goodbye\" person.",
      ],
      flirty: [
        "You're okay with me stealing your fries and your hoodie.",
        "You like long dinners that turn into longer walks.",
        "You can keep up with my teasing.",
      ],
      sincere: [
        "You love your friends, call your family and like a quiet night in.",
        "You're curious about the world and kind to the people in it.",
        "You're honest, even when it's awkward.",
      ],
    },
    avoid: ["\"You're not a jerk\" (bare minimum)", "Politics", "Things every person on the app likes"],
  },
  {
    slug: "my-happy-place",
    prompt: "My happy place",
    kind: "about",
    intro: "Paint the picture. A real place with a detail tells him more than a one-word answer.",
    formula: "Where + a detail you can see, hear or taste.",
    examples: {
      funny: [
        "Target on a Tuesday night with an iced coffee and no list.",
        "The cheese aisle. Leave me there, I'll be fine.",
        "My bed at 10pm with a face mask on and a true crime documentary.",
      ],
      flirty: [
        "A rooftop bar at sunset. Better with company.",
        "Under a blanket on a cold night with someone warm next to me.",
        "The front seat of a road trip, in charge of the music.",
      ],
      sincere: [
        "My grandma's kitchen. It always smells like cinnamon.",
        "A lake in the mountains at 7am, before anyone else is up.",
        "Anywhere with my favourite people and a long table.",
      ],
    },
    avoid: ["A single word like \"the beach\"", "\"Anywhere with you\" (you haven't met)", "Places that are really bragging"],
  },
  {
    slug: "a-shower-thought-i-recently-had",
    prompt: "A shower thought I recently had",
    kind: "starter",
    intro: "A playful window into how your brain works. Light, odd and a little clever is the sweet spot.",
    formula: "One odd observation, said with total confidence.",
    examples: {
      funny: [
        "If you clean a vacuum cleaner, you become a vacuum cleaner.",
        "Nobody knows what mosquitoes are for and that should be a bigger story.",
        "We're all walking around with a skeleton inside us, being completely normal about it.",
      ],
      flirty: [
        "If we match, do our grandkids have to know we met on an app?",
        "Somebody out there will know my coffee order by heart one day. Could be you.",
        "First dates are just job interviews where you can order dessert.",
      ],
      sincere: [
        "The best conversations happen in cars. Something about not looking at each other.",
        "You never know which ordinary day will become a story you tell for years.",
        "Being a beginner at something new is underrated.",
      ],
    },
    avoid: ["A joke copied word for word from the internet", "Anything too dark", "Thoughts that need a diagram"],
  },
  {
    slug: "biggest-risk-ive-taken",
    prompt: "Biggest risk I've taken",
    kind: "about",
    intro: "A story prompt. Pick a risk with a good ending, or a funny one with a bad ending.",
    formula: "The risk + how it turned out, in one line.",
    examples: {
      funny: [
        "Ordering \"very spicy\" at a Thai restaurant. I saw my whole life flash before my eyes.",
        "Wearing white jeans to a barbecue.",
        "Telling a hairdresser to \"just do whatever you think\". Never again.",
      ],
      flirty: [
        "Sending the first message. Your move.",
        "Asking a stranger at a bar for their number. It worked. It could work again.",
        "Liking your profile. Let's see if it pays off.",
      ],
      sincere: [
        "Moving to a new city where I knew nobody. Best decision I've made.",
        "Leaving a safe job to study something I actually love.",
        "Booking a solo trip abroad. Now I can't stop.",
      ],
    },
    avoid: ["Anything illegal or dangerous", "\"Love\" on its own", "Risks that are really about money"],
  },
  {
    slug: "i-bet-you-cant",
    prompt: "I bet you can't",
    kind: "starter",
    intro: "A challenge is the fastest way to get a reply. Keep it winnable and playful.",
    formula: "A small challenge he can answer in one message.",
    examples: {
      funny: [
        "Guess my go-to karaoke song in three tries.",
        "Name a better cinema snack than popcorn.",
        "Beat my personal best of six pancakes in one sitting.",
      ],
      flirty: [
        "Send a first message I have to screenshot for the group chat.",
        "Get me to agree to a second date before the first one ends.",
        "Guess what I'd order on our first date.",
      ],
      sincere: [
        "Recommend a book I haven't read.",
        "Name a place in this city I haven't been to yet.",
        "Teach me a word in a language I don't speak.",
      ],
    },
    avoid: ["Challenges that are really insults", "\"Handle me\"", "Anything that needs a plane ticket"],
  },
  {
    slug: "my-greatest-strength",
    prompt: "My greatest strength",
    kind: "about",
    intro: "A humble brag. Pair the strength with a tiny example so it feels real, not like a job interview.",
    formula: "The strength + a small example.",
    examples: {
      funny: [
        "Finding the best snack at any gas station.",
        "Knowing exactly which friend to call for which crisis.",
        "Getting a table at a busy restaurant with a smile and \"just the two of us\".",
      ],
      flirty: [
        "Picking the perfect date spot. Test me.",
        "Making people feel like the only person in the room.",
        "Hugs. Long, strong, the good kind.",
      ],
      sincere: [
        "Loyalty. My best friends have been my best friends since we were kids.",
        "Staying calm when everyone else is panicking.",
        "Listening. I remember the little things you tell me.",
      ],
    },
    avoid: ["Interview answers (\"I'm a perfectionist\")", "Bragging about money or looks", "\"Too many to list\""],
  },
  {
    slug: "the-one-thing-you-should-know-about-me-is",
    prompt: "The one thing you should know about me is",
    kind: "about",
    intro: "A headline about you. Lead with something true, specific and easy to ask about.",
    formula: "A fact + why it matters, or a joke warning.",
    examples: {
      funny: [
        "I will make us late for anything if there's a dog to say hi to on the way.",
        "I'm always cold. Bring a jacket. Bring two.",
        "My friends call me the group's mom and I've made peace with it.",
      ],
      flirty: [
        "I like being asked out properly. Bonus points for a plan.",
        "I'll pretend I'm not into you for exactly one date.",
        "I'm very competitive at board games and very gracious when I win.",
      ],
      sincere: [
        "Family comes first, and I'm close with mine.",
        "I'm a morning person and I'll try to convert you.",
        "I take my friendships seriously. Expect to meet my best friend early.",
      ],
    },
    avoid: ["Telling him to ask instead of telling him something", "Red flags framed as warnings", "Something that's really about your ex"],
  },
  {
    slug: "first-round-is-on-me-if",
    prompt: "First round is on me if",
    kind: "starter",
    intro: "A playful dare with a reward. Make the condition something he can answer in his first message.",
    formula: "A small dare or test + you buying the drink.",
    examples: {
      funny: [
        "You can name all five Spice Girls without looking it up.",
        "You can beat me at darts. You can't, but I'll still buy the drink.",
        "You know the difference between a latte and a flat white.",
      ],
      flirty: [
        "You make me blush with your first message.",
        "You pick a bar I haven't been to.",
        "You show up on time. That's it. That's the bar.",
      ],
      sincere: [
        "You tell me the best book you read this year.",
        "You know a hidden gem restaurant in this city.",
        "You've got a good story about your worst travel day.",
      ],
    },
    avoid: ["Conditions about looks", "Height", "Anything that sounds like a test he'll fail"],
  },
  {
    slug: "this-year-i-really-want-to",
    prompt: "This year, I really want to",
    kind: "about",
    intro: "Made for January. Share a goal he could join in with, or cheer you on for.",
    formula: "The goal + an invitation or a progress update.",
    examples: {
      funny: [
        "Drink more water. I said this last year. And the year before.",
        "Use my air fryer for something other than fries.",
        "Go to bed before midnight at least twice.",
      ],
      flirty: [
        "Go on more dates with someone worth a second one.",
        "Learn to salsa dance. Partner needed, toes at risk.",
        "Take a trip somewhere warm with someone fun.",
      ],
      sincere: [
        "Run my first half marathon. Cheerleaders welcome.",
        "Read 20 books. I'm taking recommendations.",
        "Learn to cook properly. Not just pasta. Okay, mostly pasta.",
      ],
    },
    avoid: ["\"Find love\" as the whole answer", "Goals that are really complaints", "Ten resolutions in a row"],
  },
  {
    slug: "i-wont-shut-up-about",
    prompt: "I won't shut up about",
    kind: "starter",
    intro: "Your current obsession. It gives him an easy question and shows what lights you up.",
    formula: "The obsession + a warning or an invitation.",
    examples: {
      funny: [
        "My sourdough starter. His name is Doughvid and he's thriving.",
        "The reality show I swore I wouldn't watch. I'm on season four.",
        "The best sandwich in this city. I'll take you there and make you agree.",
      ],
      flirty: [
        "The concert I'm going to next month. Need a plus one.",
        "A restaurant I'm dying to try. You in?",
        "You, probably, if this goes well.",
      ],
      sincere: [
        "The book I just finished. Ask me and I'll lend it to you.",
        "My niece. She's three and the funniest person I know.",
        "Running. I just did my first 10k and I'm a different person.",
      ],
    },
    avoid: ["Your ex", "Work drama", "Your star sign as your whole personality (a little is fine)"],
  },
];

export function promptBySlug(slug: string): PromptPage | undefined {
  return PROMPTS.find((p) => p.slug === slug);
}

/** How many example answers the library holds (shown in titles, so it is always counted, never typed). */
export function exampleCount(): number {
  return PROMPTS.reduce((n, p) => n + TONES.reduce((m, t) => m + p.examples[t].length, 0), 0);
}

/** Prompts of one kind, in library order. */
export function promptsOfKind(kind: PromptKind): PromptPage[] {
  return PROMPTS.filter((p) => p.kind === kind);
}
