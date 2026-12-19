import type { PrivateTestSlug } from "./types";

/**
 * OopsCupid Private essays (Dec 19, 2026): the late-night searches people
 * with more at stake actually type, answered plainly, each ending in its free
 * check. Facts only from the sources listed under each essay
 * (docs/growth/PRIVATE-LINE.md). Public; rendered by app/private/essays.
 */

export interface PrivateEssay {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  dek: string;
  check: PrivateTestSlug;
  /** The line above the button to the check. */
  cta: string;
  published: string;
  readMinutes: number;
  sections: { h: string; paras: string[] }[];
  faq: { q: string; a: string }[];
  sources: string[];
}

export const PRIVATE_ESSAYS: PrivateEssay[] = [
  {
    slug: "life-after-selling-your-company-marriage",
    title: "After the exit: what selling a company does to a marriage",
    metaTitle: "Life after selling your company: what it does to a marriage",
    description:
      "The money arrives, the calendar empties, and two people who were a team find themselves out of step. What the research says about money, time and identity after an exit, and what to do first.",
    dek: "The money arrives, the calendar empties, and two people who were a team find themselves out of step. What the research says, and what to do first.",
    check: "couples-alignment-check",
    cta: "Where are the two of you out of step? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 6,
    sections: [
      {
        h: "The part nobody prepares you for",
        paras: [
          "Selling a company is supposed to be the happy ending. The wire arrives, the congratulations come in, and for a few weeks it feels like one. Then something stranger starts. The founder wakes up with no board meeting, no team waiting and no reason to be anywhere. The partner who held the house together through the hard years finds the other person suddenly home all day, restless, and asking questions about things that were never theirs to run.",
          "Founders often describe losing three things at once: the structure of their days, the sense of purpose the company gave them, and the identity that came with the title. Psychologists Stephen Goldbart and Joan DiFuria coined the phrase \"sudden wealth syndrome\" for the stress, guilt and isolation that can follow a large, sudden change in money. It isn't a medical diagnosis, but it names something real: money solves the problems it was meant to solve and brings a few new ones.",
          "Those new problems land on the marriage first, because that's where the change is lived every day.",
        ],
      },
      {
        h: "Two calendars, one house",
        paras: [
          "An exit isn't a retirement, but the pattern is familiar from research on couples where one partner stops working. Sociologists Phyllis Moen, Jungmeen Kim and Heather Hofmeister studied retirement and marriage and found that conflict was highest when one partner had retired while the other was still working. Couples generally did better once the transition was a couple of years behind them.",
          "The practical version: one of you has a calendar that just emptied, and the other's is as full as ever. One wants to travel now; the other has commitments, friendships and routines built over years. Neither of you is wrong, but if nobody says it out loud, both of you start keeping score.",
        ],
      },
      {
        h: "Money that used to be an abstraction",
        paras: [
          "Before the sale, the company's value was a number on paper. Afterwards it's real, and real money has to be decided about. In a study of more than 4,500 couples, Jeffrey Dew, Sonya Britt and Sandra Huston found that disagreements about money were a stronger predictor of divorce than disagreements about other topics.",
          "It usually isn't the amount that causes trouble. It's who decides. British sociologist Jan Pahl showed in her research on money and marriage that the way couples organise money, and who has the final say, shapes the balance of power between them. After an exit, the person whose name was on the cap table often assumes the say by default. The other partner, who may have carried the family through the years that made the exit possible, can find themselves asking permission.",
        ],
      },
      {
        h: "What helps",
        paras: [
          "Name the losses separately from the gains. Each of you writes down what the change has given you and what it has cost you, then swap. It sounds small. It's often the first time the quieter partner has said the second list out loud.",
          "Decide on time deliberately. Agree what a normal week looks like now: what you do together, what each of you keeps for yourselves, and what goes in the calendar first. Don't wait for it to settle on its own.",
          "Agree who decides what. A simple rule helps: decisions that shape your shared life (homes, schooling, big gifts, where you live) are made together, whatever the source of the money. Each of you has personal money that needs no discussion. Requests from family get a shared answer.",
          "Meet once a week. The Gottman Institute's \"State of the Union\" meeting is about an hour: start with appreciations, take turns, and nobody tries to solve anything until both feel understood. It's the habit that stops small resentments becoming large ones.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it normal to feel low after selling a company?",
        a: "Many founders describe a flat or restless period after an exit, even a good one. If low mood lasts more than a couple of weeks, or affects sleep, work or your relationships, talk to a doctor. There's no shame in it.",
      },
      {
        q: "How long does it take couples to adjust after an exit?",
        a: "There's no fixed timeline. Research on retirement suggests the first couple of years of a change like this are the hardest, which is why it's worth talking about early rather than waiting for things to settle.",
      },
    ],
    sources: [
      "Moen, P., Kim, J. E. and Hofmeister, H. (2001). Couples' work/retirement transitions, gender, and marital quality. Social Psychology Quarterly, 64(1), 55-71.",
      "Dew, J., Britt, S. and Huston, S. (2012). Examining the relationship between financial issues and divorce. Family Relations, 61(4), 615-628.",
      "Pahl, J. (1989). Money and Marriage. Macmillan.",
      "Goldbart, S. and DiFuria, J., on sudden wealth syndrome (Money, Meaning and Choices Institute).",
      "The Gottman Institute, the weekly State of the Union meeting.",
    ],
  },
  {
    slug: "when-one-partner-earns-far-more",
    title: "When one partner earns far more: keeping money from becoming power",
    metaTitle: "When one partner earns far more: how to keep money fair",
    description:
      "Income gaps don't break couples. Unspoken rules about who decides do. How couples split costs when one earns far more, and how to agree decision rights before resentment does it for you.",
    dek: "Income gaps don't break couples. Unspoken rules about who decides do. How to set fair rules before resentment sets them for you.",
    check: "couples-alignment-check",
    cta: "Is money quietly deciding things between you? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 5,
    sections: [
      {
        h: "The research is uncomfortable",
        paras: [
          "Economists Marianne Bertrand, Emir Kamenica and Jessica Pan looked at large samples of American couples and found that when a wife earns more than her husband, couples report lower satisfaction with their marriage and are more likely to divorce. The authors connect it to lingering expectations about who \"should\" earn more.",
          "Whichever of you earns more, the lesson is the same: an income gap carries meanings that nobody chose. If you don't talk about them, they decide things for you.",
        ],
      },
      {
        h: "Money becomes power unless you decide otherwise",
        paras: [
          "Jan Pahl's research on money and marriage showed that how couples organise money, and who has the final say, shapes power between them. When one partner earns far more, the default is that their preferences win, often without anyone noticing. Holidays get chosen around their calendar. Purchases get approved, or not. The partner who earns less starts explaining small spending and stops raising big wishes.",
          "In a study of more than 4,500 couples, Jeffrey Dew and colleagues found that disagreements about money predicted divorce more strongly than disagreements about other topics. The gap itself isn't the danger. Silent rules about it are.",
        ],
      },
      {
        h: "Four ways couples split costs",
        paras: [
          "Fifty-fifty: simple, and it feels fair at the start, but it can quietly limit the life you share to what the lower earner can afford, or leave them stretched to keep up.",
          "In proportion to income: each pays the same share of what they earn. Fair on paper, though the lower earner can still end up with very little left for themselves.",
          "The higher earner covers shared life, each keeps their own: common when the gap is large. It works when the money comes without strings, and fails when it comes with a vote.",
          "Everything pooled: the most married of the four, and it works best when you've agreed in advance how big decisions are made.",
          "None of these is right or wrong. What matters is that you chose it together, and that you revisit it when things change.",
        ],
      },
      {
        h: "Decide who decides",
        paras: [
          "Write down three things. Decisions that shape your shared life (a home, a move, schooling, large gifts) are made together, with an equal say, whoever pays. Each of you has personal money that needs no permission and no explanation. Above an amount you agree, nothing is spent without talking first.",
          "Then agree how you'll handle requests from family and friends, because they will come. A shared rule (\"we decide together, and we answer together\") protects both of you from being the one who always says no.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a 50/50 split fair when incomes are very different?",
        a: "It's fair if you both chose it knowing the alternatives. Many couples with a large gap find that a proportional split, or one partner covering shared costs, feels fairer in practice. The key is choosing together and reviewing it when circumstances change.",
      },
      {
        q: "Should we have a joint account?",
        a: "Many couples do well with three pots: a joint account for shared costs and one personal account each. It keeps shared life simple and personal spending private, which removes a surprising amount of friction.",
      },
    ],
    sources: [
      "Bertrand, M., Kamenica, E. and Pan, J. (2015). Gender identity and relative income within households. The Quarterly Journal of Economics, 130(2), 571-614.",
      "Pahl, J. (1989). Money and Marriage. Macmillan.",
      "Dew, J., Britt, S. and Huston, S. (2012). Examining the relationship between financial issues and divorce. Family Relations, 61(4), 615-628.",
    ],
  },
  {
    slug: "dating-with-money-how-much-to-share",
    title: "Dating with money: how much to share, and when",
    metaTitle: "Dating with money: when to tell someone you're wealthy",
    description:
      "Tell too early and you never find out who someone is. Tell too late and it feels like a secret. A disclosure ladder for dating when you have money, with words you can use.",
    dek: "Tell too early and you never find out who someone is. Tell too late and it feels like a secret. A disclosure ladder that keeps pace with trust.",
    check: "dating-privacy-check",
    cta: "How much can a date find out before you tell them? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 5,
    sections: [
      {
        h: "The two mistakes",
        paras: [
          "The first mistake is telling too early. The company, the sale, the houses: out on the first date, or visible on the profile before you've said hello. From then on you can't tell whether someone is interested in you or in what you have, and neither, sometimes, can they.",
          "The second mistake is the opposite: keeping it hidden so long that it becomes a secret. When someone you've been seeing for months finds out from a search result, it doesn't feel like discretion. It feels like you didn't trust them, and you probably didn't.",
        ],
      },
      {
        h: "Why pacing works",
        paras: [
          "Social penetration theory, developed by psychologists Irwin Altman and Dalmas Taylor in 1973, describes relationships deepening layer by layer as two people disclose more about themselves, gradually and in turn. Each layer shared invites the next. Money disclosed early skips the layers; money hidden too long breaks the pattern of trust that the layers build.",
          "The answer is to give your money the same pace as everything else you share.",
        ],
      },
      {
        h: "A simple ladder",
        paras: [
          "First dates: what you do in general terms and why you like it. \"I built a business and sold it\" is honest. The name, the numbers and the addresses can wait.",
          "Seeing each other regularly: how you actually live, and your values about money, not the amount.",
          "Exclusive and serious: the broad picture of what you have and what you want to protect.",
          "Moving in or engaged: full disclosure, both ways, and a proper conversation about an agreement.",
        ],
      },
      {
        h: "When they ask directly",
        paras: [
          "Decide your sentences before you need them. Being asked \"So what company?\" on a second date is much easier if you've already practised a warm, honest answer, such as \"I'll tell you, I promise. I like people to get to know me first.\"",
          "Watch what happens next. Most people are curious and move on. A pattern of steering back to your assets, homes or possessions is worth noticing.",
        ],
      },
      {
        h: "Reading interest without testing it",
        paras: [
          "Psychologists Margaret Clark and Judson Mills distinguished communal relationships, where people give because they care about each other's needs, from exchange relationships, where giving is tracked and repaid. Healthy partners show care in their own currency: time, effort, attention, a plan they made. What you're looking for is giving that flows both ways, not equal spending.",
          "And one firm rule, from the US Federal Trade Commission's guidance on romance scams: never send money or gifts to someone you haven't met in person.",
        ],
      },
    ],
    faq: [
      {
        q: "When should I tell someone I'm wealthy?",
        a: "In step with everything else you share. A good rule is that the broad picture comes when you're exclusive and serious, and full disclosure when you're moving in or engaged. Before that, values about money matter more than amounts.",
      },
      {
        q: "Should I ask a partner to sign a confidentiality agreement?",
        a: "Some people in the public eye do, once a relationship becomes serious. Talk to a lawyer about when and how. Producing one on an early date usually ends the date.",
      },
    ],
    sources: [
      "Altman, I. and Taylor, D. A. (1973). Social Penetration: The Development of Interpersonal Relationships.",
      "Clark, M. S. and Mills, J. (1979). Interpersonal attraction in exchange and communal relationships. Journal of Personality and Social Psychology, 37(1), 12-24.",
      "US Federal Trade Commission, consumer guidance on romance scams.",
    ],
  },
  {
    slug: "dating-app-privacy-when-you-have-money",
    title: "Dating-app privacy when you have money: a 30-minute check",
    metaTitle: "Dating app privacy when you have money: a 30-minute check",
    description:
      "What a match can find about you before the first date, how to close the biggest gaps in half an hour, how to check they're real, and how to get off people-search sites in the US, California and Europe.",
    dek: "What a match can find about you before the first date, and how to close the biggest gaps in half an hour.",
    check: "dating-privacy-check",
    cta: "How exposed is your dating profile? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 6,
    sections: [
      {
        h: "What a match can find",
        paras: [
          "A curious match with ten minutes and your first name can usually find far more than you'd expect. A search of your name with your city or your company. A reverse image search of your profile photos, which often leads straight to a LinkedIn page, a press photo or a company website. From there, people-search sites that pull addresses, relatives and phone numbers into one page, and in many places, public property records.",
          "Most matches never look. The few who do, and who are looking for money, are the reason to close the gaps.",
        ],
      },
      {
        h: "The fastest fixes",
        paras: [
          "Use photos that appear nowhere else online. This is the single quickest change: a reverse image search of a unique photo leads nowhere.",
          "Take the company name and exact title off your profile. \"Run a business\" or \"work in investing\" is honest and enough.",
          "Check every background: the outside of your house, street signs, number plates, boats, planes, recognisable art, school uniforms.",
          "Use a second number and a dating-only email. Give out your main number once you've decided to.",
          "Set payment apps, fitness apps and photo accounts to private. Public payment histories and running maps reveal more than most people realise.",
        ],
      },
      {
        h: "Getting off people-search sites",
        paras: [
          "California residents can now send a single deletion request to every registered data broker through the state's free Delete Request and Opt-out Platform (DROP), run by the California Privacy Protection Agency. It opened to consumers on 1 January 2026, and brokers have had to process its requests since 1 August 2026, checking for new ones every 45 days.",
          "Elsewhere in the US, most people-search sites have their own opt-out page, and paid removal services will work through the main ones for you.",
          "In the EU and the UK, data protection law gives you a right to ask organisations to erase your personal data in many situations: the right to erasure in Article 17 of the GDPR. Send the request to the site's privacy contact and keep a copy.",
        ],
      },
      {
        h: "Checking they're real",
        paras: [
          "Run two of their photos through a reverse image search. Ask for a short video call before meeting (\"I always do a quick call first, it saves us both a wasted evening\"). Meet somewhere public, on your terms, with your own way home.",
          "The FTC's guidance on romance scams is blunt: never send money or gifts to someone you haven't met in person, and only scammers ask to be paid with gift cards, wire transfers or cryptocurrency. Be especially wary of a match who mentions an investment opportunity. Romance and investment scams often begin exactly like a promising conversation.",
          "If you've already sent money, contact your bank straight away, then report it: in the US to the FTC at ReportFraud.ftc.gov and the FBI at ic3.gov, and elsewhere to your national fraud reporting service or the police.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it legal to look someone up before a date?",
        a: "Searching public information is generally legal. Buying background reports or hiring investigators is regulated in many places, especially under European data protection law. A good rule: stick to checks you'd be comfortable doing openly.",
      },
      {
        q: "Can I get my home address off the internet?",
        a: "Often you can reduce it: opt out of people-search sites, use California's DROP if you live there, or send erasure requests in the EU and UK. Property records are public in many places and usually can't be removed; future purchases can be held differently, which is a question for your lawyer.",
      },
    ],
    sources: [
      "US Federal Trade Commission, consumer guidance on romance scams.",
      "California Privacy Protection Agency (CalPrivacy): the Delete Request and Opt-out Platform (DROP) under the Delete Act.",
      "General Data Protection Regulation (EU) 2016/679, Article 17: the right to erasure.",
    ],
  },
  {
    slug: "how-to-bring-up-a-prenup-second-marriage",
    title: "How to bring up a prenup in a second marriage",
    metaTitle: "How to bring up a prenup in a second marriage (without a fight)",
    description:
      "Nobody wants to be the one who raises it. How to start the prenup conversation in a second marriage so it sounds like care, not suspicion, and what the law in the US, England and Wales, Italy and the EU expects.",
    dek: "Nobody wants to be the one who raises it. How to start the conversation so it sounds like care, not suspicion, and what the law expects.",
    check: "second-marriage-money-check",
    cta: "Are the two of you ready to talk to the lawyers? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 6,
    sections: [
      {
        h: "Why second marriages are different",
        paras: [
          "A first marriage usually starts with little to divide. A second one often starts with a home, savings, a pension, a business, and children from before who have their own expectations. The agreement is rarely about the two of you. It's about making sure that marrying each other doesn't accidentally disinherit anyone's children.",
          "It's also worth knowing the backdrop. Sociologists Susan Brown and I-Fen Lin found that the divorce rate among Americans over 50 doubled between 1990 and 2010, and that it was about two and a half times higher for those in a remarriage than in a first marriage. Planning isn't pessimism. It's what lets everyone relax.",
        ],
      },
      {
        h: "Start with what you want for the marriage",
        paras: [
          "John Gottman's research found that the way a difficult conversation starts largely predicts how it ends, and that a harsh start rarely recovers. So start with what you want for the marriage, not what you're protecting from it: \"I want us never to have to fight about money, and I want both our families to feel looked after. Could we plan that together, properly, before the wedding?\"",
          "Pick a calm moment that isn't attached to wedding logistics. And say early that you'd want the agreement to protect your partner too. Often it can: a right to stay in the home, an income, or a lump sum if you die first.",
        ],
      },
      {
        h: "If you hear \"Don't you trust me?\"",
        paras: [
          "It's the most common response, and it's rarely an accusation. It's fear. Answer the fear: \"I trust you completely. This is about our children and the things neither of us can control. I'd want the same for you.\" Then ask what would make it feel fair to them, and mean it.",
        ],
      },
      {
        h: "What makes an agreement hold",
        paras: [
          "United States: more than half of the states have adopted the Uniform Premarital Agreement Act or its successor. Broadly, an agreement can be set aside if it wasn't signed voluntarily, or if it was unfair and one person didn't get fair disclosure of the other's finances. California adds at least seven calendar days between being given the final agreement and signing it, plus independent legal advice or a written waiver of it.",
          "England and Wales: since Radmacher v Granatino (2010), courts give effect to an agreement freely entered into, with a full understanding of what it means, unless that would be unfair. Missing disclosure or legal advice weakens it.",
          "Italy: there's no prenup law. Couples can choose separate property (separazione dei beni), and a Court of Cassation ruling in July 2025 (ordinance no. 20415) opened a path for some agreements about separation, though agreements that limit maintenance remain on weak ground.",
          "European Union: in the 18 countries that apply Regulation 2016/1103, couples can choose which country's law governs their property as a married couple. If your life spans more than one country, ask about this first.",
        ],
      },
      {
        h: "Do it in the right order",
        paras: [
          "Talk first, then swap one page each (what you own, what you owe, what you expect), then instruct separate lawyers, then draft, then sign well before the wedding, then update your wills and every beneficiary form. Each step makes the next one cheaper and calmer.",
        ],
      },
    ],
    faq: [
      {
        q: "How long before the wedding should we sign?",
        a: "Well before. California requires at least seven days between receiving the final agreement and signing it, and an agreement signed in the last days anywhere invites the argument that someone was under pressure. Aim for months, not days.",
      },
      {
        q: "Can we share one lawyer to keep costs down?",
        a: "It's a common false economy. A shared lawyer can't fully advise both of you, and an agreement where one person had no independent advice is easier to challenge later. Separate lawyers are what make it hold.",
      },
    ],
    sources: [
      "Uniform Premarital Agreement Act (1983); California Family Code section 1615.",
      "Radmacher v Granatino [2010] UKSC 42 (UK Supreme Court).",
      "Corte di Cassazione, ordinance no. 20415 of 21 July 2025.",
      "Council Regulation (EU) 2016/1103 on matrimonial property regimes.",
      "Brown, S. L. and Lin, I-F. (2012). The gray divorce revolution. Journals of Gerontology: Series B, 67(6), 731-741.",
      "Gottman, J. M. and Silver, N. (1999). The Seven Principles for Making Marriage Work.",
    ],
  },
  {
    slug: "remarrying-with-adult-children-inheritance",
    title: "Remarrying with adult children: inheritance without the fallout",
    metaTitle: "Remarrying with adult children: inheritance, the home and wills",
    description:
      "How to look after a new spouse and your adult children at the same time: the trap that disinherits children by accident, the tools to ask your lawyer about, the paperwork that quietly overrides you, and how to tell them.",
    dek: "How to look after a new spouse and your children at the same time, the trap that disinherits children by accident, and how to tell them.",
    check: "second-marriage-money-check",
    cta: "Is your plan for the children, the home and the paperwork ready? A private 3-minute check, with a free result.",
    published: "2026-12-19",
    readMinutes: 6,
    sections: [
      {
        h: "What adult children are actually worried about",
        paras: [
          "Stepfamily psychologist Patricia Papernow describes challenges that come with the territory of a stepfamily: children caught in loyalty binds, where being warm to a stepparent feels like betraying the other parent, and stepparents stuck on the outside. With adult children, inheritance is usually where those binds surface.",
          "Most adult children aren't calculating. They're worried about two things: losing their place in your life, and losing what they always assumed would come to them, especially the family home. The second is easy to answer with a clear plan. The first takes time, and the plan helps with that too.",
        ],
      },
      {
        h: "The sideways trap",
        paras: [
          "Here's how children get disinherited without anyone meaning it. You leave everything to your new spouse, or the home passes to them automatically because you own it jointly. Years later, your spouse makes their own will and leaves it all to their children, or to a new partner. Nobody acted in bad faith. Your children simply got nothing.",
          "It's the most common way good intentions fail in second marriages, and it's preventable.",
        ],
      },
      {
        h: "Tools to ask your lawyer about",
        paras: [
          "A trust that lets your spouse live in the home, or receive an income, for the rest of their life, and then passes what's left to your children. In England and Wales this is often called a life interest trust; in the US, a similar arrangement for married couples is often set up as a QTIP trust.",
          "Life insurance written in trust for your children, so they inherit without your spouse having to sell the home.",
          "Owning the home in unequal shares, so each share passes under its owner's own will.",
          "In Italy, the rules are different again: a share of an estate is reserved for a spouse and children and can't be removed by a will (la legittima), and a surviving spouse has the right to go on living in the family home (diritto di abitazione, article 540 of the Civil Code). Plan within those rules, not around them.",
        ],
      },
      {
        h: "The paperwork that quietly overrides you",
        paras: [
          "In England and Wales, marriage cancels a will made before it, unless the will was written with that marriage in mind. Plenty of people remarry believing their old will still protects their children. It doesn't.",
          "In many places, pensions, retirement accounts and life insurance pass by beneficiary form, outside the will entirely. Forms filled in during a previous marriage can still name a former spouse. In the US, a new spouse's right to survivor benefits from many workplace retirement plans can only be waived by that spouse, after the wedding, on the plan's own form, so a prenup alone can't do it.",
          "List every will, pension, policy and account, and when each was last updated. Then take the list to your lawyer.",
        ],
      },
      {
        h: "Telling them",
        paras: [
          "Each parent tells their own children, before the wedding rather than after it. Share the intention, not necessarily the numbers: \"The house will come to you and your brother, and it's in writing.\" Say what won't change. Invite questions, not approval: they're entitled to their feelings, and the decision is still yours.",
        ],
      },
    ],
    faq: [
      {
        q: "Does getting married cancel my will?",
        a: "In England and Wales, yes, unless the will was made with that particular marriage in mind. Elsewhere the rules differ, and a new spouse may have rights that a will can't simply ignore. Ask your lawyer before the wedding, not after.",
      },
      {
        q: "Should my adult children know what they'll inherit?",
        a: "Most families find that sharing the intention, plainly and early, prevents far more conflict than it causes. Figures can follow if they ask. What causes trouble is children discovering the plan after a death.",
      },
    ],
    sources: [
      "Papernow, P. L. (2013). Surviving and Thriving in Stepfamily Relationships: What Works and What Doesn't. Routledge.",
      "Wills Act 1837, section 18 (England and Wales).",
      "Italian Civil Code, article 540.",
      "US Employee Retirement Income Security Act and Retirement Equity Act of 1984: spousal consent rules for survivor benefits.",
    ],
  },
];

export function privateEssayBySlug(slug: string): PrivateEssay | undefined {
  return PRIVATE_ESSAYS.find((e) => e.slug === slug);
}

export const essayHref = (slug: string) => `/private/essays/${slug}`;
