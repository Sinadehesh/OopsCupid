import "server-only";
import type { PrivateKit } from "./types";

/**
 * PAID, SERVER ONLY. The Quiet Separation Playbook ($249, sku
 * private-separation; Stripe receipt name "The Readiness File" for
 * discretion). Notes and contradiction rules refer to lib/private/tests.ts
 * SEPARATION_CHECK by question id and option position.
 *
 * The line it never crosses: nothing here helps anyone snoop, hide money or
 * move assets. It says the opposite, with the reasons.
 */
export const QUIET_SEPARATION: PrivateKit = {
  slug: "quiet-separation",
  test: "separation-readiness-check",
  sections: [
    {
      id: "start",
      fixed: "start",
      title: "Before anything else",
      intro:
        "This playbook gets you ready for a separation without making anything worse: for you, for your case or for your children. Read this section first, whatever your scores.",
      blocks: [
        {
          kind: "note",
          tone: "safety",
          text: "If you're afraid of your partner, or they control where you go, what you spend or who you see, talk to a domestic abuse advocate before you tell them anything or gather anything. In the US call 1-800-799-7233 or text START to 88788; in England call 0808 2000 247, in Wales 0808 80 10 800, in Scotland 0800 027 1234 and in Northern Ireland 0808 802 1414; in Italy call 1522. In an emergency call 911, 999 or 112. An advocate's safety plan comes before everything in this playbook.",
        },
        {
          kind: "list",
          title: "The red lines, until a lawyer tells you otherwise",
          items: [
            "Don't move, hide, spend down or give away shared money or property. Courts can treat it as wasting shared assets and order it back, and in some places automatic orders forbid it once a case is filed. In California, for example, the divorce summons itself carries orders that stop either spouse transferring or hiding property (beyond everyday spending and the usual course of business) or changing insurance beneficiaries without the other's written consent or a court order. From 1 January 2027 they also forbid letting insurance lapse.",
            "Don't log in to your partner's email, phone, cloud or bank accounts, open their post, or put tracking apps on their devices. Depending on where you live, that can break the law, and it can count against you.",
            "Don't record calls or conversations without checking the law where you live. Some places, California among them, require everyone's consent.",
            "Don't take on new debts, cancel insurance or change beneficiaries without advice.",
            "Don't delete messages, emails or files. Deleting can look like hiding.",
            "Don't post about the separation, or about your partner, online.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "This is general information to help you prepare, not legal advice. Family law differs between countries and states, and it changes. Take your own advice where you live.",
        },
        {
          kind: "p",
          text: "Work through the sections in the order shown: it follows your scores, least ready first. Each section ends with a worksheet. What you write stays on this device, and the last section turns it into a one-page brief for your first lawyer meeting.",
        },
        {
          kind: "note",
          tone: "tip",
          text: "For privacy, read this in a private browsing window on a device only you use, and print or save the brief somewhere only you can open. The Quick exit button leaves the page at once, and the button at the end of your answers clears them, and your worksheets, from this device.",
        },
      ],
    },
    {
      id: "privacy",
      area: "safety",
      title: "Safety and privacy",
      minutes: 30,
      intro:
        "Before you plan anything, make sure your planning stays private. Most people are surprised by how much a shared device, account or phone plan gives away.",
      blocks: [
        {
          kind: "check",
          title: "Your devices and accounts (20 minutes)",
          items: [
            "Use a device only you use for anything to do with this. A work laptop isn't private either: your employer may be able to see what's on it.",
            "Open a new email address that only you can open, and use it for lawyers, advocates and this playbook. Don't save its password on a shared device.",
            "Check where your phone shares your location: Find My on an iPhone, location sharing in Google Maps, family-plan apps, car apps and smart-home apps. On an iPhone with iOS 16 or later, Safety Check (in Settings, under Privacy & Security) lists the people and apps that can see your location and information. Read the safety note below before you switch anything off.",
            "Check which devices are signed in to your own email and cloud accounts (their security settings list them).",
            "Look for shared cloud accounts and backups: photos, messages and notes can sync to a computer or tablet your partner uses.",
            "Search in a private browsing window, and close it when you're done.",
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "If you're afraid of your partner, ask an advocate before you change passwords, settings or location sharing. A sudden change can be noticed, and an advocate can help you decide what's safe to change, and when.",
        },
        {
          kind: "list",
          title: "Signs this is about safety, not only privacy",
          items: [
            "They check your phone, messages or spending, and you feel you have to account for everything.",
            "They control the money so that you can't act without them.",
            "They've threatened you, the children, themselves or your things, or you've changed what you do to avoid their reaction.",
            "You're afraid of how they'll react when you tell them.",
          ],
        },
        {
          kind: "p",
          text: "If any of these fit, the numbers in the first section are the right first call. Advocates help with safety plans, somewhere to stay and your legal options, and it costs nothing.",
        },
        {
          kind: "worksheet",
          id: "privacy",
          title: "My privacy plan",
          fields: [
            { id: "device", label: "The device I'll use for this:" },
            { id: "email", label: "The email address I'll use (never its password):" },
            { id: "fix", label: "What I need to check or change, and when:", rows: 3 },
            { id: "person", label: "The one person who knows what I'm planning:" },
          ],
        },
      ],
    },
    {
      id: "money",
      area: "money",
      title: "The money picture",
      minutes: 60,
      intro:
        "The most useful thing you can bring to a first lawyer meeting is a clear list of what you both own and owe. You don't need exact figures yet, and you don't need anything you're not entitled to see.",
      blocks: [
        {
          kind: "steps",
          title: "Build the list from memory first",
          items: [
            {
              label: "What you own",
              detail:
                "Homes and land, bank and savings accounts, investments, the business or shares in one, pensions and retirement accounts, life insurance with a cash value, cars, art, jewellery and other valuables, money owed to you, crypto.",
            },
            {
              label: "What you owe",
              detail: "Mortgages, loans, credit cards, tax due, personal guarantees on business debts, money owed to family.",
            },
            {
              label: "For each line",
              detail:
                "Whose name it's in (yours, theirs, joint, a company or a trust), roughly what it's worth, when and how it came (before the relationship, during it, as a gift or an inheritance), and where the paperwork is.",
            },
            {
              label: "Mark the gaps",
              detail:
                "Write \"not sure\" wherever you are. Every gap becomes a question for your lawyer, who can get the answers through formal disclosure.",
            },
          ],
        },
        {
          kind: "list",
          title: "How it's usually treated, broadly",
          items: [
            "US: nine states treat most property acquired during the marriage as community property, belonging to you both (Arizona, California, Idaho, Louisiana, Nevada, New Mexico, Texas, Washington and Wisconsin). That doesn't always mean half each. California divides it equally, but judges in Texas divide it in a way that's \"just and right\", and in Washington \"just and equitable\", which can be uneven. The other states divide marital property \"equitably\", which doesn't always mean equally either. Property owned before the marriage, or inherited, is often treated as separate, but mixing it with shared money can change that.",
            "England and Wales: courts look first at what each of you and any children need, and at sharing what was built during the marriage, with equal sharing as the yardstick (White v White, 2000). In Standish v Standish (2025) the Supreme Court confirmed that sharing doesn't reach what one of you brought or inherited, unless over time you both treated it as shared. It can still be used to meet needs.",
            "Italy: unless you chose separazione dei beni, the default is comunione legale, where most of what was acquired during the marriage is owned jointly. After a divorce, the allowance one spouse may pay the other also recognises what each contributed to family life (Corte di Cassazione, Sezioni Unite, ruling 18287 of 2018).",
            "If you're not married: the rules above are for married couples and civil partners. Unmarried partners usually keep what's in their own name, and the home and shared savings turn on whose name they're in and what you agreed, so written agreements and proof of what each of you paid matter more. There's no \"common law marriage\" in England and Wales, and only a few US states recognise it. In 2026 the government consulted on giving unmarried couples in England and Wales some rights after three years together, or a child, but that wasn't law when we last checked. Arrangements for children apply whether or not you married.",
            "Everywhere: in a divorce, both of you will normally have to disclose everything you own and owe. Hiding assets backfires, and so does guessing.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "These are broad starting points, not answers. How a business, a trust or a pension is treated depends on details your lawyer will need to see.",
        },
        {
          kind: "list",
          title: "If there's a business, a trust or complex investments",
          items: [
            "Don't try to value the business yourself. Lawyers usually bring in an independent valuer.",
            "Note what you know about who owns which share, and any shareholder agreement.",
            "Note any trusts you benefit from or set up, and who the trustees are.",
            "Note any prenup or postnup, and where the signed copy is.",
          ],
        },
        {
          kind: "worksheet",
          id: "assets",
          title: "What we own and owe",
          summary: true,
          fields: [
            { id: "own", label: "What we own (what, whose name, rough value):", rows: 6 },
            { id: "owe", label: "What we owe:", rows: 4 },
            { id: "unsure", label: "What I'm not sure about:", rows: 3 },
          ],
        },
        {
          kind: "worksheet",
          id: "budget",
          title: "My monthly numbers",
          fields: [
            { id: "now", label: "What I spend in a month now:", rows: 2 },
            { id: "after", label: "What I'd need on my own, including somewhere to live:", rows: 3 },
            { id: "access", label: "Money I can use in my own name today:" },
          ],
        },
      ],
    },
    {
      id: "records",
      area: "records",
      title: "Your records, gathered lawfully",
      minutes: 120,
      intro:
        "Copies make the first meeting faster and the advice better. The rule is simple: copy what's yours or jointly yours, and leave the rest to your lawyer and the formal disclosure process.",
      blocks: [
        {
          kind: "check",
          title: "What to gather, if you're entitled to see it",
          items: [
            "Tax returns for the last three to five years, including joint returns you signed.",
            "At least twelve months of statements for your own and joint bank, savings, card and investment accounts. In Italy, go back three years.",
            "Pension and retirement statements in your name, and for joint accounts.",
            "The mortgage, deeds or lease, and any other loans.",
            "Insurance policies: life, home, health and car.",
            "Your pay slips, bonus letters and any share-option or equity papers in your name.",
            "Any prenup, postnup, will or trust document you signed or hold a copy of.",
            "For a family business you work in: the papers you already see as part of your role.",
            "Photos of valuables, and their receipts if you have them.",
          ],
        },
        {
          kind: "list",
          title: "Where to get copies without asking your partner",
          items: [
            "Your own and joint online banking: download statements as PDFs.",
            "Your bank or pension provider: ask for copies of statements for accounts in your name.",
            "The tax authority: in the US, the IRS lets you request transcripts of returns you filed, joint ones included.",
            "Your employer's payroll or benefits portal.",
          ],
        },
        {
          kind: "list",
          title: "Leave these to your lawyer",
          items: [
            "Your partner's own accounts, email, phone and messages.",
            "Post addressed to your partner.",
            "Business records you could only reach through their login.",
            "Anything locked or password-protected that isn't yours.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "If your partner controls the paperwork, don't take matters into your own hands. In a divorce, both of you will normally have to disclose your finances in full: in England and Wales on a court form called Form E, with twelve months of statements for every account; in the US through mandatory disclosure or discovery; and in Italy with three years of tax returns and bank statements. Your lawyer can ask for what you can't see.",
        },
        {
          kind: "check",
          title: "Keep the copies safe",
          items: [
            "Store them somewhere only you can open: your new email, a cloud account nobody else uses, or with your lawyer once you have one.",
            "Not on a shared computer, a family cloud account or a shared phone.",
            "Keep a short list of what you've gathered and when.",
          ],
        },
        {
          kind: "worksheet",
          id: "papers",
          title: "My records list",
          summary: true,
          fields: [
            { id: "have", label: "What I've gathered:", rows: 4 },
            { id: "missing", label: "What's missing, and who holds it:", rows: 3 },
            { id: "where", label: "Where my copies are kept:" },
          ],
        },
      ],
    },
    {
      id: "children",
      area: "children",
      title: "The children and the home",
      minutes: 45,
      intro:
        "Children usually cope best when their parents keep them out of the middle. Planning that before the first conversation is the most protective thing you can do for them.",
      blocks: [
        {
          kind: "p",
          text: "In a study of 522 teenagers whose parents had separated, Christy Buchanan, Eleanor Maccoby and Sanford Dornbusch found that those who felt caught between their parents were worse off. They felt it more when their parents were hostile and didn't cooperate, and less when they stayed close to both.",
        },
        {
          kind: "list",
          title: "What you'll never do in front of the children",
          items: [
            "Argue about the separation, money or new partners.",
            "Ask them to carry messages, or to tell you what happens at the other home.",
            "Criticise the other parent, or let your family do it.",
            "Ask them to choose, or to keep secrets.",
          ],
        },
        {
          kind: "steps",
          title: "Telling the children",
          items: [
            { label: "Together, if it's safe", detail: "Agree what you'll say first, and tell them together, in one conversation, somewhere familiar." },
            {
              label: "Short and honest",
              detail: "\"We've decided to live in two homes. It's a grown-up decision, and it isn't because of anything you did.\"",
            },
            { label: "What stays the same", detail: "School, friends, activities, pets: say what won't change, and what happens next week." },
            {
              label: "Questions welcome",
              detail: "Tell them they can ask anything, any time, and that you'll both go on loving them. Expect the questions to come later, in pieces.",
            },
            {
              label: "Their age",
              detail: "Younger children need simple, concrete answers about routines. Teenagers need more honesty and some say, but never the adult details.",
            },
          ],
        },
        {
          kind: "list",
          title: "The home, in the first months",
          items: [
            "Where will each of you live, and can you afford it on your own?",
            "Who stays in the family home for now, and does that suit the children's routines?",
            "Get advice before you move out: depending on where you live, it can affect the home or the arrangements for the children.",
          ],
        },
        {
          kind: "p",
          text: "When it's time to agree arrangements, ask about mediation. In a study that randomly assigned parents in custody disputes to mediation or to court, Robert Emery and colleagues found that 12 years later the parent the children didn't live with had stayed more involved, and in more contact, when the family had mediated, without more conflict between the parents.",
        },
        {
          kind: "worksheet",
          id: "kids",
          title: "The children's plan",
          summary: true,
          fields: [
            { id: "never", label: "What we'll never do in front of them:", rows: 3 },
            { id: "tell", label: "How, when and where we'll tell them:", rows: 3 },
            { id: "wish", label: "What I'd want for where they live and how they see us both:", rows: 3 },
          ],
        },
        {
          kind: "worksheet",
          id: "home",
          title: "Where I'll live",
          fields: [
            { id: "where", label: "Where I'd live in the first months:" },
            { id: "cost", label: "What it would cost, and how I'd pay:" },
          ],
        },
      ],
    },
    {
      id: "talk",
      area: "plan",
      title: "The conversation and the first meeting",
      minutes: 45,
      intro: "How you say it shapes what follows. So does who you choose to advise you.",
      blocks: [
        {
          kind: "check",
          title: "Choosing the moment",
          items: [
            "A calm, private time, with the children out of the house and nowhere either of you has to be.",
            "Not during or after an argument, not on a special day, and not by message unless it's unsafe to do it in person.",
            "Decide in advance how long you'll talk, and that you won't negotiate anything that night.",
            "Have somewhere to go afterwards, and someone to call.",
          ],
        },
        {
          kind: "scripts",
          title: "What to say",
          items: [
            {
              moment: "The first sentence",
              say: "I need to tell you something difficult. I've thought about it for a long time, and I've decided I want to separate.",
              ifPushed: "I'm not asking you to agree with it tonight. I wanted you to hear it from me, calmly.",
            },
            {
              moment: "If they ask why",
              say: "I've been unhappy for a long time, and I don't think that's going to change. I don't want to go through every reason tonight.",
              ifPushed: "We can talk about it more, with help if you want. Tonight I just wanted to be honest.",
            },
            {
              moment: "If they say you can fix it",
              say: "I know this is a shock. I've thought about it very carefully, and I'm sure.",
              ifPushed: "If you'd like us to see a counsellor to help us do this well, I'm open to that.",
            },
            {
              moment: "If they ask about money or the house",
              say: "I want us both to be treated fairly. I'm not going to decide anything tonight. We'll each get advice.",
            },
            {
              moment: "If it turns into an argument (say this, then go to the place you planned)",
              say: "I don't want to fight. I'm going to stop here, and we can talk again when we're both calmer.",
              ifPushed: "I'm going now. We can talk tomorrow.",
            },
          ],
        },
        {
          kind: "list",
          title: "Ways to separate that keep the temperature down",
          items: [
            "Mediation: a neutral mediator helps you both reach an agreement, and each of you can still take your own legal advice. In England and Wales you'll usually need to attend a mediation information meeting (a MIAM) before applying to court about children or money, unless an exemption applies, such as domestic abuse or real urgency. Until March 2027 a government voucher can pay up to £500 towards mediation about children.",
            "Collaborative law: each of you has a lawyer, and everyone agrees to settle without going to court.",
            "Negotiation through lawyers, with court as the last resort.",
          ],
        },
        {
          kind: "list",
          title: "How long the divorce itself takes, at the least",
          items: [
            "California: six months from the day your partner is served with the papers, and often longer. One of you normally needs to have lived in the state for six months, and in the county for three.",
            "Other US states: each has its own rules. Some have a waiting period, and some ask you to live apart first.",
            "England and Wales: normally at least seven months. You don't have to give a reason. You wait 20 weeks before you can ask for the conditional order, then at least 43 days before the final one.",
            "Italy: you normally separate first. You can divorce six months after an agreed separation, or twelve after a contested one, and both can be asked for in one application.",
            "Settling the money and the children can take longer than the divorce, so ask your lawyer about those separately.",
          ],
        },
        {
          kind: "questions",
          title: "Questions for the first lawyer meeting",
          items: [
            "How does the law here treat what we own: the home, the business, pensions, and anything from before the marriage or inherited?",
            "What should I do, and not do, in the next few weeks?",
            "What will the process look like for us, and roughly how long might it take?",
            "Which route suits us: mediation, collaborative law, negotiation or court?",
            "How do you charge, roughly what might it cost, and who else on your team would work on it?",
            "What do you need from me, and what can you get through disclosure?",
            "How are arrangements for children usually decided here?",
            "Have you handled cases with a business or trusts like ours?",
          ],
        },
        {
          kind: "note",
          tone: "tip",
          text: "Choose your own lawyer: not one who already acts for your partner, your family or the business, who may be unable to act for you. A family law specialist is worth more than a famous name. Many offer a first consultation; ask about the fee when you book.",
        },
        {
          kind: "worksheet",
          id: "talk",
          title: "My conversation plan",
          summary: true,
          fields: [
            { id: "when", label: "When and where I'll tell them:" },
            { id: "first", label: "My first sentence:", rows: 2 },
            { id: "after", label: "Where I'll go and who I'll call afterwards:" },
          ],
        },
        {
          kind: "worksheet",
          id: "lawyer",
          title: "My lawyer shortlist",
          summary: true,
          fields: [
            { id: "names", label: "Names to call, and how I found them:", rows: 3 },
            { id: "ask", label: "My three most important questions:", rows: 3 },
          ],
        },
      ],
    },
    {
      id: "brief",
      fixed: "end",
      title: "Your one-page brief",
      intro:
        "Everything you've written, on one page, to take to your first meeting. Print it, or save it as a PDF somewhere only you can open.",
      blocks: [
        {
          kind: "p",
          text: "Bring the brief and your copies to the first meeting. If you're not ready to share something, leave it out; you can add it later.",
        },
        { kind: "summary", title: "My brief for the first lawyer meeting" },
      ],
    },
  ],
  notes: {
    s1: "If raising something hard leads to anger that can turn nasty, or you're afraid of their reaction, plan the conversation around your safety, not around the best moment. Talk to an advocate first (the numbers are in the first section), have somewhere to go, and don't tell them alone at home if you fear how they'll react.",
    s2: "Being checked on, and having to account for everything, is what advocates call controlling behaviour. It also means your planning is more likely to be seen. Talk to an advocate before you change anything, and use a device and an email address your partner can't reach.",
    s3: "If your partner can see your searches, messages or location, they may learn about your plans before you're ready to tell them, on their timing rather than yours. Fix this before anything else: the privacy check takes about 20 minutes.",
    s4: "If you only know your side, or your partner handles the money, you're far from alone, and it isn't a failing. Start the list from memory tonight, then fill the gaps lawfully: your own and joint statements, joint tax returns, and later your partner's formal disclosure, which your lawyer can require.",
    s5: "Businesses, investments and trusts are where separations get slow and expensive, usually because one person doesn't know how they're held. Note what you do know: names, rough values, who manages them. Your lawyer can ask for the rest, and a business will normally need an independent valuer.",
    s6: "Without money in your own name, it's hard to pay a deposit, a lawyer's first fee or the first months on your own. Opening an account in your own name is normally fine. Moving shared money into it is something to do only on your lawyer's advice.",
    s7: "If key papers are somewhere only your partner can reach, or you're not sure where they are, don't go looking. Write down what exists and where you think it is. In a divorce, both of you will normally have to disclose everything, and your lawyer can require it.",
    s8: "Looking through your partner's phone, email or accounts, or moving money where they can't reach it, can break the law depending on where you live, and courts can order money returned and treat it as wasting shared assets. It also hands your partner a grievance before you've said a word. Gather only what's yours or jointly yours.",
    s9: "Copies kept at home, in a shared cloud or on a shared computer can be found, and that can bring the conversation forward on someone else's timing. Keep them in your new email, a cloud account only you use, or with your lawyer.",
    s10: "If you haven't thought it through yet, or the children would be the biggest fight, start there: write down what you'd want for them, and what you'll never do in front of them. Ask about mediation early. In a study that randomly assigned families to mediation or court, the parent the children didn't live with stayed more involved with them 12 years later when the family had mediated (Emery and colleagues, 2001).",
    s11: "Not knowing where you'd live, or how you'd pay for it, is what keeps many people stuck, or rushes them into a move they regret. Work out two options and their monthly cost this week. Get advice before you move out: it can affect the home or the arrangements for the children.",
    s12: "Going through this with nobody to talk to makes every decision harder. One confidential conversation this week, with a therapist, a lawyer or a friend you trust, changes that. If you're afraid of your partner, an advocate is the right first call.",
    s13: "Avoiding the picture, or expecting it to come out in an argument, usually means it will happen on the worst possible night. Write your first sentence now, and choose the time and the place. The scripts in the conversation section help with what comes after.",
    s14: "The lawyer your family or business already uses may act for your partner or the business, and may not be able to act for you. Choose your own: a family law specialist, ideally one used to business assets. If you don't know where to start, the questions in the conversation section help you compare two or three.",
  },
  contradictions: [
    {
      id: "plan-vs-device",
      when: [{ q: "s13", any: [0] }, { q: "s3", any: [2, 3] }],
      text: "You've planned what you'll say and when, but your partner may be able to see your searches or messages on a shared device or account. Your chosen moment only works if they don't find out first. Do the privacy check before anything else.",
    },
    {
      id: "list-vs-papers",
      when: [{ q: "s4", any: [0] }, { q: "s7", any: [2, 3] }],
      text: "You can list nearly everything you both own, but you couldn't show most of it: the papers are out of reach, or you're not sure where they are. A list without paperwork is a start, not evidence. Gather the copies you're entitled to, and note where the rest is.",
    },
    {
      id: "home-vs-money",
      when: [{ q: "s11", any: [0] }, { q: "s6", any: [2, 3] }],
      text: "You know where you'd live and believe you can afford it, but almost everything is in joint accounts or your partner's name. Work out how you'd pay the deposit and the first months before you tell them, and ask your lawyer how to do it properly.",
    },
    {
      id: "calm-but-shortcuts",
      when: [{ q: "s1", any: [0] }, { q: "s8", any: [2, 3] }],
      text: "Your partner listens even when it's hard, yet you'd consider looking through their phone or moving money first. With someone who listens, those shortcuts cost you the trust a calm separation needs, and they can count against you. Keep to what's yours or jointly yours.",
    },
    {
      id: "children-and-argument",
      when: [{ q: "s10", any: [3] }, { q: "s13", any: [3] }],
      text: "The children could be the biggest fight, and you expect the news to come out in an argument. That's the combination that puts children in the middle. Plan the first conversation for a time they're out of the house, and write the children's plan before you say anything.",
    },
    {
      id: "unknown-money-family-lawyer",
      when: [{ q: "s5", any: [1, 2] }, { q: "s14", any: [3] }],
      text: "You don't know how the business, investments or trusts are held, and you'd use the lawyer your family or business already uses. That lawyer may act for the very structures you need explained. Choose your own, ideally one used to business and trust assets.",
    },
    {
      id: "papers-unsafe",
      when: [{ q: "s7", any: [0] }, { q: "s9", any: [2, 3] }],
      text: "You have the papers, or could get them quickly, but nowhere safe to keep the copies. Copies found at home can bring the conversation forward on someone else's timing. Keep them where only you can open them.",
    },
  ],
  wordsIntro:
    "You wrote this at the end of your check. Keep it in mind as you read: the sections below are ordered to make it smaller, and your brief at the end should answer it.",
  sources: [
    "Buchanan, C. M., Maccoby, E. E. and Dornbusch, S. M. (1991). Caught between parents: Adolescents' experience in divorced homes. Child Development, 62(5), 1008-1029.",
    "Emery, R. E., Laumann-Billings, L., Waldron, M. C., Sbarra, D. A. and Dillon, P. (2001). Child custody mediation and litigation: Custody, contact, and coparenting 12 years after initial dispute resolution. Journal of Consulting and Clinical Psychology, 69(2), 323-332.",
    "California Family Code section 2040, as amended by AB 1297 from 1 January 2027: the automatic orders on the divorce summons. California Courts self-help guide: the six-month minimum and residence rules.",
    "How community property is divided: Texas Family Code section 7.001; Revised Code of Washington 26.09.080.",
    "California Penal Code section 632: recording a confidential conversation needs everyone's consent.",
    "White v White [2000] UKHL 54, Miller v Miller; McFarlane v McFarlane [2006] UKHL 24, and Standish v Standish [2025] UKSC 26 (England and Wales).",
    "Ministry of Justice, A fairer end to relationships (consultation, 5 June to 14 August 2026); GOV.UK guidance on getting a divorce and the family mediation voucher scheme.",
    "Children and Families Act 2014, section 10: the mediation information and assessment meeting (MIAM).",
    "What each side has to disclose: Form E (England and Wales); California Courts self-help guide, declarations of disclosure; Italian Code of Civil Procedure, article 473-bis.12.",
    "Italian Civil Code, article 159 (the default regime of comunione legale); Corte di Cassazione, Sezioni Unite, ruling 18287 of 11 July 2018 (the divorce allowance).",
    "US National Domestic Violence Hotline (thehotline.org) and Refuge's National Domestic Abuse Helpline: safety planning guidance. Helplines: Live Fear Free (Wales), Scotland's Domestic Abuse and Forced Marriage Helpline, the Domestic and Sexual Abuse Helpline (Northern Ireland) and 1522 (Italy).",
    "Apple Personal Safety User Guide: Safety Check.",
  ],
  disclaimer:
    "General information to help you prepare for your own lawyer. It isn't legal, financial or tax advice, and it isn't a safety plan. Laws differ between countries and states and change over time. If you're in danger, call 911, 999 or 112.",
};
