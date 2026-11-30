import type { QuizDefinition } from "../types";
import { makeCanOrWontProducts } from "./can-or-wont-products";
import { resolveCanOrWont } from "./boyfriend-dumb";

// Quiz: "Is My Girlfriend Dumb… or Just a Silly Goose?" (/quiz/is-my-girlfriend-dumb)
// Mirror of the boyfriend edition: same 4 fronts, same result ids, same tie-to-mixed rule (resolveCanOrWont),
// same paid products with "she" wording. Takers are boyfriends teasing back, women testing it on themselves and
// same-sex couples, so the copy never assumes the taker's gender. No "damsel" stereotypes: no spiders, gas
// pumps, parking or jars; every behaviour mirrors one a boyfriend could have.

const opts = (a: string, b: string, c: string) => [
  { key: "A" as const, text: a, points: 2 },
  { key: "B" as const, text: b, points: 1 },
  { key: "C" as const, text: c, points: 0 },
];

const products = makeCanOrWontProducts({ he: "she", him: "her", his: "her", himself: "herself", partner: "girlfriend" });

export const girlfriendDumbQuiz: QuizDefinition = {
  id: "is-my-girlfriend-dumb",
  title: "Is My Girlfriend Dumb… or Just a Silly Goose?",
  subtitle:
    "12 suspiciously specific moments, from the keys she “can't find” to “just tell me what to do.” Lovable chaos or quiet mastermind? Works about your girlfriend, or, bravely, about yourself.",
  basis:
    "Built on the difference between strategic (“weaponized”) incompetence, where a job done badly gets handed back, and genuine trouble with planning and remembering, which shows up everywhere. The deciding question, how someone responds once the cost is clear, follows Laura Danger's Psychology Today column (2026). Nothing here is about gender: the same questions work for any couple.",
  seo: {
    titleTag: "Is My Girlfriend Dumb or Just Chaotic? Free 2-Minute Quiz",
    metaDescription:
      "Is your girlfriend dumb, or just a silly goose? 12 painfully specific moments, from the lost keys to “just tell me what to do.” Free result, no sign-up.",
  },
  shortName: "Is My Girlfriend Dumb?",
  introBadge: "12 moments · about 2 min · free result",
  introNote:
    "Fair to her: every question has a “genuinely can't” answer, and a tie never gets the harshest verdict. We're not asking if she's stupid. We're asking what happens after you point it out.",
  startLabel: "Start: question 1 is the keys one →",
  milestones: {
    4: "3 down, 9 to go. Next up: the oat milk incident.",
    7: "Past halfway. This one's the big tell.",
    10: "Last 3. Your answers stay on your phone, so be honest.",
  },
  scoring: "dominant",
  resolveResult: resolveCanOrWont,
  scoreText: { template: "{A} won't · {B} can't · {C} did it", barLetter: "A" },
  // Q7 (reaction once the cost is clear) is the single strongest tell, then the exact lines she says.
  tellPriority: [7, 11, 12, 3, 5, 10, 6, 2, 1, 4, 9, 8],
  // "Can't" receipts quote the funniest chaos first; "won't" receipts keep the impact question first.
  tellPriorityByLetter: { B: [4, 2, 8, 9, 5, 1, 6, 10, 3, 11, 12, 7] },
  shareMode: "self",
  shareText: "Took the “Is My Girlfriend Dumb?” quiz. Verdict: {title} ({label}). Score: {score}. {shareLine} 🪿 Take it about yours: {url}",
  patternNames: { A: "Can, but won't", B: "Silly goose chaos", C: "Just does it" },
  dimensions: [
    {
      id: "errands",
      name: "Errands",
      verdicts: {
        A: "In your answers, errands boomerang back to you as calls, photos and questions. Sending her costs you more than going yourself, so you've stopped asking.",
        B: "Genuine chaos with good intentions: keys in the fridge, a cactus instead of milk. She tries; she just needs a list to do the remembering.",
        C: "She finds her own keys, buys the right thing and handles the sick-day shift. No live video support required.",
      },
    },
    {
      id: "housework",
      name: "Housework",
      verdicts: {
        A: "Half-done is how a job gets handed back: you quietly finish it, it's officially yours again, and the loop has worked one more time.",
        B: "Real effort, wrong target: two hours on the showerhead, none on the toilet. She needs a finish line, not a lecture.",
        C: "When she cleans, it's actually clean, and it stays her job.",
      },
    },
    {
      id: "planning",
      name: "The planning nobody sees",
      verdicts: {
        A: "She remembers what matters to her and forgets what runs the household. The dates, the bookings and her own admin live in your head.",
        B: "Dates and deadlines genuinely fall out of her head, her own included. Sweet, but it makes you her calendar.",
        C: "She carries her share of the thinking, not just the doing. That's rarer than it should be.",
      },
    },
    {
      id: "pushback",
      name: "When you point it out",
      verdicts: {
        A: "When you name the cost or hand a job over, it comes straight back to you. Of everything in this quiz, that reaction is the clearest tell.",
        B: "She's sorry and means it, then does it again. The will is there; the follow-through isn't. Systems, not speeches.",
        C: "Tell her once and she changes it. That's the whole difference between can't-or-won't and a partner.",
      },
    },
  ],
  questions: [
    {
      id: 1,
      dimension: "errands",
      prompt: "She's running late and calls out, “Have you seen my keys?!”",
      options: opts(
        "On the hook by the door, as always. She didn't even look before asking.",
        "In the fridge, next to the butter. She has no memory of putting them there.",
        "She checks her bag, her coat and the hook, and finds them on her own.",
      ),
    },
    {
      id: 2,
      dimension: "housework",
      prompt: "She says she “emptied the dishwasher.”",
      options: opts(
        "Half is still in it. The rest is stacked on the counter ‘for you to put away.’",
        "All put away. The mugs are in the oven, for reasons she can't explain.",
        "Every single thing is back where it actually lives. Even the awkward lids.",
      ),
    },
    {
      id: 3,
      dimension: "planning",
      prompt: "She knows the name of every dog at the park. Your mom's birthday?",
      options: opts(
        "‘You know I'm terrible with dates.’ She never misses a concert presale.",
        "She forgets her own mom's birthday too. And her passwords. All of them.",
        "It's in her calendar with a reminder, and she even picks out the card.",
      ),
    },
    {
      id: 4,
      dimension: "errands",
      prompt: "You text her: “Can you grab oat milk on the way home?”",
      options: opts(
        "Three calls from the store, five blurry photos, and she brings the wrong one.",
        "No oat milk. A cactus, a frozen pizza and the proudest face you've ever seen.",
        "The oat milk you like, grabbed on the way home, and not a single phone call.",
      ),
    },
    {
      id: 5,
      dimension: "housework",
      prompt: "Your favorite hoodie ends up in her laundry load.",
      options: opts(
        "It comes out kid-sized. ‘I'm just bad at laundry.’ She hasn't been asked since.",
        "One red sock got in. Everything's pink, and she's genuinely devastated about it.",
        "She checks the label, or leaves it out because she isn't sure. Hoodie survives.",
      ),
    },
    {
      id: 6,
      dimension: "planning",
      prompt: "You're planning a trip together.",
      options: opts(
        "‘Whatever you want!’ to every question. Then she has notes on the Airbnb.",
        "She excitedly books flights for the wrong month. Non-refundable, obviously.",
        "She takes half the planning, the stay or the travel, and actually books it.",
      ),
    },
    {
      id: 7,
      dimension: "pushback",
      prompt: "You calmly tell her that her shortcut cost you an afternoon of fixing it.",
      options: opts(
        "She shrugs and says, ‘If you don't like how I do it, do it yourself.’",
        "She's genuinely sorry. Next week, she does the exact same thing again.",
        "She says sorry, asks what went wrong, and does it differently next time.",
      ),
    },
    {
      id: 8,
      dimension: "errands",
      prompt: "You're in bed with a fever and ask her to handle dinner and the pharmacy.",
      options: opts(
        "Nine texts: what to order, where the thermometer is, can she still go out?",
        "She brings soup, a heating pad, a get-well balloon and the wrong medicine.",
        "Dinner's handled, meds are on the nightstand, and you actually get to sleep.",
      ),
    },
    {
      id: 9,
      dimension: "housework",
      prompt: "She says she “cleaned the bathroom.”",
      options: opts(
        "The mirror sparkles. The toilet, shower and floor are apparently still yours.",
        "She spent two hours descaling the showerhead. The toilet remains untouched.",
        "Toilet, shower, sink and floor are actually clean, and the trash is out too.",
      ),
    },
    {
      id: 10,
      dimension: "planning",
      prompt: "Your trip abroad is in six weeks. Her passport?",
      options: opts(
        "It's expired, and somehow it's on you: ‘Why didn't you remind me?’",
        "She was certain it ran until 2031. It ran until 2021. Still in shock.",
        "She checked months ago, renewed it, and it's already in the drawer.",
      ),
    },
    {
      id: 11,
      dimension: "pushback",
      prompt: "You point out you've done the grocery shopping for a year and ask her to take it over.",
      options: opts(
        "‘But you're just better at it.’ Somehow the groceries are still yours.",
        "‘Yes! Love that!’ She's forgotten the whole conversation by Thursday.",
        "She asks what you usually get, and from then on it's simply her job.",
      ),
    },
    {
      id: 12,
      dimension: "pushback",
      prompt: "You walk her through paying one of the shared bills online. Once.",
      options: opts(
        "Next month: ‘Just tell me what to do.’ And the month after. And after that.",
        "She nods like it's a NASA briefing, then forgets half of it by Tuesday.",
        "She says ‘got it,’ and next month it's paid before you even think of it.",
      ),
    },
  ],
  results: [
    {
      id: "weaponized",
      key: "A",
      title: "Selectively Helpless",
      label: "Can, But Won't",
      blurb: "She's not dumb. But in your answers, being ‘bad at it’ keeps working out great for her, and terribly for you.",
      summary:
        "Your answers show help that stops exactly where it would take work off your plate: a pattern you can test, not a verdict on who she is.",
      teaser: "Where it's “won't” on each front, with your answers quoted back, and the 7-day plan that hands it back without a fight.",
      paywallHeadline:
        "She runs meetings at work. So why can't she find her own keys? See exactly where it's “won't,” and how to hand it back without starting a fight.",
      receiptLetters: ["A"],
      receiptIntro: "Your biggest tell",
      shareLine: "Turns out I'm her unpaid project manager.",
    },
    {
      id: "golden-retriever",
      key: "B",
      title: "Certified Silly Goose",
      label: "Lovable Chaos",
      blurb: "Honk. Zero malice, zero planning, 100% vibes. If she's hiding something, it's your keys, and she doesn't know where they are either.",
      summary:
        "Your answers show real chaos, not strategy: she's like this everywhere, and she's trying. The catch: you've quietly become her calendar, her memory and her backup brain.",
      teaser: "Which jobs her brain drops on each front, and the 7-day plan that moves the remembering out of your head.",
      paywallHeadline:
        "She's not scamming you. But you've become her calendar, her memory and her backup brain. See which jobs her brain drops, and how to stop catching them.",
      receiptLetters: ["B"],
      receiptIntro: "Your silliest-goose answer",
      shareLine: "I'm dating a silly goose, and I'm also her calendar.",
    },
    {
      id: "selective",
      title: "Sweet But Selective",
      label: "Half Can't, Half Won't",
      blurb: "Sweet, funny, and somehow never the one doing the dishes. Some of it is real chaos. Some of it is very convenient chaos.",
      summary:
        "Your answers don't fit one box. She's capable, she's sweet, and some jobs still land back on you a little too conveniently. The useful part is knowing which ones.",
      teaser: "Which fronts are “can't” and which are “won't,” and a 7-day plan that tests both.",
      paywallHeadline:
        "Some of it's chaos, some of it's convenient. See which fronts are “can't” and which are “won't,” so you know what to hand back and what just needs a system.",
      receiptLetters: ["A", "B"],
      receiptIntro: "Your most convenient bit of chaos",
      shareLine: "Half silly goose, half very good lawyer.",
    },
    {
      id: "competent",
      key: "C",
      title: "Functioning Adult",
      label: "Keeper",
      blurb: "False alarm. She finds her own keys, renews her own passport and empties the dishwasher like she's seen one before. Keep her.",
      summary: "Your answers show a partner who does her share, thinking included. Screenshot it for the group chat; someone in there needs proof it's possible.",
      teaser: "How she scored on all 4 fronts, and a 7-day check-in that keeps it this fair when life gets busy.",
      paywallHeadline:
        "She passed. Want the receipts? Your scorecard shows all 4 fronts, any answer worth a five-minute chat, and a 7-day check-in for keeping it this fair.",
      receiptLetters: ["C"],
      receiptIntro: "Proof she's a keeper",
      shareLine: "She renews her own passport. I'm not crying, you are.",
    },
  ],
  unlock: {
    id: "girlfriend-scorecard",
    name: "Her Can't-or-Won't Scorecard",
    subtitle: "4 verdicts with your receipts · the reaction decoder · the 7-Day Can't-or-Won't Week",
    price: 1.99,
    bullets: [
      "Can't or won't, on all 4 fronts: errands, housework, the planning nobody sees, and what she does when you point it out.",
      "Your receipts: every flagged answer quoted back under its verdict, so you can say “here's the pattern” instead of “you never help.”",
      "The “What her reaction means” decoder: 8 reactions you might get when you hand a job back, from “Just tell me what to do” to the thank-you parade, and what each one tells you.",
      "The 7-Day Can't-or-Won't Week: hand back 3 whole jobs, say one line on Day 3 (written out word for word), then watch. By Day 7 you'll have seen what she does when the job is really hers.",
      "Signs it's working vs. signs it isn't, plus 8 good first jobs to hand back. A pattern check from your answers, not a diagnosis of her.",
    ],
  },
  orderBump: {
    id: "girlfriend-comeback-scripts",
    name: "The “You're Just Better at It” Comeback Pack",
    subtitle: "12 lines she actually says, each with a calm reply and a firmer follow-up",
    price: 2.99,
    bullets: [
      "12 lines she actually says, each with a calm reply and a firmer follow-up",
      "The Who-Does-What list, thinking jobs included, to fill in together",
    ],
    pitch:
      "12 word-for-word replies to the lines you keep hearing, from “Why didn't you remind me?” to “I'm just bad at laundry,” each with a calm version and a firmer one for when she tries it twice. Plus the Who-Does-What list to fill in together.",
  },
  playbooks: products.playbooks,
  scriptPack: products.scriptPack,
  faq: [
    {
      q: "Is my girlfriend dumb, or just a silly goose?",
      a: "Usually neither. “Silly goose” is affectionate slang for someone goofy, scattered and sweet. This quiz sorts what you've seen into patterns: genuine chaos (she can't), selective helplessness (she can, but the job keeps landing back on you), a mix of both, and functioning adult. The deciding question is what she does once you show her what a mistake cost you. It describes a pattern; it can't read anyone's mind.",
    },
    {
      q: "What is weaponized incompetence, and can girlfriends do it too?",
      a: "Anyone can. It means doing a job badly, or asking endless questions about it, so it gets handed back to someone else. It isn't a gender thing: the pattern and the test are the same whoever does it. Can she do similar things elsewhere, at work or for friends? And what happens after you point out what it cost you?",
    },
    {
      q: "Can I take this quiz about myself?",
      a: "Yes, and it's the bravest way to take it. Answer with what you actually do, not what you'd like to do. Then dare your partner to take it about you, and compare.",
    },
    {
      q: "Does it work for same-sex couples?",
      a: "Yes. Nothing in the questions assumes who's asking. Everything is about habits around errands, housework, plans and what happens when you push back.",
    },
    {
      q: "Is my girlfriend too dumb for me?",
      a: "Usually the real question is respect, not IQ. Some checks: Does she take you seriously when you explain something? Is she curious, and does she learn from mistakes? Can you talk about the things that matter to you? Do you feel like her partner, or her manager? A gap in trivia or book smarts is common and rarely the problem. Feeling like you have to think for both of you is. If that's the one, your result shows where it's happening.",
    },
    {
      q: "What's in the €1.99 scorecard?",
      a: "Your verdict on each of the 4 fronts with the answers behind it quoted back, a decoder for what her reaction means, and the 7-Day Can't-or-Won't Week: hand back 3 whole jobs, one line to say on Day 3, and what to watch each day. It's a one-time €1.99 with no subscription, and the basic result is always free.",
    },
  ],
  related: {
    title: "Is My Boyfriend Dumb… or Just Playing Dumb?",
    href: "/is-my-boyfriend-stupid",
    cta: "Dare them to take the boyfriend version.",
  },
};
