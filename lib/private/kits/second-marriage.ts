import "server-only";
import type { PrivateKit } from "./types";

/**
 * PAID, SERVER ONLY. The Before-the-Lawyer Dossier ($249, sku private-dossier).
 * Notes and contradiction rules refer to lib/private/tests.ts
 * SECOND_MARRIAGE_CHECK by question id and option position.
 */
export const SECOND_MARRIAGE: PrivateKit = {
  slug: "second-marriage",
  test: "second-marriage-money-check",
  sections: [
    {
      id: "how",
      fixed: "start",
      title: "How to use this dossier",
      minutes: 15,
      intro:
        "Lawyers draft agreements. They can't decide what you two want, and every hour they spend finding out is an hour you pay for. This dossier is the finding out, done at home, in the right order, before the first meeting.",
      blocks: [
        {
          kind: "steps",
          items: [
            { label: "Read this page together.", detail: "It explains, in broad terms, how agreements are treated where you might live. Your lawyers will tell you exactly what applies to you." },
            { label: "Work through the sections in the order shown.", detail: "They're ordered by your check: the area you're least ready in comes first. Allow two or three evenings, not one marathon." },
            { label: "Fill in the worksheets as you go.", detail: "Some are for each of you separately; those say so. Everything saves on this device only." },
            { label: "Finish with the brief.", detail: "One page, printed or saved as a PDF, for each of your lawyers. It's the document that makes the first meeting about drafting rather than discovering." },
          ],
        },
        {
          kind: "list",
          title: "Where you live changes the rules",
          items: [
            "United States: more than half of the states have adopted the Uniform Premarital Agreement Act or its successor. Broadly, an agreement can be set aside if it wasn't signed voluntarily, or if it was unfair and one person wasn't given fair disclosure of the other's finances. States add their own rules: California, for example, requires at least seven calendar days between being given the final agreement and signing it, and independent legal advice or a written waiver of it.",
            "England and Wales: prenups aren't automatically binding, but since the Supreme Court's decision in Radmacher v Granatino (2010) a court will give effect to an agreement freely entered into, with a full understanding of what it means, unless that would be unfair. Missing disclosure or missing legal advice weakens it. In Standish v Standish (2025) the same court confirmed that equal sharing applies to what the two of you build during the marriage, not to what one of you brought or inherited, unless over time you both came to treat it as shared. Either can still be used to meet needs. Separately, marriage cancels a will made before it, unless the will was written with that marriage in mind.",
            "Changes to watch in England and Wales: in summer 2026 the government consulted on making some agreements binding, if they're made as a deed, with full financial disclosure, at least 28 days before the wedding. In May 2025 the Law Commission recommended ending the rule that marriage cancels a will. Neither was law when we last checked, in December 2026. Ask your lawyer where both stand before you sign anything.",
            "Italy: there is no prenup law. Couples can choose separate property (separazione dei beni) at or after the wedding. In July 2025 the Court of Cassation (ordinance no. 20415) accepted an agreement between spouses about what would happen if they separated, which many lawyers read as opening a path, but agreements that limit maintenance remain on weak ground. Italian inheritance law also reserves a share for a spouse and children that a will can't remove (la legittima), and a surviving spouse has the right to go on living in the family home (diritto di abitazione, article 540 of the Civil Code).",
            "European Union: since 29 January 2019, couples in the 18 EU countries that apply Regulation 2016/1103 can choose which country's law governs their property as a married couple. If you live, own property or might retire in more than one country, ask both lawyers about this first.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "This dossier is general information, not legal, tax or financial advice. The law differs between countries and states and changes over time. Each of you should take advice from your own lawyer where you live.",
        },
      ],
    },
    {
      id: "picture",
      area: "disclosure",
      title: "The full picture",
      minutes: 45,
      intro:
        "Every legal system that takes agreements seriously asks the same question: did each of you know what the other had? An agreement built on a partial picture is weaker in law and worse for trust. This section gets the whole picture onto paper, both ways, without it turning into an audit.",
      blocks: [
        {
          kind: "worksheet",
          id: "assets",
          each: true,
          title: "My page (each of you, separately)",
          fields: [
            { id: "own", label: "What I own: homes, accounts, investments, a business or shares in one, pensions, valuables", rows: 4 },
            { id: "owe", label: "What I owe: mortgages, loans, guarantees I've signed, tax still due", rows: 3 },
            { id: "income", label: "What comes in each year, roughly, and from where" },
            { id: "former", label: "What I pay or owe a former partner or my children (maintenance, support, school fees)" },
            { id: "expect", label: "What I expect: an inheritance, a business sale, shares vesting, a pension starting" },
            { id: "protect", label: "What I most want to protect, and for whom" },
          ],
        },
        {
          kind: "steps",
          title: "The swap, without a fight",
          items: [
            { label: "Fill in your page alone.", detail: "Round numbers are fine. Your lawyers will ask for statements and valuations later; this is the draft." },
            { label: "Swap at a calm time.", detail: "Not late at night, not before a family event, not after wine." },
            { label: "Read in silence first.", detail: "Give it a few minutes. First reactions to numbers are rarely the considered ones." },
            { label: "One question each, then stop.", detail: "Questions, not judgements: \"Tell me more about the guarantee\" rather than \"Why did you sign that?\" Further questions can wait for another evening." },
            { label: "Agree what goes to the lawyers.", detail: "Both pages, in full, to both lawyers. Holding something back from your own lawyer helps nobody." },
          ],
        },
        {
          kind: "scripts",
          items: [
            {
              moment: "Asking to swap",
              say: "Before we see any lawyers, could we each write down what we have and what we owe, and swap? I'd rather you heard everything from me than from a document.",
              ifPushed: "It isn't about the agreement. It's about us never having surprises.",
            },
            {
              moment: "Telling them something you've held back",
              say: "There's something I should have told you sooner. I'm telling you now because I want our agreement, and us, built on the full picture.",
            },
            {
              moment: "Their page surprises you",
              say: "Thank you for showing me. I need a day to take it in, and then I'd like to talk about it properly.",
            },
          ],
        },
      ],
    },
    {
      id: "children",
      area: "children",
      title: "The children",
      minutes: 45,
      intro:
        "In a second marriage, the agreement is rarely about the two of you. It's about making sure that marrying each other doesn't accidentally disinherit anyone's children, and that nobody's children feel it has.",
      blocks: [
        {
          kind: "p",
          text: "Stepfamily psychologist Patricia Papernow describes challenges that come with the territory: children caught in loyalty binds (being warm to a stepparent can feel like betraying the other parent), stepparents stuck as outsiders, and parenting differences that push the adults to opposite ends. With adult children, inheritance is usually where those binds show up. A plain, early plan, told by their own parent, does more to calm them than any document.",
        },
        {
          kind: "p",
          text: "It's also worth knowing why careful couples plan this at all. Sociologists Susan Brown and I-Fen Lin found that the divorce rate among Americans over 50 doubled between 1990 and 2010, and that it was about two and a half times higher for those in a remarriage than in a first marriage. The rate has levelled off since, except among people over 65, where it has kept rising. Planning isn't pessimism. It's what lets everyone relax.",
        },
        {
          kind: "list",
          title: "What to decide for each child",
          items: [
            "What they will inherit from you, and when: at your death, or after your spouse's death too.",
            "What your spouse will have if you die first: a home, an income, a lump sum, or a right to stay for a time.",
            "The things with meaning: the family house, jewellery, a parent's watch, letters. These cause more rows than money.",
            "Who makes decisions for you if you can't: your spouse, a child, or both together (powers of attorney and healthcare proxies).",
            "Whether anything changes as they reach milestones: a home deposit, a wedding, grandchildren.",
          ],
        },
        {
          kind: "list",
          title: "Tools to ask your lawyers about",
          items: [
            "A trust that gives your spouse the right to live in the home, or an income, for life, and passes what's left to your children afterwards. In England and Wales this is often called a life interest trust; in the US, a similar arrangement for married couples is often set up as a QTIP trust.",
            "Life insurance written in trust for your children, so they inherit without your spouse having to sell the home.",
            "Updating beneficiary forms on pensions, retirement accounts and policies, which in many places pass outside the will.",
            "A letter of wishes for the things with meaning, alongside the will.",
            "In Italy and other countries with forced heirship rules, what share is reserved for children and spouse, and what is free to leave as you choose.",
          ],
        },
        {
          kind: "worksheet",
          id: "kids",
          each: true,
          title: "For my children (each of you, separately)",
          fields: [
            { id: "want", label: "What I want each of my children to have, and when" },
            { id: "know", label: "What they know now, and what they've assumed" },
            { id: "worry", label: "What I think each of them is worried about, even if they haven't said it" },
          ],
        },
        {
          kind: "worksheet",
          id: "kidsplan",
          summary: true,
          title: "What we've agreed for the children (together)",
          fields: [
            { id: "plan", label: "What each of us wants for our own children" },
            { id: "spouse", label: "What we each want the other to have if we die first" },
            { id: "tools", label: "The tools we want our lawyers to explain" },
          ],
        },
        {
          kind: "steps",
          title: "Telling the children",
          items: [
            { label: "Each parent tells their own children.", detail: "Not together at first, and never by the stepparent." },
            { label: "Before the wedding, not after it.", detail: "Children who hear the plan after the vows often read it as a decision made behind their backs." },
            { label: "The intention, not necessarily the numbers.", detail: "\"You and your brother will inherit the house\" is enough. Figures can follow if they ask." },
            { label: "Say what won't change.", detail: "Their place in your life, their mother's or father's things, the family traditions you'll keep." },
            { label: "Invite questions, not approval.", detail: "They're entitled to feelings about it. The decision is yours and your partner's." },
          ],
        },
        {
          kind: "scripts",
          items: [
            {
              moment: "Telling your adult children",
              say: "Before we marry, I want you to hear our plans from me. We've agreed that what I built before (the house and my savings) will come to you and your sister. We're putting it in writing with our lawyers. Ask me anything.",
            },
            {
              moment: "A child asks about money directly",
              say: "That's a fair question, and I'd rather you asked than worried. Here's what we've decided, and why.",
              ifPushed: "I understand it matters to you. It's decided, and it's in writing, so you don't need to worry about it.",
            },
            {
              moment: "A child is against the marriage",
              say: "I hear that you're worried, and I'm not asking you to be happy about it straight away. I'm asking you to give it time, and to come to me with anything that's bothering you.",
            },
          ],
        },
      ],
    },
    {
      id: "home",
      area: "home",
      title: "The home and what you each bring",
      minutes: 30,
      intro:
        "The shared home is where good intentions collide: one of you may own it, the other will live in it, and both sets of children assume something about its future. Decide it deliberately, because the default rules rarely match what either of you would choose.",
      blocks: [
        {
          kind: "steps",
          title: "The four usual arrangements",
          items: [
            { label: "It stays in the owner's name, with a right to stay.", detail: "The survivor can live there for life, or for a set time, and then it passes to the owner's children. Usually done with a trust or, in some countries, a legal right of occupation." },
            { label: "You own it together, in unequal shares.", detail: "The shares reflect what each of you put in, and each share passes under its owner's will. In England and Wales this is called tenants in common." },
            { label: "You own it together, and it passes to the survivor.", detail: "Simple, and common in first marriages. In a second marriage it can mean the survivor's children eventually inherit everything, and the other set of children nothing." },
            { label: "You sell and buy a new home together.", detail: "A fresh start that neither family thinks of as \"Dad's house\" or \"Mum's house\", with what each of you contributed written down." },
          ],
        },
        {
          kind: "p",
          text: "The sideways trap: if everything passes to the surviving spouse, that spouse can later leave it all to their own children or to a new partner. Nobody needs to act in bad faith for one set of children to be disinherited sideways. It simply happens unless the plan prevents it.",
        },
        {
          kind: "note",
          tone: "tip",
          text: "The mixing trap: money you meant to keep separate can lose that status once it's mixed in, for example paid into a joint account, used to pay down the shared mortgage, or spent improving a property in the other person's name. In the US this is often called commingling; English courts talk about assets becoming \"matrimonialised\", and ask whether, over time, you both treated them as shared. Keep separate money in separate accounts, and write down what each of you puts in.",
        },
        {
          kind: "worksheet",
          id: "homeplan",
          summary: true,
          title: "Our plan for the home",
          fields: [
            { id: "name", label: "Whose name it will be in, and in what shares" },
            { id: "pay", label: "Who pays for what: mortgage, upkeep, improvements" },
            { id: "death", label: "If the owner dies first: who can live there, for how long, and where it goes after" },
            { id: "split", label: "If we separate: what happens to it" },
            { id: "bring", label: "What each of us brings that stays separate (a business, savings, an inheritance)" },
          ],
        },
      ],
    },
    {
      id: "legal",
      area: "legal",
      title: "The paperwork",
      minutes: 30,
      intro:
        "Old paperwork quietly overrides new intentions. Wills, pension nominations and insurance forms written during a previous marriage, or straight after it, often say something neither of you now wants. This is the checklist to take to your lawyers.",
      blocks: [
        {
          kind: "check",
          title: "The paperwork checklist",
          items: [
            "Separate lawyers for each of you. A shared lawyer is a common reason agreements are later challenged.",
            "Full disclosure, on paper, both ways, before anything is drafted (your pages from the full picture section are the start).",
            "Sign well before the wedding. An agreement signed in the final days invites the argument that one of you was under pressure.",
            "New wills, made after the agreement. In England and Wales, a will made before marriage is cancelled by the marriage unless it was written with that marriage in mind.",
            "Every beneficiary form: pensions, retirement accounts, life insurance, death-in-service benefits. In many places these pass outside the will. In the UK, most unused pension funds count towards inheritance tax for deaths on or after 6 April 2027: what passes to a husband, wife or civil partner stays exempt, but what you leave to your children counts. If your plan uses a pension to provide for them, have it checked.",
            "Powers of attorney and healthcare decisions: who decides for you if you can't, your spouse or your children, or both together.",
            "A review date. Agree to look at the agreement again after big changes: a sale, a death, a move abroad, or every five years.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "One US detail lawyers often flag: a spouse's right to survivor benefits from many workplace retirement plans, such as a 401(k), can only be waived by the spouse, after the wedding, on the plan's own form. A prenup signed before the wedding can't do it on its own, because you aren't spouses yet. It can include a promise to sign the waiver once you are.",
        },
        {
          kind: "worksheet",
          id: "timeline",
          summary: true,
          title: "Our timeline",
          fields: [
            { id: "lawyers", label: "First meeting with our separate lawyers, by" },
            { id: "disclosure", label: "Full disclosure swapped, by" },
            { id: "signed", label: "Agreement signed, by (well before the wedding)" },
            { id: "wills", label: "New wills and every beneficiary form updated, by" },
            { id: "review", label: "When we'll review it" },
          ],
        },
      ],
    },
    {
      id: "talk",
      area: "talk",
      title: "Talking about it",
      minutes: 20,
      intro:
        "Most couples who avoid this conversation aren't hiding anything. They're afraid of what asking will sound like. The words matter more than the timing.",
      blocks: [
        {
          kind: "p",
          text: "John Gottman's research found that the way a difficult conversation starts largely predicts how it ends, and that a harsh start rarely recovers. A gentle start describes what you feel and what you want, without blame. For an agreement, that means starting with what you want for the marriage, not what you're protecting from it.",
        },
        {
          kind: "scripts",
          items: [
            {
              moment: "Raising it for the first time",
              say: "I want us to never have to fight about money, and I want both our families to feel looked after. Could we plan that together, properly, with lawyers, before the wedding?",
            },
            {
              moment: "\"Don't you trust me?\"",
              say: "I trust you completely. This is about our children and about the things neither of us can control, not about you. I'd want the same for you.",
              ifPushed: "If it helps, let's write it so it protects you as much as me. What would you want in it?",
            },
            {
              moment: "Your partner raises it and you feel hurt",
              say: "I'll be honest, it stung for a second. Can you tell me what you're worried about, so I understand it?",
            },
            {
              moment: "When the children's share comes up",
              say: "I want my children to know what's theirs, and I want you to be secure in our home. I think we can do both. Can we look at how?",
            },
          ],
        },
        {
          kind: "worksheet",
          id: "fears",
          each: true,
          title: "Before the conversation (each of you, separately)",
          fields: [
            { id: "with", label: "What I'm afraid an agreement says about us" },
            { id: "without", label: "What I'm afraid of if we don't have one" },
            { id: "reassure", label: "What would reassure me" },
          ],
        },
      ],
    },
    {
      id: "brief",
      fixed: "end",
      title: "Your brief for the lawyers",
      intro:
        "Everything you've agreed, on one page. Print it or save it as a PDF and give a copy to each lawyer. It won't replace their questions, but it will make the first meeting about drafting rather than discovering.",
      blocks: [
        {
          kind: "worksheet",
          id: "open",
          summary: true,
          title: "What's left",
          fields: [
            { id: "agreed", label: "What we've agreed (in one or two lines)" },
            { id: "notyet", label: "What we haven't agreed yet" },
            { id: "questions", label: "Questions for our lawyers" },
          ],
        },
        { kind: "summary", title: "Our brief for the lawyers" },
      ],
    },
  ],
  notes: {
    m1: "Without each other's full picture on paper, any agreement you sign rests on what each of you assumed. Courts in England and Wales, and many US states, look hard at whether both people knew what the other had. Start with the one-page swap: it's the first thing your lawyers will ask for anyway.",
    m2: "Anything you'd rather your partner didn't know is exactly what a later dispute, or a later discovery, turns on. It's also the thing most likely to weaken an agreement. Tell your own lawyer first if that's easier, then tell your partner before anything is signed.",
    m3: "Children who don't know the plan fill the gap with assumptions, and assumptions about inheritance are where stepfamily tensions usually show. Agree the plan together, then each tell your own children, before the wedding.",
    m4: "If you haven't decided, or haven't written it down, the default rules decide for you, and they rarely match what either of you would choose. In a second marriage, the home is often where one set of children is disinherited by accident. The home section shows the four usual arrangements.",
    m5: "Worried or opposed adult children are usually worried about two things: losing their place in your life, and losing what they expected to inherit. The second is easy to answer with a plan told plainly. The first takes time, and the plan helps with that too.",
    m6: "A plan for the home that doesn't match whose name it's in is a plan that may not survive. The title, and in some places the way joint ownership is set up, can override what you've agreed between yourselves. Make the paperwork match the plan.",
    m7: "Assets you mean to keep separate can become shared without anyone deciding it: paid into a joint account, used for the shared mortgage, or spent on the other person's property. Agree what stays separate, keep it in separate accounts, and ask your lawyers how the law where you live treats it.",
    m8: "Wills and beneficiary forms from a previous chapter often still name a former spouse, or leave everything in a way that no longer fits. In many places beneficiary forms pass outside the will, and in England and Wales marriage cancels an earlier will unless it was made with that marriage in mind. List every document and its date.",
    m9: "A shared lawyer can't advise both of you fully, and an agreement where one person had no independent advice is easier to challenge later. Separate lawyers aren't a sign of distrust; they're what makes the agreement hold.",
    m10: "Signing close to the wedding is the classic ground for arguing that one of you was under pressure. California, for one, requires at least seven days between receiving the final agreement and signing it. Aim for months, not days: put the date in the timeline now.",
    m11: "When the subject goes cold or nobody raises it, it tends to surface at the worst moment: the week of the wedding, or after a death. The opening line matters more than the timing. The talking section has words that start it gently.",
    m12: "Feeling mistrusted by the idea of a prenup is very common, and worth saying out loud before your partner raises it. Write down what you're afraid it says about the two of you. The answer is often something the agreement can include, such as protection for you too.",
  },
  contradictions: [
    {
      id: "paper-vs-unsaid",
      when: [{ q: "m1", any: [0] }, { q: "m2", any: [2, 3] }],
      text: "You've each seen the other's full picture on paper, but there's something you're unsure is worth mentioning, or something significant you'd rather your partner didn't know. A disclosure is only as complete as what's on it. If it comes out later, it can weaken the agreement and the trust it was meant to protect.",
    },
    {
      id: "calm-vs-hurt",
      when: [{ q: "m11", any: [0] }, { q: "m12", any: [2, 3] }],
      text: "The mood stays calm when the subject comes up, yet you'd feel mistrusted, or that the marriage was off to a bad start, if your partner asked for a prenup. The calm may last only while it stays general. Say how you'd feel before a draft arrives, not after.",
    },
    {
      id: "plan-vs-title",
      when: [{ q: "m4", any: [0] }, { q: "m6", any: [2, 3] }],
      text: "You've decided in writing what happens to the home, but whose name it's in hasn't really been discussed, or is a touchy subject. A written plan that doesn't match the title may not hold. Make the ownership match the plan.",
    },
    {
      id: "told-vs-paperwork",
      when: [{ q: "m3", any: [0] }, { q: "m8", any: [1, 2, 3] }],
      text: "The children know your plans plainly, but your will and beneficiary forms predate this marriage, or you aren't sure when they were updated. The documents may say something different from what you've told them, and in many places it's the documents that count.",
    },
    {
      id: "calm-but-late",
      when: [{ q: "m11", any: [0] }, { q: "m10", any: [3] }],
      text: "You can talk about it calmly, yet you plan to sign in the week of the wedding. Last-minute signing is the classic ground for arguing that someone was under pressure. You have the hard part already: use it to sign months earlier.",
    },
    {
      id: "known-but-worried",
      when: [{ q: "m3", any: [0, 1] }, { q: "m5", any: [2, 3] }],
      text: "The children know the plan, at least broadly, yet they're worried about money or against the marriage. Knowing isn't the same as being reassured. Ask them directly what worries them; it may be the plan itself, or how and when they heard it.",
    },
  ],
  wordsIntro:
    "You wrote this at the end of your check. It's the reason the rest of this dossier exists: every section below should protect it, and your brief for the lawyers should say it in its first line.",
  sources: [
    "Radmacher v Granatino [2010] UKSC 42 and Standish v Standish [2025] UKSC 26 (UK Supreme Court).",
    "Ministry of Justice, A fairer end to relationships (consultation, 5 June to 14 August 2026); Law Commission of England and Wales, Modernising Wills Law (May 2025).",
    "HMRC: inheritance tax on unused pension funds and death benefits, from 6 April 2027 (gov.uk).",
    "Uniform Premarital Agreement Act (1983), adopted in more than half of US states, and California Family Code section 1615.",
    "US Employee Retirement Income Security Act and Retirement Equity Act of 1984: spousal consent rules for survivor benefits.",
    "Wills Act 1837, section 18 (England and Wales).",
    "Council Regulation (EU) 2016/1103 on matrimonial property regimes.",
    "Corte di Cassazione, ordinance no. 20415 of 21 July 2025; Italian Civil Code, article 540.",
    "Papernow, P. L. (2013). Surviving and Thriving in Stepfamily Relationships: What Works and What Doesn't. Routledge.",
    "Brown, S. L. and Lin, I-F. (2012). The gray divorce revolution: rising divorce among middle-aged and older adults, 1990-2010. Journals of Gerontology: Series B, 67(6), 731-741.",
    "Brown, S. L. and Lin, I-F. (2022). The graying of divorce: a half century of change. Journals of Gerontology: Series B, 77(9), 1710-1720.",
    "Gottman, J. M. and Silver, N. (1999). The Seven Principles for Making Marriage Work.",
  ],
  disclaimer:
    "General information to prepare you for your own lawyers. It isn't legal, tax or financial advice, and it doesn't create a lawyer-client relationship. Laws differ between countries and states and change over time; each of you should take independent advice where you live.",
};
