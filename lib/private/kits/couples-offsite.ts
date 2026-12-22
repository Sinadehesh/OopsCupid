import "server-only";
import type { PrivateKit } from "./types";

/**
 * PAID, SERVER ONLY. The 48-Hour Couples Offsite ($249, sku private-offsite).
 * Rendered by app/private/kits/[slug] after the cookie check. Notes and
 * contradiction rules refer to lib/private/tests.ts COUPLES_CHECK by question
 * id and option position.
 */
export const COUPLES_OFFSITE: PrivateKit = {
  slug: "couples-offsite",
  test: "couples-alignment-check",
  timetable: {
    before: [{ when: "Friday, 18:00", what: "Arrive and reconnect" }],
    slots: ["Saturday, 9:30", "Saturday, 11:30", "Saturday, 15:00", "Sunday, 9:30", "Sunday, 11:30"],
    between: [
      { afterSlot: 1, when: "Saturday, 13:00", what: "Lunch and a long walk. No agenda." },
      { afterSlot: 2, when: "Saturday, 19:30", what: "Dinner. No talk about money, children, work or logistics." },
    ],
    after: [
      { when: "Sunday, 14:00", what: "Write the charter" },
      { when: "Sunday, 15:00", what: "Home" },
    ],
  },
  sections: [
    {
      id: "before",
      fixed: "start",
      title: "Before you go",
      minutes: 30,
      intro:
        "The offsite works because it's a break from normal life with enough structure that it turns into neither a holiday nor a row. Two nights away is ideal. Two days at home with the phones in a drawer works too.",
      blocks: [
        {
          kind: "steps",
          title: "Logistics (a week before)",
          items: [
            { label: "Pick 48 hours in the next month and put them in both calendars now.", detail: "A date that keeps moving is the most common way these weekends never happen." },
            { label: "Go somewhere neither of you connects with work.", detail: "Comfortable, quiet, not too far away: travel eats sessions." },
            { label: "Hand off everything you can.", detail: "Children, staff, assistants, the family office. Tell them you're unreachable except in an emergency, and agree what counts as one." },
            { label: "Phones off during sessions.", detail: "One check at lunch and one in the evening, together, then back in the drawer." },
            { label: "Print this kit or save it as a PDF.", detail: "Paper changes how people talk. Use the print button at the top of the page." },
          ],
        },
        {
          kind: "list",
          title: "The house rules (read them aloud together on Friday)",
          items: [
            "One of you speaks, the other listens until the speaker says \"I feel understood\". Then swap. Nobody tries to solve anything until both of you feel understood. This is the core rule of the Gottman Institute's weekly State of the Union meeting.",
            "Start gently. Describe what you feel and what you need, not what the other person is. Gottman's research found that the way a conversation starts largely predicts how it ends.",
            "Either of you can call a 20-minute break at any time, no explanation needed. Gottman describes \"flooding\": once your heart rate climbs in an argument, you stop being able to listen. A break spent doing something calming lets it come back down.",
            "Nothing said this weekend is used as ammunition later.",
            "No advisers on the phone, and no figures shared outside the weekend unless you both agree.",
          ],
        },
        {
          kind: "worksheet",
          id: "pre",
          each: true,
          title: "Private pre-work (each of you, separately, before Friday)",
          fields: [
            { id: "given", label: "What has the change given me that I'm glad about?" },
            { id: "cost", label: "What has it cost me that I haven't said out loud?" },
            { id: "costyou", label: "What do I think it has cost my partner?" },
            { id: "want", label: "One thing I want to leave the weekend with:" },
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "If either of you has felt afraid of the other, or there's an affair, an addiction or a mental health crisis you haven't dealt with, this weekend isn't the place to start. See a qualified couples therapist or a doctor first. There's no shame in it, and the offsite will still be here.",
        },
      ],
    },
    {
      id: "friday",
      fixed: "start",
      title: "Friday evening: arrive and reconnect",
      minutes: 90,
      intro:
        "No problem-solving tonight. The aim is to remember that you like each other, and to update what you know about each other's inner world before you try to change anything.",
      blocks: [
        {
          kind: "p",
          text: "Gottman calls this knowledge a love map: the detailed picture each partner holds of the other's worries, hopes, friendships and stresses. Big changes make love maps go out of date quickly, because the person you're mapping has changed.",
        },
        {
          kind: "questions",
          title: "The love map refresh (take turns; the listener asks one follow-up question each time)",
          items: [
            "What's something you've enjoyed more than you expected since the change?",
            "What do you find yourself thinking about when you can't sleep?",
            "Who do you feel closest to right now, apart from me?",
            "What part of your old routine do you secretly miss?",
            "What do people assume about us now that isn't true?",
            "When did you last feel proud of yourself, and why?",
            "What would a perfect ordinary Tuesday look like for you now?",
            "What are you afraid I think about you?",
            "What's one thing about the money you've never asked me?",
            "What do you want more of from me, in one word?",
          ],
        },
        {
          kind: "steps",
          title: "Close the evening",
          items: [
            { label: "Each name three things you've appreciated about the other this past year.", detail: "Specific beats generous: \"the way you handled my mother at Easter\" lands; \"you're great\" doesn't." },
            { label: "Agree tomorrow's start time and breakfast.", detail: "That's the only plan tonight." },
          ],
        },
      ],
    },
    {
      id: "s-identity",
      area: "identity",
      title: "Session: who we each are now",
      minutes: 120,
      intro:
        "Most couples talk about what the change means for the person whose work changed. This session is for both of you: the one who sold, retired or moved up, and the one whose life changed shape around them.",
      blocks: [
        {
          kind: "p",
          text: "Stephen Goldbart and Joan DiFuria, who coined the term sudden wealth syndrome at the Money, Meaning & Choices Institute, describe identity confusion, guilt and isolation as common reactions to a windfall, even a welcome one. After an exit the loss is concrete: the title, the team, the calendar, being needed at nine in the morning. The partner often loses something too: the role of supporter, the shape of the week, the version of the marriage that was organised around a business.",
        },
        {
          kind: "worksheet",
          id: "identity",
          each: true,
          title: "The three lists (each of you, 15 minutes, separately)",
          fields: [
            { id: "miss", label: "What I miss about how things were:", rows: 4 },
            { id: "glad", label: "What I'm glad is gone:", rows: 3 },
            { id: "grow", label: "What I want to grow into next:", rows: 3 },
          ],
        },
        {
          kind: "steps",
          title: "Then, in turn",
          items: [
            { label: "Read your three lists aloud.", detail: "The listener's only job is to understand: no reassuring, no fixing." },
            { label: "The listener sums up: \"What I'm hearing is...\"", detail: "Keep going until the speaker says \"Yes, that's it\"." },
            { label: "Swap." },
            { label: "Together, circle anything that's on both \"grow\" lists.", detail: "That's raw material for the next chapter session." },
          ],
        },
        {
          kind: "p",
          text: "Sue Johnson, who developed emotionally focused couples therapy, boils safe connection down to three questions partners keep asking each other, often silently: Are you there for me? Do you respond to me? Do I matter to you? Her shorthand is A.R.E.: accessible, responsive, engaged. Use it as a check on yourself in this session. Are you accessible, or reaching for your phone? Responsive, or waiting for your turn? Engaged, or politely somewhere else?",
        },
        {
          kind: "scripts",
          title: "If it gets stuck",
          items: [
            { moment: "One of you says \"I'm fine, honestly\"", say: "I believe you're coping. I'm asking about the part that isn't fine, even if it's small.", ifPushed: "Then tell me one thing you'd change about this year if you could." },
            { moment: "One of you feels the other's loss isn't real (\"You got paid, what's the problem?\")", say: "The money is real, and so is what I lost. I need you to see both, not choose one." },
            { moment: "The partner feels invisible", say: "Your change changed my life too, and nobody asks me about it. I'd like you to." },
          ],
        },
        {
          kind: "worksheet",
          id: "identity90",
          summary: true,
          title: "The next 90 days (together)",
          fields: [
            { id: "me", label: "What each of us will do to build a role we like:" },
            { id: "support", label: "How we'll support each other in it:" },
          ],
        },
      ],
    },
    {
      id: "s-money",
      area: "money",
      title: "Session: money and say",
      minutes: 120,
      intro:
        "Not a session about investments. It's about decision rights, purpose and fairness: who decides what, what the money is for, and how you'll handle family, giving and advisers. Those are the questions money arguments are really about.",
      blocks: [
        {
          kind: "p",
          text: "In Dew, Britt and Huston's 2012 study of more than 4,500 American couples, money disagreements predicted divorce more strongly than any other kind of disagreement they measured, and a sense that money was handled unfairly did its damage through those arguments. Research by sociologists Carolyn Vogler and Jan Pahl, who studied couples in Britain, links control over the money with power at home more generally. Even when couples pool what they have, they found, one of them usually controls the pool. Things were most equal where both controlled it together.",
        },
        {
          kind: "worksheet",
          id: "purpose",
          each: true,
          title: "What the money is for (each of you, 10 minutes, separately)",
          fields: [
            { id: "for", label: "The money is for... (finish the sentence five times)", rows: 5 },
            { id: "never", label: "I'd never want the money to...", rows: 2 },
          ],
        },
        {
          kind: "steps",
          title: "Compare, then agree one shared sentence",
          items: [
            { label: "Read both lists. Mark the overlaps first." },
            { label: "Where you differ, ask \"What would that give you?\"", detail: "Differences about money are usually differences about security, freedom, status or care." },
            { label: "Write one sentence you can both sign: \"Our money is for...\"" },
          ],
        },
        {
          kind: "p",
          text: "Then the decision-rights map. Couples who fight about money have usually never agreed who decides what. For each kind of decision, write \"either of us\", \"together\" or a name, and an amount above which it becomes a joint decision.",
        },
        {
          kind: "worksheet",
          id: "rights",
          summary: true,
          title: "Our decision-rights map (together)",
          fields: [
            { id: "sentence", label: "Our money is for:" },
            { id: "threshold", label: "Any single purchase or commitment above this amount is decided together:" },
            { id: "homes", label: "Homes and property:" },
            { id: "invest", label: "Investments and advisers (who attends meetings, who signs):" },
            { id: "family", label: "Helping family (loans, gifts, our children, parents, siblings):" },
            { id: "giving", label: "Giving and charity:" },
            { id: "personal", label: "Each person's no-questions-asked personal money, per month:" },
          ],
        },
        {
          kind: "list",
          title: "Five rules that prevent most money resentment",
          items: [
            "Both of you attend meetings with advisers, or neither does. A partner who only hears the summary becomes a guest in their own finances.",
            "Each of you has personal money that needs no explanation.",
            "Requests from family go through both of you before anyone answers. \"Let me talk to my partner\" is a complete sentence.",
            "Big decisions wait 72 hours after you first discuss them.",
            "Neither of you uses \"I earned it\" in an argument. If that's how one of you feels, it's a topic for this session, not a weapon.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "This session doesn't replace legal or tax advice. If you want any of these agreements to have legal force, take the map to your lawyer.",
        },
      ],
    },
    {
      id: "s-time",
      area: "time",
      title: "Session: the calendar",
      minutes: 90,
      intro:
        "After an exit, the calendar is where the change is most physical: one of you may have empty days for the first time in years, or you're suddenly both at home all the time.",
      blocks: [
        {
          kind: "p",
          text: "In Moen, Kim and Hofmeister's study of couples moving into retirement, marital conflict was highest when one partner had retired and the other was still working, and marriages did better once both had settled into the new pattern, after about two years. The lesson for any big change: the mismatch is temporary if you design your way through it, and corrosive if you don't.",
        },
        {
          kind: "worksheet",
          id: "week",
          summary: true,
          title: "Design an ordinary week (together)",
          fields: [
            { id: "together", label: "Our fixed time together each week (when, what, and protected from what):" },
            { id: "apart", label: "Each of our fixed time apart, and what it's for:" },
            { id: "others", label: "Time with friends and family, separately and together:" },
            { id: "work", label: "When either of us works, and when work stops:" },
            { id: "rituals", label: "Small daily rituals (how we say goodbye, how we reunite, the first coffee):" },
          ],
        },
        {
          kind: "p",
          text: "The Gottman Institute suggests spreading about six hours a week across small things: how you part in the morning, how you reunite in the evening, daily appreciation and affection, a weekly date and a weekly check-in. You don't need to copy the formula. You need anchors you both protect.",
        },
        {
          kind: "scripts",
          title: "Two conversations this session usually needs",
          items: [
            { moment: "When the partner with new free time starts to hover", say: "I love having you around. I also need some of my old space back. Can we pick two mornings that are mine?" },
            { moment: "When the busy partner keeps moving your time together", say: "When our time gets moved, I hear that I come after everything else. I'd rather have less time that's certain than more that isn't." },
          ],
        },
      ],
    },
    {
      id: "s-closeness",
      area: "closeness",
      title: "Session: closeness",
      minutes: 90,
      intro:
        "Not a performance review of your sex life. A gentle look at affection, attention and desire, and what each of you would like more of.",
      blocks: [
        {
          kind: "p",
          text: "Gottman's research on bids is the simplest place to start. In his long-term study of newlyweds, couples who stayed together had turned towards each other's small bids for connection about 86 percent of the time; couples who later divorced, about 33 percent. Esther Perel's work adds the other half: desire needs some distance and mystery, which is why couples who are suddenly together all day sometimes feel less drawn to each other, not more.",
        },
        {
          kind: "worksheet",
          id: "close",
          each: true,
          title: "Each of you, separately",
          fields: [
            { id: "felt", label: "The last time I felt really close to you was..." },
            { id: "more", label: "Something small I'd love more of:" },
            { id: "miss", label: "Something we used to do that I miss:" },
            { id: "try", label: "Something I'd like to try, or try again:" },
          ],
        },
        {
          kind: "steps",
          title: "Share and choose",
          items: [
            { label: "Read your answers in turn.", detail: "The listener says only \"Thank you, tell me more\" until the speaker has finished." },
            { label: "Each of you picks one item from the other's list to do in the next two weeks." },
            { label: "If desire is mismatched, say so without blame.", detail: "\"I want more of this, and I don't want you to feel pressured. What would make it easier?\"" },
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "At your next meal: no talk about money, children, work or logistics. If you run out of things to say, go back to Friday's love map questions.",
        },
      ],
    },
    {
      id: "s-future",
      area: "future",
      title: "Session: the next chapter",
      minutes: 120,
      intro:
        "When time and money are less of a constraint, \"What do we want?\" gets harder, not easier. This session gives you a shared draft of the next five years.",
      blocks: [
        {
          kind: "p",
          text: "Gottman's research found that most recurring conflicts between partners are perpetual: they come from lasting differences in personality or values, and couples who do well manage them rather than solve them. His method for gridlock, \"dreams within conflict\", asks each partner to explain the dream or value behind their position before anyone negotiates.",
        },
        {
          kind: "worksheet",
          id: "five",
          each: true,
          title: "Five years from now (each of you, 20 minutes, separately)",
          fields: [
            { id: "where", label: "Where we live, and how much we travel:" },
            { id: "days", label: "What fills an ordinary week for me:" },
            { id: "people", label: "Who we spend time with (children, family, friends):" },
            { id: "build", label: "What I'm building, giving or learning:" },
            { id: "fear", label: "What I'm afraid the next five years could turn into:" },
          ],
        },
        {
          kind: "steps",
          title: "Compare without negotiating",
          items: [
            { label: "Read both drafts. Mark the matches in one colour and the gaps in another." },
            { label: "For each gap, the person holding the position answers: \"What's the dream behind this for me? What does it say about what I value?\"", detail: "The other asks questions only." },
            { label: "Sort each gap into now, later, or \"we'll keep talking\".", detail: "Not everything needs deciding this weekend." },
          ],
        },
        {
          kind: "worksheet",
          id: "chapter",
          summary: true,
          title: "Our next chapter, in five lines (together)",
          fields: [{ id: "lines", label: "Write it together:", rows: 6 }],
        },
      ],
    },
    {
      id: "charter",
      fixed: "end",
      title: "Sunday afternoon: write the charter",
      minutes: 45,
      intro: "Everything you've agreed this weekend fits on one page. Print it, both sign it, and keep it somewhere you'll see it.",
      blocks: [
        {
          kind: "p",
          text: "The charter below pulls in what you wrote in the sessions: your money sentence and decision rights, your ordinary week, your next chapter and the next 90 days. Change anything that moved during the weekend, add your promises, then print.",
        },
        {
          kind: "worksheet",
          id: "promises",
          summary: true,
          title: "To finish (together)",
          fields: [
            { id: "promise", label: "One promise each of us is making:" },
            { id: "review", label: "When we'll reread this charter (a date):" },
          ],
        },
        { kind: "summary", title: "Our charter" },
      ],
    },
    {
      id: "after",
      fixed: "end",
      title: "After you're home",
      intro: "The weekend resets things. The rhythm afterwards is what keeps them reset.",
      blocks: [
        {
          kind: "steps",
          title: "The weekly State of the Union (about an hour, once a week)",
          items: [
            { label: "Start with appreciations: five things each from the past week." },
            { label: "Each says what went well between you this week." },
            { label: "Each raises one issue, starting gently.", detail: "The listener sums up until the speaker feels understood. No solving until both of you feel understood." },
            { label: "End with: \"What can I do to make you feel loved this week?\"" },
          ],
        },
        {
          kind: "list",
          title: "The quarterly review (a long lunch, every three months)",
          items: [
            "Reread the charter. What still holds?",
            "Decision rights: does any amount or rule need changing?",
            "The calendar: are the anchors holding?",
            "The next chapter: what has moved from \"later\" to \"now\"?",
          ],
        },
        { kind: "p", text: "Book next year's offsite before this one ends." },
      ],
    },
  ],
  notes: {
    c1: "Public answers matter more than they seem. Every awkward \"So what do you do now?\" at a dinner reminds the person whose role changed that they haven't replaced it yet. In the identity session, write a two-sentence answer they actually like, even a provisional one.",
    c2: "Restlessness and flatness after an exit are common, and they're signals, not flaws: structure and purpose went with the job. Give the identity session your full attention, and treat its 90-day plan as one of the main things you take home.",
    c3: "When one person decides, or advisers decide and you both sign, the other partner slowly becomes a guest in the marriage's finances. Vogler and Pahl's research links control over the money with power at home more generally. Make the decision-rights map your priority worksheet.",
    c4: "If you don't know what your partner would write, or you know it would differ, every spending decision becomes a stand-in for a conversation you haven't had. Do the \"money is for\" exercise first, before the decision-rights map.",
    c5: "An imbalance in say that nobody names is the most corrosive kind, and jokes with an edge are how it usually leaks out. Use the money session's rule: neither of you uses \"I earned it\" in an argument. Then talk about why it would be tempting to.",
    c6: "A mismatch in rhythm (one of you busy, the other with empty hours, or two people on separate schedules in one house) is the pattern Moen's retirement research found most strained. The calendar session's ordinary week is where you fix it.",
    c7: "If a full day together feels like hard work, or hasn't happened for months, start smaller than the offsite: one protected morning this week. Then let Friday evening do its job, which is to make time together easy again before you ask more of it.",
    c8: "Half-listening and irritation at small bids are what Gottman calls turning away and turning against, and they're habits, not verdicts. For the next week, the person answering bids follows one rule: stop, look, and say one sentence back.",
    c9: "An out-of-date love map is normal after a big change, because the person you're mapping has changed. Friday's ten questions are written for exactly this, so don't skip them to get to the \"real\" sessions.",
    c10: "A drop in affection that nobody discusses tends to harden into silence. The closeness session gives you a low-pressure way in. If desire is mismatched, practise its line before the weekend: \"I want more of this, and I don't want you to feel pressured.\"",
    c11: "If your five-year pictures would surprise each other or start an argument, the next chapter session matters most, and so does its rule: compare before you negotiate, and ask what dream sits behind each position.",
    c12: "When one partner raises the future and the other avoids it, the one avoiding is often protecting something: fear of losing the old life, or of disappointing the other. In the next chapter session, the one who avoids it reads their draft first, and the other asks questions only.",
  },
  contradictions: [
    {
      id: "goals-vs-say",
      when: [{ q: "c4", any: [0, 1] }, { q: "c5", any: [2, 3] }],
      text: "You think your lists of what the money is for would be close, and you also said the money gives one of you more say. Agreeing on goals while feeling unequal in say is common. It's the gap the decision-rights map is built for: you can want the same things and still need to agree who decides.",
    },
    {
      id: "warm-but-unmapped",
      when: [{ q: "c8", any: [0, 1] }, { q: "c9", any: [2, 3] }],
      text: "Your partner responds to small moments, but you don't know what's worrying them this month. The warmth is there; the map is out of date. Friday's love map questions are where to start.",
    },
    {
      id: "plans-without-time",
      when: [{ q: "c11", any: [0, 1] }, { q: "c7", any: [2, 3] }],
      text: "You expect your five-year pictures to match, but it's been months, or longer, since a full day together. Shared plans without shared time tend to stay theoretical. Protect one day this month, before the offsite.",
    },
    {
      id: "public-vs-private",
      when: [{ q: "c1", any: [0] }, { q: "c2", any: [2, 3] }],
      text: "In public, \"What do you do now?\" is easy. In private, you describe restlessness or flatness. The public story may be running ahead of how it feels. Be honest on the identity session's \"What I miss\" list.",
    },
    {
      id: "process-vs-feeling",
      when: [{ q: "c3", any: [0] }, { q: "c5", any: [2, 3] }],
      text: "Big decisions are made together, with the numbers on the table, yet the money still seems to give one of you more say. The process looks equal; the feeling isn't. In the money session, talk about the feeling before the process.",
    },
    {
      id: "daydreams",
      when: [{ q: "c12", any: [0] }, { q: "c11", any: [2, 3] }],
      text: "You enjoy talking about the next chapter, yet your five-year answers would surprise each other or start an argument. Enjoyable conversations can stay at the level of daydreams. The next chapter session asks for specifics: where you live, what fills a Tuesday, who you see.",
    },
    {
      id: "touch-vs-attention",
      when: [{ q: "c10", any: [0] }, { q: "c8", any: [2, 3] }],
      text: "Affection and sex have stayed good, but small everyday bids get half-heard or irritate. Physical closeness can carry a couple for a while; daily attention is what keeps it going. Try the one-week rule for bids: stop, look, say one sentence back.",
    },
  ],
  wordsIntro:
    "You wrote this at the end of your check. Read it aloud to each other on Friday evening, then keep it in view: by Sunday afternoon, your charter should say how you'll get there.",
  sources: [
    "Gottman, J. M. and Silver, N. The Seven Principles for Making Marriage Work (1999; revised 2015): love maps, turning towards bids, flooding, perpetual problems and dreams within conflict.",
    "The Gottman Institute: the weekly State of the Union meeting.",
    "Johnson, S. Hold Me Tight: Seven Conversations for a Lifetime of Love (2008): A.R.E., accessible, responsive, engaged.",
    "Perel, E. Mating in Captivity (2006): desire, distance and the domestic.",
    "Pahl, J. Money and Marriage (1989): how couples manage money.",
    "Vogler, C. and Pahl, J. (1994). Money, power and inequality within marriage. The Sociological Review, 42(2), 263-288.",
    "Dew, J., Britt, S. and Huston, S. (2012). Examining the relationship between financial issues and divorce. Family Relations, 61(4), 615-628.",
    "Moen, P., Kim, J. E. and Hofmeister, H. (2001). Couples' work/retirement transitions, gender, and marital quality. Social Psychology Quarterly, 64(1), 55-71.",
    "Goldbart, S. and DiFuria, J. (Money, Meaning & Choices Institute): sudden wealth and identity.",
  ],
  disclaimer:
    "General guidance that draws on published research. It isn't therapy, financial advice or legal advice. If either of you feels unsafe, or there's an affair, an addiction or a mental health crisis in the picture, please see a qualified couples therapist or a doctor first.",
};
