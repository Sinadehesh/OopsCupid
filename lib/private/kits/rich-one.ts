import "server-only";
import type { PrivateKit } from "./types";

/**
 * PAID, SERVER ONLY. When You're the Rich One ($249, sku private-rich-one).
 * Notes and contradiction rules refer to lib/private/tests.ts
 * WEALTH_GAP_CHECK by question id and option position.
 */
export const RICH_ONE: PrivateKit = {
  slug: "rich-one",
  test: "wealth-gap-check",
  sections: [
    {
      id: "start",
      fixed: "start",
      title: "How to use this plan",
      minutes: 10,
      intro:
        "Money between two people with very different amounts of it doesn't sort itself out. Left alone, it settles into habits nobody chose: who pays, who decides, who feels they owe whom. This plan replaces the habits with arrangements you both agree to.",
      blocks: [
        {
          kind: "steps",
          items: [
            { label: "Read your answers first", detail: "The notes below explain what each low answer means, and where two of your answers pull against each other." },
            {
              label: "Work through the sections in the order shown",
              detail: "They follow your check: the area that needs the most work comes first. One section an evening is plenty.",
            },
            { label: "Do the worksheets", detail: "Some are for you, some for the two of you; each says which. Everything saves on this device only." },
            {
              label: "Finish with your money charter",
              detail: "One page you both agree to, printed or saved as a PDF. Look at it again once a year, or when something big changes.",
            },
          ],
        },
        {
          kind: "p",
          text: "Most of this plan is about arrangements, not character. If the money has started to feel like a problem between you, that usually means the arrangements were never discussed, not that either of you is greedy or ungrateful.",
        },
        {
          kind: "note",
          tone: "legal",
          text: "General information, not financial, tax or legal advice. Where the sums are large or the structure is complicated (a business, trusts, more than one country), talk to an accountant or a lawyer before you change how money is held or given.",
        },
      ],
    },
    {
      id: "split",
      area: "split",
      title: "A split you both think is fair",
      minutes: 45,
      intro:
        "Fifty-fifty feels fair because it's equal. When incomes are far apart, it isn't equal at all: the partner with less pays a much bigger share of what they earn, for a life set at the richer partner's level.",
      blocks: [
        {
          kind: "p",
          text: "An example. You earn $300,000 a year and your partner earns $75,000. Your shared life (home, bills, food, holidays averaged out) costs $6,000 a month. Split fifty-fifty, each of you pays $3,000 a month. For your partner, that's $36,000 a year: nearly half of their income before tax. For you, it's 12%.",
        },
        {
          kind: "p",
          text: "Split in proportion to income, you pay $4,800 a month and your partner pays $1,200. Each of you puts about 19% of your income into the life you share, and each keeps the rest.",
        },
        {
          kind: "list",
          title: "Three fair ways to split shared costs",
          items: [
            "In proportion to income: each of you pays the same percentage of what you earn. In the example, that's $4,800 and $1,200 a month, about 19% of each income. Simple to explain, and it adjusts when incomes change. Check the numbers once a year.",
            "A base you can both afford, plus upgrades: shared costs are set at a level your partner could manage on their share, and anything above it (the bigger flat, the nicer holiday) is paid by whoever wants it, as a gift with no strings. In the example, set the base at $3,000 a month and pay half each, $1,500. You add the other $3,000 as upgrades. Your partner now pays 24% of their income instead of 48%, and you pay 18%.",
            "One pot: all income goes into joint accounts, and each of you gets the same personal allowance to spend freely. In the example, $375,000 a year comes in before tax and $72,000 goes on the life you share. Give yourselves, say, $2,000 a month each that nobody asks about ($48,000 a year between you), and what's left after tax is savings you both own. It suits couples who already see all the money as shared, and it only works if both of you do.",
          ],
        },
        {
          kind: "list",
          title: "What the shared costs usually cover",
          items: [
            "The home: rent or mortgage, bills, repairs and insurance.",
            "Food and household shopping.",
            "Holidays and evenings out you take together.",
            "Children's costs, if you have children.",
            "Not included: each of your own savings and pensions, hobbies, gifts to your own family, and what you spend on yourself.",
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Whichever method you choose, keep some money each of you can spend without asking. A partner who has to ask for everything ends up keeping count, even silently.",
        },
        {
          kind: "note",
          tone: "legal",
          text: "If you're not married, paying large sums for your partner, or giving them money, can count as a gift for tax purposes in some countries. In the US, for example, gifts to one person above the yearly exclusion ($19,000 in 2026, $20,000 in 2027) need a gift tax return, even though tax is rarely due. Married to someone who isn't a US citizen? Gifts to them have their own yearly limit: $194,000 in 2026, $201,000 in 2027. Ask an accountant if the sums are large.",
        },
        {
          kind: "worksheet",
          id: "split",
          title: "Our split",
          summary: true,
          fields: [
            { id: "costs", label: "What our shared life costs in a month:" },
            { id: "method", label: "The method we'll use, and why:", rows: 2 },
            { id: "shares", label: "What each of us pays each month:" },
            { id: "review", label: "When we'll look at it again:" },
          ],
        },
      ],
    },
    {
      id: "say",
      area: "say",
      title: "Money that isn't power",
      minutes: 40,
      intro:
        "Whoever controls the money tends to end up controlling more than the money. Nobody has to intend it for it to happen.",
      blocks: [
        {
          kind: "p",
          text: "Research by sociologists Carolyn Vogler and Jan Pahl, who studied couples in Britain, links control over the money with power at home more generally. Pooling alone doesn't fix that. Even when couples put their money together, they found, one of them usually controls the pool. Things were most equal where both controlled it together, so aim for shared control, not only shared accounts.",
        },
        {
          kind: "steps",
          title: "Four arrangements that rebalance the say",
          items: [
            {
              label: "Money without questions",
              detail:
                "A sum your partner can spend each month without asking or explaining: on themselves, on gifts, on their own family. Agree the amount together, and never comment on how it's spent.",
            },
            {
              label: "A decision map",
              detail:
                "List the decisions that come up (the home, where you live, holidays, schools, big purchases) and agree, for each, whether it's joint, yours or theirs. Joint means either of you can say no.",
            },
            {
              label: "An ownership rule",
              detail: "Agree what's yours, what's theirs and what's shared. Who paid for something doesn't decide who owns it unless you've both said so.",
            },
            {
              label: "Two words you don't use",
              detail: "Agree that \"my money\" stays out of arguments. If it slips out, stop and name it: \"I said 'my money'. That wasn't fair, and I'm sorry.\"",
            },
          ],
        },
        {
          kind: "scripts",
          title: "What to say",
          items: [
            {
              moment: "Raising it for the first time",
              say: "I've realised the money is making some of our decisions for us. I don't want that. Can we sit down and agree how we decide things, so it's ours, not mine?",
            },
            {
              moment: "Offering money without questions",
              say: "I'd like you to have money each month that's simply yours, no questions asked. Not as a favour: it's how I want us to run things.",
              ifPushed: "I know it might feel strange. Let's try it for three months, and then talk about it again.",
            },
            {
              moment: "When you've used the money to win an argument",
              say: "I brought up the money just now to win. That wasn't fair. Can we go back to what we were actually disagreeing about?",
            },
            {
              moment: "If they say they don't want your money",
              say: "I understand. This isn't about paying for you; it's about both of us having an equal say. What would make it feel fair to you?",
            },
          ],
        },
        {
          kind: "worksheet",
          id: "say",
          title: "Who decides what",
          summary: true,
          fields: [
            { id: "joint", label: "Decisions we make together:", rows: 3 },
            { id: "free", label: "Money each of us can spend each month without asking:" },
            { id: "own", label: "Decisions that are mine, and decisions that are my partner's:", rows: 2 },
          ],
        },
      ],
    },
    {
      id: "family",
      area: "family",
      title: "Requests from family and friends",
      minutes: 40,
      intro:
        "The requests will keep coming: from your family, your partner's and your friends. Without a plan, each one is decided under pressure, and the relationship pays either way.",
      blocks: [
        {
          kind: "list",
          title: "Your rules for requests",
          items: [
            "No decision in the same conversation as the request. \"Let me think about it and come back to you by Friday\" is always an answer.",
            "Decide whether it's a gift or a loan before you say yes, and say which.",
            "Only lend what you could afford never to see again.",
            "Agree with your partner which requests you decide together: those from their family, and anything above an amount you set.",
            "One yes isn't a promise of the next. Say so if it helps.",
          ],
        },
        {
          kind: "scripts",
          title: "What to say",
          items: [
            { moment: "When you're asked on the spot", say: "I want to give this proper thought. Let me come back to you by Friday." },
            {
              moment: "Saying no",
              say: "I've thought about it, and I'm not able to help with this one. I know that's disappointing.",
              ifPushed: "I understand you're upset. My answer is still no, and I hope we can leave it there.",
            },
            { moment: "Saying yes, as a gift", say: "I'd like to help, and I want this to be a gift, not a loan. There's nothing to pay back." },
            {
              moment: "Saying yes, as a loan",
              say: "I can lend you this. Let's write down the amount and when you'll pay it back, so neither of us has to remember.",
            },
            {
              moment: "When it's your partner's family",
              say: "This is one we decide together. Let's talk tonight, and we'll answer together.",
            },
          ],
        },
        {
          kind: "check",
          title: "If it's a loan, write it down",
          items: [
            "The amount, the date, and who it's to.",
            "When and how it will be paid back, and what happens if a payment is missed.",
            "Whether there's interest.",
            "You both sign it and keep a copy.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "Large loans and gifts can have tax consequences. In the US, a loan of more than $10,000 to a relative or friend that charges no interest, or less than the IRS's minimum rate (the applicable federal rate), can be taxed as though you'd charged it. While the loans between you total $100,000 or less, the interest you're treated as charging is usually capped at the borrower's own investment income for the year. In the UK, a gift is usually free of inheritance tax if the giver lives for seven years after making it. In Italy, a gift that isn't of modest value generally needs a notary's deed (Civil Code, article 782). Ask an accountant before a large one.",
        },
        {
          kind: "worksheet",
          id: "requests",
          title: "Our rules for requests",
          summary: true,
          fields: [
            { id: "together", label: "Requests we decide together:", rows: 2 },
            { id: "limit", label: "Our yearly limit for gifts and loans to family and friends:" },
            { id: "loans", label: "How we handle loans:", rows: 2 },
          ],
        },
      ],
    },
    {
      id: "giving",
      area: "giving",
      title: "Generosity without strings",
      minutes: 30,
      intro:
        "Generosity is one of the best things money makes possible. It turns sour when it comes with strings nobody mentioned, or when it's never planned and always asked for.",
      blocks: [
        {
          kind: "p",
          text: "Psychologists Margaret Clark and Judson Mills described two kinds of relationship: communal, where people give because they care about each other's needs, and exchange, where people give expecting something back, and keep track. In their experiments, people who hoped for a friendship liked the other person less, not more, when a favour was paid back straight away: it made the relationship feel like a trade. Between partners, communal is the kind to aim for.",
        },
        {
          kind: "check",
          title: "Before a big gift to your partner",
          items: [
            "Is it something they want, or something you want them to have?",
            "Will it leave them feeling they owe you? If so, could you do it another way: together, or as a shared plan?",
            "Are there strings? If so, say what they are now, or don't give it.",
            "Could you never mention it again? If not, wait.",
          ],
        },
        {
          kind: "steps",
          title: "A giving plan, in four steps",
          items: [
            { label: "A yearly amount", detail: "Decide how much you'll give in a year to family, friends and causes. Write it down." },
            { label: "Who comes first", detail: "List the people and causes that come first, and the requests you'll decline." },
            { label: "Your partner's part", detail: "Agree what your partner decides on: their own family, and a share of the plan." },
            { label: "A yearly look back", detail: "Once a year, look at what you gave and how it felt, and set next year's plan." },
          ],
        },
        {
          kind: "worksheet",
          id: "giving",
          title: "Our giving plan",
          summary: true,
          fields: [
            { id: "amount", label: "How much we'll give this year, and to whom:", rows: 3 },
            { id: "partner", label: "What my partner decides on:" },
            { id: "decline", label: "What we'll say no to:", rows: 2 },
          ],
        },
      ],
    },
    {
      id: "feelings",
      area: "feelings",
      title: "What it's doing to you both",
      minutes: 45,
      intro:
        "Money differences rarely stay about money. They turn into questions about worth, gratitude and suspicion, and those are hard to ask out loud.",
      blocks: [
        {
          kind: "p",
          text: "Economists Marianne Bertrand, Emir Kamenica and Jessica Pan found that in US couples where the wife earns more than her husband, couples are less satisfied with the marriage and more likely to divorce. They point to expectations about who should earn more, not the money itself. That may be fading: looking at couples from 1968 to 2009, Christine Schwartz and Pilar Gonalons-Pons found the link with divorce among those who married in the late 1960s and 1970s, but not among those who married in the 1990s. Whatever your genders, the lesson carries over: a gap does its damage through what you both make it mean.",
        },
        {
          kind: "p",
          text: "Using data on more than 4,500 US couples, Jeffrey Dew, Sonya Britt and Sandra Huston found that disagreements about money predicted divorce more strongly than other common disagreements. Money arguments are rarely only about money: they're about fairness, trust and who counts.",
        },
        {
          kind: "questions",
          title: "Questions to ask each other: one evening, no phones",
          items: [
            "What does the money difference feel like from your side?",
            "When has it made you feel smaller, or used?",
            "What do you bring to us that money can't?",
            "What do you wish I knew about how you feel about money?",
            "What would make it feel fair?",
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Start gently. In a study of 124 newlywed couples, Sybil Carrère and John Gottman found that the first three minutes of a disagreement predicted which couples divorced over the next six years. Begin with yourself, not a charge: \"I've noticed I get tense when we talk about money, and I'd like to understand why\", not \"You always make me feel guilty.\"",
        },
        {
          kind: "worksheet",
          id: "feel",
          title: "How it feels (each of you, separately)",
          each: true,
          fields: [
            { id: "feel", label: "What the money difference feels like for me:", rows: 3 },
            { id: "bring", label: "What I bring that money can't buy:", rows: 2 },
            { id: "need", label: "What I need from you:", rows: 2 },
          ],
        },
      ],
    },
    {
      id: "charter",
      fixed: "end",
      title: "Your money charter",
      intro:
        "Everything you've agreed, on one page. Print it or save it as a PDF, sign it together, and look at it again in a year.",
      blocks: [
        {
          kind: "worksheet",
          id: "charter",
          title: "Our promises",
          summary: true,
          fields: [
            { id: "promise", label: "What we promise each other about money:", rows: 3 },
            { id: "never", label: "What we'll never do:", rows: 2 },
            { id: "next", label: "When we'll look at this again:" },
          ],
        },
        { kind: "summary", title: "Our money charter" },
      ],
    },
  ],
  notes: {
    w1: "An arrangement nobody chose usually feels unfair to someone. Fifty-fifty asks your partner to pay a far bigger share of their income; paying for everything without ever discussing it can leave them feeling kept; a split that changes every month leaves you both guessing. Choose a method together this week: the split section shows three, with the numbers.",
    w2: "When the budget for holidays and evenings out is set at one person's level, the other either struggles to keep up or quietly minds. Agree a level you can both afford, and when you want more, pay the difference as a gift, without comment.",
    w3: "Your partner's own money is their independence. If it all goes on shared costs, or has stopped mattering because you pay for everything, they lose the chance to save, give or choose on their own. Agree that a share of what they earn stays theirs, to keep and grow.",
    w4: "When the person who pays has the last word, decisions stop being shared, even if you talk them through first. Draw the decision map in the section on who decides: for each kind of decision, agree whether it's joint, yours or theirs. Joint means either of you can say no.",
    w5: "\"My money\" in an argument turns any disagreement into a reminder of who has more. If you've said it, agree with your partner that it stays out of arguments, and name it when it slips. If your partner says it, ask what they feel when the money comes up: it's usually about fairness, not envy.",
    w6: "A partner who has to ask for most things ends up keeping count, and can start to feel more like a dependant than an equal. Set up money they can spend every month without asking or explaining. Agree the amount together, and never comment on how it's spent.",
    w7: "Finding it hard to say no, saying yes to keep the peace, or avoiding people so they can't ask: all three mean the requests are deciding for you. Use the rules in the family section: never decide in the same conversation, settle gift or loan first, and only lend what you could afford never to see again.",
    w8: "A loan that's really a gift, or a gift that's really a loan, sours things on both sides: you feel taken for granted, and they feel watched. Decide which it is before you say yes, and say so. If it's a loan, write it down with dates.",
    w9: "Requests from your partner's family put your partner in the hardest seat: loyal to their family, and aware it's your money. Agree together how you'll handle them, including a yearly limit, so your partner can answer without asking you each time, and the answer belongs to you both.",
    w10: "Gifts that leave a partner feeling in debt, that come up again in arguments, or that make them so uncomfortable you've stopped giving, have turned into a trade. Before the next big gift, ask the questions in the generosity section. If a gift has ever come up in a row, say sorry for it, and agree that gifts are never mentioned in arguments.",
    w11: "Giving decided case by case is giving decided under pressure, and it tends to end up too much, or in the wrong places. Set a yearly amount, a short list of who comes first, and your partner's part in it. It makes saying no easier, and saying yes better.",
    w12: "A partner who feels smaller because of the money rarely says so, and it tends to come out sideways: as withdrawal, sharpness or too much thanking. Ask one question this week, gently: \"What does the money difference feel like from your side?\" Then listen without trying to fix it.",
    w13: "Wondering whether people value you for the money is lonely, and it can make you hold back from the people closest to you. With family and friends, the rules for requests help: once the money has rules, it's easier to see the relationship clearly. With your partner, say it out loud, gently, as a feeling rather than an accusation.",
    w14: "When money gets tense quickly, or gets avoided, the subject that most needs talking about never gets talked about. Pick a calm time, start with yourself rather than a complaint, and use the questions in the feelings section. Twenty minutes once a month keeps it from building up.",
  },
  contradictions: [
    {
      id: "even-split-uneven-life",
      when: [{ q: "w1", any: [1] }, { q: "w2", any: [2] }],
      text: "You split shared costs fifty-fifty, yet holidays and evenings out are set at your level, and your partner struggles to keep up. That asks them to pay half of a life priced for you. Either set the shared level at what they can afford, or pay the difference as a gift.",
    },
    {
      id: "together-but-my-money",
      when: [{ q: "w4", any: [0] }, { q: "w5", any: [3] }],
      text: "You make big decisions together, with equal say, yet \"my money\" has come from you in more than one argument. Your partner may feel the equal say ends whenever you disagree. Agree that the words stay out of arguments, and say sorry the next time they slip.",
    },
    {
      id: "pays-all-asks-all",
      when: [{ q: "w1", any: [2] }, { q: "w6", any: [3] }],
      text: "You pay for almost everything without ever having discussed it, and your partner asks you for most things. Together, that makes them dependent on you without either of you choosing it. Agree a split, and set up money they can spend without asking.",
    },
    {
      id: "plan-but-debt",
      when: [{ q: "w11", any: [0] }, { q: "w10", any: [1, 2] }],
      text: "You plan your giving to others carefully, yet gifts to your partner leave them feeling they owe you, or have come up in arguments. Your partner may be getting less care in your giving than your family and friends. Give them the same rules: no strings, and never mentioned again.",
    },
    {
      id: "family-yes-alone",
      when: [{ q: "w7", any: [2] }, { q: "w4", any: [3] }],
      text: "You often say yes to family to keep the peace, and you make big decisions on your own. Your partner may be learning about money given away after the fact, money that shapes your shared life too. Agree which requests you decide together, and a yearly limit.",
    },
    {
      id: "valued-silence",
      when: [{ q: "w13", any: [3] }, { q: "w12", any: [2] }],
      text: "You wonder whether your partner values you for the money, and you've never talked about how the gap feels from their side. You may both be guessing. One honest conversation, with the questions in the feelings section, is the only way to find out.",
    },
    {
      id: "easy-for-one",
      when: [{ q: "w14", any: [0] }, { q: "w12", any: [3] }],
      text: "Money feels easy to talk about for you, yet your partner often seems to feel smaller because of it. What's easy for the person with more can be hard for the person with less. Next time it comes up, ask how it feels from their side, and listen more than you talk.",
    },
  ],
  wordsIntro:
    "You wrote this at the end of your check. Keep it in mind as you read: the sections below are ordered to change it, and your money charter at the end should answer it.",
  sources: [
    "Bertrand, M., Kamenica, E. and Pan, J. (2015). Gender identity and relative income within households. Quarterly Journal of Economics, 130(2), 571-614.",
    "Schwartz, C. R. and Gonalons-Pons, P. (2016). Trends in relative earnings and marital dissolution: are wives who outearn their husbands still more likely to divorce? RSF: The Russell Sage Foundation Journal of the Social Sciences, 2(4).",
    "Pahl, J. (1989). Money and Marriage. Basingstoke: Macmillan.",
    "Vogler, C. and Pahl, J. (1994). Money, power and inequality within marriage. The Sociological Review, 42(2), 263-288.",
    "Clark, M. S. and Mills, J. (1979). Interpersonal attraction in exchange and communal relationships. Journal of Personality and Social Psychology, 37(1), 12-24.",
    "Dew, J., Britt, S. and Huston, S. (2012). Examining the relationship between financial issues and divorce. Family Relations, 61(4), 615-628.",
    "Carrère, S. and Gottman, J. M. (1999). Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process, 38(3), 293-301.",
    "US Internal Revenue Code, section 7872 (below-market loans); IRS yearly gift tax exclusions for 2026 and 2027 (Rev. Proc. 2026-35 for 2027); HMRC guidance on gifts and inheritance tax; Italian Civil Code, articles 782 and 783 (gifts).",
  ],
  disclaimer:
    "General information to help the two of you talk about money and agree how you handle it. It isn't financial, tax or legal advice. Where the sums are large or the structure is complicated, talk to an accountant or a lawyer where you live.",
};
