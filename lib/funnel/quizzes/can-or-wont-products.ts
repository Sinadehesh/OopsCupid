import type { ExtraSection, Playbook, ScriptPack } from "../types";

// Paid content for both Can't-or-Won't editions ("Is My Boyfriend Dumb?" and "Is My Girlfriend Dumb?").
// One source, two sets of pronouns. The taker is always "you"; the partner is {he}/{him}/{his}.
// Principles: hand back whole jobs (notice, plan, do, follow up), say it once, don't rescue, no games.
// Everything describes what she will see and do, never what the partner will do, and never diagnoses anyone.

/** Result ids shared by both editions, so these playbooks key correctly in either quiz. */
export const CAN_OR_WONT_RESULT_IDS = ["weaponized", "golden-retriever", "selective", "competent"] as const;
export type CanOrWontResultId = (typeof CAN_OR_WONT_RESULT_IDS)[number];

export interface PartnerWords {
  /** Subject pronoun: "he" / "she". */
  he: string;
  /** Object pronoun: "him" / "her". */
  him: string;
  /** Possessive: "his" / "her". */
  his: string;
  /** Reflexive: "himself" / "herself". */
  himself: string;
  /** "boyfriend" / "girlfriend". */
  partner: string;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function makeCanOrWontProducts(w: PartnerWords): {
  playbooks: Record<CanOrWontResultId, Playbook>;
  scriptPack: ScriptPack;
} {
  const { he, him, his, himself, partner } = w;
  const He = cap(he);
  const His = cap(his);

  /* ---------------------------------------------------------------- shared extras */

  const decoder = (intro: string): ExtraSection => ({
    title: `What ${his} reaction means`,
    intro,
    items: [
      {
        label: "“Okay. What do you usually get?” (and then it's handled)",
        text: "The best answer there is. Questions on day one are what learning looks like. Count how many are left by Day 5.",
      },
      {
        label: "“Just tell me what to do.”",
        text: `${He}'s offering to do tasks, not to own the job. Normal as a first reaction. If ${he} still needs a list from you a week later, the thinking never moved.`,
      },
      {
        label: "“You're just better at it.”",
        text: "A compliment that hands the job straight back. Once is a reflex. Repeated after you've clearly handed it over, it's the strongest “won't” signal on this list.",
      },
      {
        label: "“If you don't like how I do it, do it yourself.”",
        text: "This turns “that cost me an afternoon” into “then it's yours.” Once is a bad mood. Every time is your answer.",
      },
      {
        label: "Genuinely sorry, then the exact same thing next week",
        text: "Usually “can't”: the will is there, the remembering isn't. Fix it with a system (an alarm, a list, a fixed day), not a bigger talk.",
      },
      {
        label: "“Why are you making this a big deal?”",
        text: "Shrinks the cost instead of the problem. Say the cost once, plainly (“It took me three hours”), then leave it there instead of arguing about the size of it.",
      },
      {
        label: "Does it badly, then waits",
        text: `The job is being returned to sender. Don't redo it. If ${he} fixes it ${himself} later, that's progress. If ${he} waits you out, that's the pattern.`,
      },
      {
        label: "Does it, then needs a thank-you parade",
        text: `Fine at first. If every shared chore still needs applause by Day 7, the home is still being treated as your job that ${he}'s helping with.`,
      },
    ],
  });

  const jobs = (intro: string): ExtraSection => ({
    title: "8 good first jobs to hand back",
    intro,
    items: [
      { label: "Groceries", text: "Noticing what's low, the list, the store run, putting it all away." },
      { label: `${His} own laundry`, text: "Basket to drawer, including knowing what can't go in the dryer." },
      { label: "Trash & recycling", text: "Including knowing which night it goes out, without being told." },
      { label: `${His} own appointments`, text: "Dentist, doctor, haircut: booking, remembering, going." },
      { label: `Birthdays on ${his} side`, text: "Remembering, the gift, the card, the message on the day." },
      { label: "One dinner a week", text: "Deciding, buying, cooking and clearing up. All four." },
      { label: "One recurring bill", text: "Setting it up, paying it, noticing when the amount changes." },
      { label: "The next weekend plan", text: "Picking it, booking it, telling you when to be ready." },
    ],
  });

  const litmusName = "The 7-Day Can't-or-Won't Week";

  /* ---------------------------------------------------------------- playbooks */

  const weaponized: Playbook = {
    headline: `${He} can do it. In your answers, the help stops exactly where it would take work off your plate.`,
    whatsHappening: [
      "Your answers keep landing on the same loop: a job gets done badly, or comes back to you as a stream of questions, you step in because it's faster, and the job quietly becomes yours for good. Every rescue teaches the loop that it works. That's what people mean by weaponized incompetence, whether or not anyone planned it.",
      `The tell is the contrast: capable where it matters to ${him}, lost exactly where it would help you. The deciding question is what happens once you name the cost. Laura Danger, writing in Psychology Today, puts it in one line: what matters is how someone responds once the impact is clear. Your scorecard below shows what your answers say about that, front by front.`,
      `Sociologist Allison Daminger describes the invisible half of housework: anticipating what's needed, weighing options, deciding and checking it got done. Even when ${he} does a task, you're often still doing the thinking. That's why this week hands back whole jobs, thinking included, and then you watch. It isn't a diagnosis of ${him}. It's something you'll be able to see.`,
    ],
    litmusName,
    litmus: [
      {
        day: 1,
        title: "Write the invisible list",
        action:
          "Spend 10 minutes listing every recurring job at home, including the thinking ones: noticing you're low on milk, booking the dentist, remembering birthdays. Put an initial next to each for who does it now.",
        watch: "How many lines are yours, start to finish. That number is the real problem, not the dishes.",
      },
      {
        day: 2,
        title: "Pick 3 whole jobs",
        action: "Choose 3 jobs from the list of 8 above (or your own) to hand over completely: notice, plan, do, follow up. Not “help with.” Own.",
        watch: `Pick jobs like ones ${he} already handles elsewhere in life (at work, for friends, for a hobby). That's what makes this a fair look at can't vs. won't.`,
      },
      {
        day: 3,
        title: "Say it once, calmly",
        action:
          "At a calm moment (not mid-argument, not by text), say: “I've been carrying the planning for almost everything at home, and I'm tired. From now on I'd like you to fully own the groceries, your laundry and the trash: noticing, planning and doing. I won't remind you, and if something slips I'll leave it for you to sort out, because the reminding and the rescuing are the parts I'm handing over.” Swap in your 3 jobs.",
        watch: `Whether ${he} negotiates the details (good: that's ownership starting) or waves the whole idea away (telling).`,
      },
      {
        day: 4,
        title: "Answer once, then hand it back",
        action: "If you're asked how, answer once, clearly. The second time: “You've got this. Whatever you decide is fine.”",
        watch: "Does the question storm shrink or grow? More questions after a clear answer is the job trying to come home to you.",
      },
      {
        day: 5,
        title: "Don't rescue",
        action: "If something goes wrong (wrong brand, missed trash night), leave it, exactly as you said on Day 3. Don't redo it, don't remind, don't sigh loudly near it.",
        watch: `Whether ${he} fixes it or waits. Fixing it is the best sign you'll get all week. Waiting you out is the pattern showing itself.`,
      },
      {
        day: 6,
        title: "Notice one win out loud",
        action: "Say one specific thank-you for something handled without a reminder. Not for “helping”: for owning it.",
        watch: "Ownership grows when it's noticed, not when it's supervised.",
      },
      {
        day: 7,
        title: "Check your headspace",
        action: "Look at your 3 jobs. How many happened without you thinking about them? Then read the two lists below.",
        watch: "The measure is how much less you had to think, not how perfectly it was done.",
      },
    ],
    stayLabel: "Signs it's working",
    walkLabel: "Signs it isn't",
    stay: [
      "At least one of the 3 jobs happened all week without a reminder.",
      `${He} asked questions early, then stopped needing to.`,
      `When something went wrong, ${he} fixed it ${himself}.`,
      `${He} brought up one of the jobs before you did.`,
    ],
    walk: [
      "All 3 jobs slid back to you within days.",
      "The mistakes got bigger once you stopped rescuing.",
      "Day 3 got “do it yourself” or “you're nagging” instead of a conversation.",
      "You're more tired on Day 7 than on Day 1, not less.",
    ],
    closing: `You can't make anyone want to share the load. You can stop carrying it for ${him}, and see clearly what happens when you put it down. By Day 7, you'll know more than you did last week.`,
    extras: [
      decoder("When you hand a job back, the first reaction is noise. The second and third are signal. Here's how to read them."),
      jobs(`Whole jobs, start to finish. Pick 3 where a mistake is annoying, not a disaster, and where ${he} already does something similar elsewhere in life.`),
    ],
  };

  const golden: Playbook = {
    headline: `${He}'s not scamming you. ${His} brain drops things, and you've become the backup drive.`,
    whatsHappening: [
      `Your answers describe chaos that shows up everywhere, not just around chores: ${his} own appointments, ${his} own family's birthdays, the thing ${he} went to the store for. That pattern usually means planning and remembering are genuinely hard for ${him}, not that it's a strategy.`,
      `That's not malice, but it still costs you. When one person becomes the other's memory, calendar and reminder service, resentment builds even when everyone means well. And nagging won't fix it, because ${he}'ll forget the nagging too.`,
      `What works is moving the remembering out of your head and into systems: a shared calendar ${he} fills in, a list on ${his} phone, jobs tied to fixed days. If the chaos frustrates ${him} too and shows up at work, talking to a doctor about focus and organization can be worth it. A quiz can't tell you why. It can show you how much you're carrying.`,
    ],
    litmusName,
    litmus: [
      {
        day: 1,
        title: `List what you remember for ${him}`,
        action: `Write down everything you track on ${his} behalf: appointments, bills, birthdays, what's in the fridge, where ${his} keys are.`,
        watch: `How much space it takes up. Show ${him} the list; there's a good chance ${he} has no idea.`,
      },
      {
        day: 2,
        title: "Pick 3 jobs, and a system for each",
        action:
          "Choose 3 jobs from the list of 8 above. Give each one a system: trash night gets a phone alarm, groceries get a shared list, appointments go in a shared calendar with two alerts.",
        watch: `Pick systems ${he}'d actually open. The simplest one wins every time.`,
      },
      {
        day: 3,
        title: "Say it once, kindly",
        action:
          "Say: “I love how you are, and somewhere along the way I became your calendar. I'd like you to own the trash, the groceries and your own appointments, with alarms and a shared list doing the remembering instead of me. Can we set it up together tonight?” Swap in your 3 jobs.",
        watch: `Does ${he} want to set it up with you (great), or hand you ${his} phone (that's still you)?`,
      },
      {
        day: 4,
        title: `Set it up together, ${he} types`,
        action: `Sit next to ${him} while ${he} enters the alarms, the list and the calendar alerts on ${his} own phone. You suggest; ${he} types.`,
        watch: `Systems ${he} builds ${himself} tend to stick. Ones you build for ${him} quietly become yours to maintain.`,
      },
      {
        day: 5,
        title: "Let the system remind, not you",
        action: "If something slips, don't fill in for the alarm. Ask instead: “What would have caught that?”",
        watch: "Fix the system together, not the person. Chaos that tries will tweak the alarm; that's the good sign.",
      },
      {
        day: 6,
        title: "Celebrate one win",
        action: "Point out one thing that got handled through the system, out loud, with enthusiasm.",
        watch: "Lovable chaos runs on praise. Use it shamelessly.",
      },
      {
        day: 7,
        title: "Review together",
        action: "Ask: what worked, what didn't? Change one thing, not five. Then read the two lists below.",
        watch: `Whether ${he}'s interested in improving the system, or leaves it for you to run.`,
      },
    ],
    stayLabel: "Signs it's working",
    walkLabel: "Signs it's drifting into “won't”",
    stay: [
      `${He} puts things in the calendar ${himself}.`,
      `${He} uses the list without being told.`,
      `${He} was bothered that you'd been carrying it, and wants to fix it.`,
    ],
    walk: [
      "The systems quietly became yours to maintain.",
      "“That's just how I am,” with no interest in changing anything.",
      "A few weeks in, you're still the only reminder that works.",
    ],
    closing: `A chaotic ${partner} who tries is a very different thing from one who doesn't. A week of systems shows you which you have, and gives you back some headspace either way.`,
    extras: [
      decoder("With a mostly-“can't” pattern, most reactions will be warm. The useful signal is what happens on Day 5, once the systems are doing the reminding instead of you."),
      jobs("Pick 3 and give each one a system: an alarm, a shared list or a fixed day. The system does the remembering, not you."),
    ],
  };

  const selective: Playbook = {
    headline: "Some of it is genuine chaos. Some of it is very convenient chaos. This week sorts out which is which.",
    whatsHappening: [
      `Your answers don't fit one box. There's real effort or real chaos in there, and also enough “can, but won't” to notice. That's the hardest pattern to call: the good stuff earns ${him} the benefit of the doubt, and you end up stretching it over everything, including the jobs ${he} could do fine.`,
      `Your scorecard just below shows which front leans which way. A rule of thumb: where ${he}'s sorry and then repeats it, it's probably can't, and systems help. Where the job comes back to you with a sigh, a question storm or “do it yourself,” it's probably won't, and the fix is handing it back cleanly and not rescuing.`,
      `So this week you hand back 3 jobs: one from a “won't” front with no help attached, one from a “can't” front with a system attached, and one you're unsure about. Then you watch what happens to each. None of it is a diagnosis. It's what you'll see.`,
    ],
    litmusName,
    litmus: [
      {
        day: 1,
        title: "Sort the list",
        action:
          "List the recurring jobs at home, thinking jobs included. Mark each one CAN'T (genuinely drops it), WON'T (can, but it keeps coming back to you) or ? (not sure yet). Use your scorecard above as a guide.",
        watch: "Most lists have both. The WON'Ts are what this week is really about.",
      },
      {
        day: 2,
        title: "Pick 3 jobs: one WON'T, one CAN'T, one ?",
        action: "Give the CAN'T job a system (an alarm, a shared list, a fixed day). Give the WON'T job nothing but trust. Leave the ? job plain.",
        watch: "Choose jobs where a mistake is annoying, not a disaster.",
      },
      {
        day: 3,
        title: "Say it once",
        action:
          "Say: “I'm carrying most of the planning at home and I'm worn out. I'd like you to fully own three things: the groceries, the trash and your own appointments. Noticing, planning, doing. I'll help set up a reminder for trash night; the rest is yours, and I won't be reminding you or fixing things if they slip.” Swap in your 3 jobs.",
        watch: `Negotiating the details is good. Waving the idea away is telling.`,
      },
      {
        day: 4,
        title: "Answer once",
        action: "Answer any how-to question once, clearly. After that: “Your call, I trust you.”",
        watch: "Does the CAN'T job's system help? Do the WON'T job's questions shrink or multiply?",
      },
      {
        day: 5,
        title: "Don't rescue either job",
        action: "If something slips, leave it. Don't redo, don't remind.",
        watch: `The CAN'T job slipping and ${him} fixing the system: can't, and fixable. The WON'T job slipping and ${him} waiting for you: won't.`,
      },
      {
        day: 6,
        title: "Thank the wins",
        action: "Name one thing that got handled without you. Specific, not gushing.",
        watch: "Ownership grows when it's noticed.",
      },
      {
        day: 7,
        title: "Score each job in one word",
        action: "For each of your 3 jobs, write one word: owned, slipped-and-fixed, or came-back-to-me. Then read the two lists below.",
        watch: "Two or more “came back to me” means the convenient chaos is winning. Mostly owned or fixed means the chaos was real and the systems work.",
      },
    ],
    stayLabel: "Signs the chaos is real (and fixable)",
    walkLabel: "Signs it's mostly convenient",
    stay: [
      "The job with a system was working by Day 5.",
      `When something slipped, ${he} fixed it ${himself}.`,
      `${He} asked questions early, then stopped needing to.`,
    ],
    walk: [
      "Every job came back to you, system or not.",
      "The “can't” only shows up for the jobs that would help you.",
      "Day 3 got “do it yourself” or “you're nagging” instead of a conversation.",
    ],
    closing: `You don't have to decide today whether ${he}'s adorable or strategic. After this week, you won't have to guess.`,
    extras: [
      decoder("For a mixed result, the decoder is the whole game: each reaction tells you which of your 3 jobs is a “can't” and which is a “won't.”"),
      jobs("Pick 3: one from a “won't” front with no help attached, one from a “can't” front with a system attached, and one you're not sure about."),
      {
        title: "Can't or won't? The quick sort",
        intro: "Use this when you're not sure which bucket a job belongs in.",
        items: [
          {
            label: "Probably can't",
            text: `Forgets things in every part of life, ${his} own stuff included. Sorry, and means it. An alarm or a checklist fixes most of it.`,
          },
          {
            label: "Probably won't",
            text: `Capable at work, with friends and with hobbies; lost only with the jobs that would help you. The job comes back with a sigh, a question storm or “do it yourself.”`,
          },
          {
            label: "The tiebreaker",
            text: "What happens after you point out the cost. Something changes: can't (or simply did). The job comes back to you: won't.",
          },
        ],
      },
    ],
  };

  const competent: Playbook = {
    headline: `${He} passed. This is the keep-it-that-way edition.`,
    whatsHappening: [
      `Your answers describe a ${partner} who does ${his} share of the doing and a good chunk of the thinking. That's the whole difference this quiz measures, and ${he}'s on the right side of it. If an answer or two did raise a flag, it's in your scorecard below, and one or two is normal.`,
      "Fair setups stay fair when the planning gets talked about, not just the chores. Sociologist Allison Daminger calls that planning work “cognitive labor”: anticipating, deciding, checking. It's the part couples mention least, so it's the part that drifts when life gets busy (a move, a new job, a pet).",
      "So this week isn't a test. It's a quick check that both of you own some of the thinking, plus one habit that keeps it that way. Skip any day that doesn't apply. You've earned it.",
    ],
    litmusName,
    litmus: [
      {
        day: 1,
        title: "Map the thinking jobs",
        action: "List the planning jobs at home: birthdays, appointments, meals, trips, bills. Who owns each one, start to finish?",
        watch: "Whether the planning is as even as the doing. Even in good setups, it often leans one way.",
      },
      {
        day: 2,
        title: "Pick 3 jobs to make official",
        action: `Choose 3 whole jobs to make officially ${his} responsibility (or swap: 3 each), using the list of 8 above.`,
        watch: "The goal is clarity, not more work.",
      },
      {
        day: 3,
        title: "Say it, once",
        action:
          "Say: “You're genuinely great at sharing the load, and I want to keep it that way. Can we make three jobs officially yours, start to finish (your side's birthdays, the bills and Sunday dinner), so neither of us ever has to wonder who's on it?” Swap in your 3 jobs.",
        watch: "Keepers usually say yes and ask a follow-up question. That's all you're looking for.",
      },
      {
        day: 4,
        title: "Say thank you, specifically",
        action: `Tell ${him} one thing ${he} does that you never have to think about.`,
        watch: "Appreciation keeps fairness feeling like teamwork, not accounting.",
      },
      {
        day: 5,
        title: "Plan one thing together",
        action: "Plan a dinner, a weekend or a small project as a team.",
        watch: "Who drives the decisions? Ideally, both of you.",
      },
      {
        day: 6,
        title: "Check your own habits",
        action: `Notice if you redo or double-check things ${he}'s already handled.`,
        watch: "If you're still double-checking jobs that are already owned, letting go of that is the last bit of mental load you can put down.",
      },
      {
        day: 7,
        title: "Book a monthly check-in",
        action: "Put 15 minutes in the calendar once a month: what's working, what's slipping. Then read the two lists below.",
        watch: "Talking about the load while it's easy is how it stays easy.",
      },
    ],
    stayLabel: "You're in great shape if",
    walkLabel: "Worth a chat if",
    stay: ["Thinking jobs are owned by both of you.", "You can raise an imbalance without a fight.", "You rarely feel like the household manager."],
    walk: [
      "New responsibilities (a move, a pet, a new job) default to you.",
      "You start doing the remembering “because it's faster.”",
      "The check-ins get skipped when life gets busy.",
    ],
    closing: `You found someone who does ${his} share. Talking about the invisible stuff now and then is what keeps it that way.`,
    extras: [
      decoder("You probably won't need this much. It's here so you can tell a one-off grumpy day from a pattern, if one ever starts."),
      jobs(`Pick 3 to make officially ${his} responsibility, or swap 3 each. The goal is clarity, not more work.`),
    ],
  };

  /* ---------------------------------------------------------------- script pack */

  const scriptPack: ScriptPack = {
    title: "The “You're Just Better at It” Comeback Pack",
    intro: `Twelve lines that send a job back to you, with two replies each. The first is calm and complete. Use the firmer one only if ${he} tries it twice. No repeating yourself, no raised voice, and no taking the sponge back.`,
    firstLabel: "Say this",
    firmerLabel: `If ${he} tries it twice`,
    rules: [
      "Say it once, calmly, then stop explaining. One clear sentence beats ten frustrated ones.",
      `Don't redo the job while ${he}'s watching, or after.`,
      "Hand over whole jobs (notice, plan, do, follow up), not single tasks.",
      "No games: no hints, no silent treatment, no tests nobody agreed to. Say what you need out loud.",
    ],
    // The first three are previewed at checkout, so the strongest lines go first.
    scripts: [
      {
        id: "better-at-it",
        scenario: "“You're just better at it.”",
        why: "Takes the compliment and leaves the job where you put it.",
        first: "Thanks! I got better at it by doing it a few hundred times. Your turn.",
        firmer: "Being better at it is exactly how I ended up doing all of it. I'm not asking you to be good at it. I'm asking you to own it.",
      },
      {
        id: "tell-me-what-to-do",
        scenario: "“Just tell me what to do.”",
        why: "Names the difference between doing tasks and owning a job.",
        first: "I don't want to manage it. I'd love you to own it: notice what's needed, decide, and do it.",
        firmer: "If I have to notice it, assign it, remind you and check it, it's still my job and you're helping. I'm handing over the whole thing, thinking included.",
      },
      {
        id: "do-it-yourself",
        scenario: "“If you don't like how I do it, do it yourself.”",
        why: "Refuses the hand-back and makes the bar the result, not your taste.",
        first: "I don't need it done my way. I need it done in a way that doesn't cost me an afternoon. Can you fix that part?",
        firmer: "Doing it myself is how we got here. It's yours, and it needs to work. That's the only standard.",
      },
      {
        id: "remind-me",
        scenario: "“Why didn't you remind me?”",
        why: "Puts the remembering with whoever owns the job.",
        first: "Because it's yours to remember. A phone alert works great. Want to set one now?",
        firmer: "I'm not the reminder service anymore. If it matters to you, put it somewhere you'll see it.",
      },
      {
        id: "never-showed-me",
        scenario: "“You never showed me.”",
        why: "Gives the info once, without signing up as the permanent teacher.",
        first: "Fair! Here's the two-minute version, once. After that it's yours to do whatever way works for you.",
        firmer: "We've been over it once, and that's okay, everyone forgets. The instructions are one search away, and I trust you to work it out.",
      },
      {
        id: "bad-at-laundry",
        scenario: "“I'm just bad at laundry.”",
        why: "Treats “bad at it” as “new at it,” which practice fixes.",
        first: "Everyone's bad at it until they've done it twenty times. You're on load three. Keep going.",
        firmer: "Being bad at it isn't a reason for it to be my job forever. Check the labels, ask once if you're stuck, and it's yours.",
      },
      {
        id: "should-have-asked",
        scenario: "“You should've just asked.”",
        why: "Explains why asking is itself the work.",
        first: "Asking is the part I'm tired of. I'd love it if you noticed it needed doing.",
        firmer: "If I have to ask, I'm still the one in charge of it. I need you to see it yourself, the way I do.",
      },
      {
        id: "where-is-it",
        scenario: "“Where's the ketchup?!” (or the keys, or the charger), shouted from the next room",
        why: "Doesn't fetch, doesn't snap, doesn't become the household search engine.",
        first: "It's where it always is. Move a couple of things; you'll find it.",
        firmer: "I'm not coming to look. Give it a full thirty seconds first, then I'll help.",
      },
      {
        id: "helped-you",
        scenario: "“I helped you with the dishes.”",
        why: "Reframes shared chores as shared, not favors.",
        first: "Thank you! Though they're our dishes, so really you helped us.",
        firmer: "When it's “helping me,” it sounds like the home is my job and you're volunteering. It's ours.",
      },
      {
        id: "whatever-you-want",
        scenario: "“Whatever you want, babe.” (and then the complaints)",
        why: "Gives a real share of the planning, so opinions come with a job attached.",
        first: "Love how easygoing you are. You pick the hotel, I'll pick the restaurants. Deal?",
        firmer: "If you want a say in how it goes, you need a share of the planning. The hotel's yours by Friday.",
      },
      {
        id: "keeping-score",
        scenario: "“Why are you keeping score?”",
        why: "Separates keeping track from point-scoring.",
        first: "I'm not keeping score. I'm keeping track, because right now I'm the only one who has to.",
        firmer: "If it were even, nobody would need to count. Let's fill in the Who-Does-What list together, and then neither of us has to.",
      },
      {
        id: "stop-nagging",
        scenario: "“Stop nagging me.”",
        why: "Agrees to stop, by removing the reason for it.",
        first: "Deal, I'd love to stop. If it's yours, start to finish, I'll never mention it again.",
        firmer: "Nagging is what happens when one person owns all the remembering. Take the remembering, and the nagging stops today.",
      },
    ],
    extras: [
      {
        title: "The Who-Does-What List",
        intro:
          "Fill it in together: 15 minutes, one coffee, no blame. For each line, write who does it now, then who owns it from next week. “Owns” means notices, plans, does and follows up. Take whole lines, not halves.",
        items: [
          {
            label: "The thinking jobs (nobody counts these)",
            text: "Noticing something needs doing · remembering it · researching options · deciding · checking it actually got done",
          },
          { label: "Food", text: "Noticing what's low · the list · the shopping · deciding dinner · cooking · clearing up · the dishwasher, in and out" },
          { label: "Laundry", text: "Noticing the basket's full · washing · drying · folding · putting away · knowing what can't go in the dryer" },
          { label: "Cleaning", text: "Kitchen · bathroom · floors · changing the sheets · trash and recycling, and knowing which night" },
          { label: "Money & admin", text: "Bills · rent · subscriptions · renewals (passports, insurance) · returns and refunds" },
          { label: "Health", text: "Booking your own appointments · prescriptions · restocking the first-aid basics" },
          { label: "People", text: "Birthdays and gifts for each side of the family · cards · RSVPs · checking in on whoever's having a hard time" },
          { label: "Plans", text: "Weekends · trips · date nights · where you're spending the holidays, and the logistics" },
          { label: "Home & pets", text: "Repairs · calling the landlord · plants · pets (vet, food, meds)" },
          { label: "Once a month", text: "Look at the list together for 10 minutes. Swap anything that isn't working. No scorekeeping, just adjusting." },
        ],
      },
    ],
  };

  return {
    playbooks: { weaponized, "golden-retriever": golden, selective, competent },
    scriptPack,
  };
}
