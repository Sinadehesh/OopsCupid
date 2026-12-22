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
  /** Set when the text changes, with the date: shown on the page and to search engines. */
  updated?: string;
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
    updated: "2026-12-22",
    readMinutes: 6,
    sections: [
      {
        h: "The part nobody prepares you for",
        paras: [
          "Selling a company is supposed to be the happy ending. The wire arrives, the congratulations come in, and for a few weeks it feels like one. Then something stranger starts. The founder wakes up with no board meeting, no team waiting and no reason to be anywhere. The partner who held the house together through the hard years finds the other person suddenly home all day, restless, and asking questions about things that were never theirs to run.",
          "Founders often describe losing three things at once: the structure of their days, the sense of purpose the company gave them, and the identity that came with the title. Psychologist Stephen Goldbart and psychotherapist Joan DiFuria coined the phrase \"sudden wealth syndrome\" for the stress, guilt and isolation that can follow a large, sudden change in money. It isn't a medical diagnosis, but it names something real: money solves the problems it was meant to solve and brings a few new ones.",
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
          "It usually isn't the amount that causes trouble. It's who decides. Research by sociologists Carolyn Vogler and Jan Pahl, who studied couples in Britain, links control over the money with power at home more generally. Even when couples pool what they have, they found, one of them usually controls the pool. After an exit, the person whose name was on the cap table often assumes the say by default. The other partner, who may have carried the family through the years that made the exit possible, can find themselves asking permission.",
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
      "Vogler, C. and Pahl, J. (1994). Money, power and inequality within marriage. The Sociological Review, 42(2), 263-288.",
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
    updated: "2026-12-22",
    readMinutes: 5,
    sections: [
      {
        h: "The research is uncomfortable",
        paras: [
          "Economists Marianne Bertrand, Emir Kamenica and Jessica Pan looked at large samples of American couples and found that when a wife earns more than her husband, couples report lower satisfaction with their marriage and are more likely to divorce. The authors connect it to lingering expectations about who \"should\" earn more. There is some good news since: Christine Schwartz and Pilar Gonalons-Pons, using US data from 1968 to 2009, found the link with divorce among couples who married in the late 1960s and 1970s, but not among those who married in the 1990s.",
          "Whichever of you earns more, the lesson is the same: an income gap carries meanings that nobody chose. If you don't talk about them, they decide things for you.",
        ],
      },
      {
        h: "Money becomes power unless you decide otherwise",
        paras: [
          "Research by sociologists Carolyn Vogler and Jan Pahl links control over a couple's money with power at home more generally. When one partner earns far more, the default is that their preferences win, often without anyone noticing. Holidays get chosen around their calendar. Purchases get approved, or not. The partner who earns less starts explaining small spending and stops raising big wishes.",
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
      "Schwartz, C. R. and Gonalons-Pons, P. (2016). Trends in relative earnings and marital dissolution: are wives who outearn their husbands still more likely to divorce? RSF: The Russell Sage Foundation Journal of the Social Sciences, 2(4).",
      "Vogler, C. and Pahl, J. (1994). Money, power and inequality within marriage. The Sociological Review, 42(2), 263-288.",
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
    updated: "2026-12-22",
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
          "California residents can now send a single deletion request to every registered data broker through the state's free Delete Request and Opt-out Platform (DROP), run by the California Privacy Protection Agency. Brokers have had to act on its requests since 1 August 2026, checking for new ones at least every 45 days, and every 30 days from 1 January 2027.",
          "Elsewhere in the US, most people-search sites have their own opt-out page, and paid removal services will work through the main ones for you.",
          "Anywhere, Google's free \"Results about you\" tool looks for search results that show your phone number, address or email, and lets you ask Google to take them out of search. The page itself stays up, so ask the site too.",
          "In the EU and the UK, data protection law gives you a right to ask organisations to erase your personal data in many situations: the right to erasure in Article 17 of the GDPR. Send the request to the site's privacy contact and keep a copy.",
        ],
      },
      {
        h: "Checking they're real",
        paras: [
          "Run two of their photos through a reverse image search. Ask for a short video call before meeting (\"I always do a quick call first, it saves us both a wasted evening\"). Meet somewhere public, on your terms, with your own way home.",
          "Neither the photo search nor the call is proof on its own any more. A face made by AI won't show up in an image search, and in December 2026 Google warned that faces and voices can now be faked live on a short call. So add one check that doesn't come from them: a staff page, a professional register, a friend in common.",
          "The FTC's guidance on romance scams is blunt: never send money or gifts to someone you haven't met in person, and only scammers insist on being paid with gift cards, cryptocurrency, a wire transfer or a payment app. Be especially wary of a match who mentions an investment opportunity. Romance and investment scams often begin exactly like a promising conversation.",
          "If you've already sent money, contact your bank straight away, then report it: in the US to the FTC at ReportFraud.ftc.gov and the FBI at ic3.gov; in England, Wales and Northern Ireland to Report Fraud (reportfraud.police.uk, 0300 123 2040); in Scotland to the police on 101; and elsewhere to your national fraud reporting service or the police.",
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
      "Google, fraud and scams advisory, December 2026 (blog.google); Google Search Help, Results about you.",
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
    updated: "2026-12-22",
    readMinutes: 6,
    sections: [
      {
        h: "Why second marriages are different",
        paras: [
          "A first marriage usually starts with little to divide. A second one often starts with a home, savings, a pension, a business, and children from before who have their own expectations. The agreement is rarely about the two of you. It's about making sure that marrying each other doesn't accidentally disinherit anyone's children.",
          "It's also worth knowing the backdrop. Sociologists Susan Brown and I-Fen Lin found that the divorce rate among Americans over 50 doubled between 1990 and 2010, and that it was about two and a half times higher for those in a remarriage than in a first marriage. It has levelled off since, except among people over 65, where it has kept rising. Planning isn't pessimism. It's what lets everyone relax.",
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
          "England and Wales: since Radmacher v Granatino (2010), courts give effect to an agreement freely entered into, with a full understanding of what it means, unless that would be unfair. Missing disclosure or legal advice weakens it. In Standish v Standish (2025) the Supreme Court added that equal sharing applies to what the two of you build during the marriage, not to what one of you brought or inherited, unless over time you both treated it as shared. In summer 2026 the government consulted on making some agreements binding; that wasn't law when we last checked, in December 2026.",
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
        a: "Well before. California requires at least seven days between receiving the final agreement and signing it, and an agreement signed in the last days anywhere invites the argument that someone was under pressure. The 2026 government proposal for England and Wales would ask for at least 28 days before the wedding. Aim for months, not days.",
      },
      {
        q: "Can we share one lawyer to keep costs down?",
        a: "It's a common false economy. A shared lawyer can't fully advise both of you, and an agreement where one person had no independent advice is easier to challenge later. Separate lawyers are what make it hold.",
      },
    ],
    sources: [
      "Uniform Premarital Agreement Act (1983); California Family Code section 1615.",
      "Radmacher v Granatino [2010] UKSC 42 and Standish v Standish [2025] UKSC 26 (UK Supreme Court).",
      "Ministry of Justice, A fairer end to relationships (consultation, 5 June to 14 August 2026).",
      "Corte di Cassazione, ordinance no. 20415 of 21 July 2025.",
      "Council Regulation (EU) 2016/1103 on matrimonial property regimes.",
      "Brown, S. L. and Lin, I-F. (2012). The gray divorce revolution. Journals of Gerontology: Series B, 67(6), 731-741.",
      "Brown, S. L. and Lin, I-F. (2022). The graying of divorce: a half century of change. Journals of Gerontology: Series B, 77(9), 1710-1720.",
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
    updated: "2026-12-22",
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
          "In England and Wales, marriage cancels a will made before it, unless the will was written with that marriage in mind. Plenty of people remarry believing their old will still protects their children. It doesn't. In May 2025 the Law Commission recommended ending that rule, but it was still the law when we last checked, in December 2026.",
          "In many places, pensions, retirement accounts and life insurance pass by beneficiary form, outside the will entirely. Forms filled in during a previous marriage can still name a former spouse. In the US, a new spouse's right to survivor benefits from many workplace retirement plans can only be waived by that spouse, after the wedding, on the plan's own form, so a prenup alone can't do it.",
          "In the UK, there's a new reason to check pensions: most unused pension funds count towards inheritance tax for deaths on or after 6 April 2027. What passes to a husband, wife or civil partner stays exempt, but what you leave to your children counts.",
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
      "Wills Act 1837, section 18 (England and Wales); Law Commission of England and Wales, Modernising Wills Law (May 2025).",
      "HMRC: inheritance tax on unused pension funds and death benefits, from 6 April 2027 (gov.uk).",
      "Italian Civil Code, article 540.",
      "US Employee Retirement Income Security Act and Retirement Equity Act of 1984: spousal consent rules for survivor benefits.",
    ],
  },
  {
    slug: "preparing-for-divorce-checklist",
    title: "Preparing for divorce: what to get straight before you tell anyone",
    metaTitle: "Preparing for divorce: a calm checklist before you tell anyone",
    description:
      "What to sort out before you tell your partner or meet a lawyer: your safety and privacy, the money picture, your records and the children, plus the red lines that can hurt you. Lawful steps only.",
    dek: "Your safety and privacy, the money picture, your records and the children, and the red lines that can hurt you. Lawful steps only.",
    check: "separation-readiness-check",
    cta: "How ready are you, really? A private 3-minute check with a free result. Your answers stay on your device, you can clear them, and there's a quick exit button.",
    published: "2026-12-19",
    updated: "2026-12-22",
    readMinutes: 6,
    sections: [
      {
        h: "First, your safety",
        paras: [
          "If you're afraid of your partner, or they control where you go, what you spend or who you see, start with a domestic abuse advocate, not a checklist. Advocates help with safety plans, somewhere to stay and your legal options, confidentially and free of charge.",
          "In the US, call the National Domestic Violence Hotline on 1-800-799-7233 or text START to 88788. In England, call the National Domestic Abuse Helpline on 0808 2000 247; in Wales, Live Fear Free on 0808 80 10 800; in Scotland, 0800 027 1234; in Northern Ireland, 0808 802 1414. In Italy, call 1522. In an emergency, call 911, 999 or 112.",
        ],
      },
      {
        h: "The red lines",
        paras: [
          "Some moves feel like protecting yourself and do the opposite. Don't move, hide or spend down shared money. Courts can treat it as wasting shared assets and order it back, and in some places automatic orders forbid it once a case is filed: in California, the divorce summons itself carries orders against transferring property or changing insurance beneficiaries without consent or a court order, and from 1 January 2027 against letting insurance lapse.",
          "Don't log in to your partner's email, phone, cloud or bank accounts, and don't put tracking apps on their devices. Depending on where you live, that can break the law and count against you. Check the law before you record a conversation: some places, California among them, require everyone's consent. And don't delete messages or files, which can look like hiding.",
        ],
      },
      {
        h: "The money picture",
        paras: [
          "The most useful thing you can bring to a first lawyer meeting is a list of what you both own and owe: homes, accounts, investments, the business, pensions, valuables and debts, with whose name each is in, roughly what it's worth and when it came. Write \"not sure\" wherever you are. Every gap becomes a question your lawyer can answer through formal disclosure.",
          "How it's treated depends on where you live. Nine US states are community property states, where most of what was acquired during the marriage belongs to you both. Even there it isn't always half each: California divides it equally, while judges in Texas divide it in a way that's \"just and right\". The other states divide it \"equitably\", which doesn't always mean equally either. In England and Wales, courts look at needs first and use equal sharing as the yardstick for what was built during the marriage, not for what one of you brought or inherited (Standish v Standish, 2025). In Italy, unless you chose separate property, most of what was acquired during the marriage is owned jointly.",
        ],
      },
      {
        h: "Your records, gathered lawfully",
        paras: [
          "Copy what's yours or jointly yours: tax returns, twelve months of statements for your own and joint accounts, pension statements, the mortgage or lease, insurance policies, pay slips, and any prenup, will or trust you signed. Your bank, your pension provider and, in the US, the IRS can give you copies without asking your partner.",
          "Leave your partner's own accounts, post and devices to your lawyer. In a divorce, both of you will normally have to disclose your finances in full: in England and Wales, on a court form called Form E. Keep your copies where only you can open them, not on a shared computer or a family cloud account.",
        ],
      },
      {
        h: "The children",
        paras: [
          "In a study of 522 teenagers whose parents had separated, Christy Buchanan, Eleanor Maccoby and Sanford Dornbusch found that those who felt caught between their parents were worse off. They felt it more when their parents were hostile and didn't cooperate, and less when they stayed close to both. Decide now what you'll never do in front of the children, such as asking them to carry messages or report on the other home, and plan how you'll tell them, together if it's safe.",
          "When it's time to agree arrangements, ask about mediation. In a study that randomly assigned families in custody disputes to mediation or to court, Robert Emery and colleagues found that 12 years later the parent the children didn't live with had stayed more involved when the family had mediated, without more conflict between the parents.",
        ],
      },
      {
        h: "Choosing your own lawyer",
        paras: [
          "Don't use the lawyer your family or your business already uses: they may act for your partner or the business, and may be unable to act for you. A family law specialist, ideally one used to business assets, is worth more than a famous name. Bring your list, your copies and your questions, and ask how they charge before you start.",
          "In England and Wales, you'll usually need to attend a mediation information meeting (a MIAM) before you can apply to court about children or money, unless an exemption applies, such as domestic abuse. Mediation, and collaborative law, where everyone agrees to settle without going to court, keep the temperature down and can cost far less than a court fight.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I move money into my own account before I file?",
        a: "Not without your lawyer's advice. Opening an account in your own name is normally fine, but moving shared money into it can be treated as hiding or wasting shared assets, and courts can order it back. Your lawyer can tell you what's allowed where you live.",
      },
      {
        q: "Can I look through my spouse's phone or email for evidence?",
        a: "No. Depending on where you live, it can break the law, and it can count against you. Gather only what's yours or jointly yours, and let your lawyer ask for the rest through disclosure.",
      },
      {
        q: "Should I move out first?",
        a: "Get advice before you do. Depending on where you live, moving out can affect the home and the arrangements for the children. If you're not safe at home, your safety comes first: talk to an advocate.",
      },
    ],
    sources: [
      "Buchanan, C. M., Maccoby, E. E. and Dornbusch, S. M. (1991). Caught between parents: Adolescents' experience in divorced homes. Child Development, 62(5), 1008-1029.",
      "Emery, R. E., Laumann-Billings, L., Waldron, M. C., Sbarra, D. A. and Dillon, P. (2001). Child custody mediation and litigation: Custody, contact, and coparenting 12 years after initial dispute resolution. Journal of Consulting and Clinical Psychology, 69(2), 323-332.",
      "California Family Code section 2040, as amended by AB 1297 from 1 January 2027 (automatic orders on the summons); Texas Family Code section 7.001.",
      "California Penal Code section 632 (recording confidential conversations).",
      "White v White [2000] UKHL 54 and Standish v Standish [2025] UKSC 26 (England and Wales).",
      "Children and Families Act 2014, section 10 (the MIAM).",
      "Italian Civil Code, article 159 (comunione legale).",
      "National Domestic Violence Hotline (thehotline.org); Refuge, National Domestic Abuse Helpline; 1522 (Italy).",
    ],
  },
  {
    slug: "how-to-tell-your-spouse-you-want-a-divorce",
    title: "How to tell your spouse you want a divorce",
    metaTitle: "How to tell your spouse you want a divorce, calmly and safely",
    description:
      "The conversation that shapes everything after it: when and where to say it, the first sentence, what to say when they ask why or start to argue, and when not to do it face to face. Scripts included.",
    dek: "When and where to say it, the first sentence, and what to say when they ask why or start to argue. Safety first.",
    check: "separation-readiness-check",
    cta: "Ready for the conversation, and for everything after it? A private 3-minute check with a free result. Your answers stay on your device, and you can clear them.",
    published: "2026-12-19",
    updated: "2026-12-22",
    readMinutes: 5,
    sections: [
      {
        h: "If you're afraid of them, start somewhere else",
        paras: [
          "Everything below assumes you're safe. If your partner frightens you, controls you or has threatened you, telling them can be the most dangerous moment. Talk to an advocate first, have somewhere to go, and don't tell them alone at home. In the US call 1-800-799-7233 or text START to 88788; in England call 0808 2000 247, in Wales 0808 80 10 800, in Scotland 0800 027 1234 and in Northern Ireland 0808 802 1414; in Italy call 1522.",
          "If it isn't safe to tell them in person, you don't have to. An advocate or a lawyer can help you plan how they find out.",
        ],
      },
      {
        h: "Choose the moment",
        paras: [
          "Pick a calm, private time when the children are out of the house and neither of you has to be anywhere. Not during or straight after an argument, not on a birthday or a holiday, and not by message unless it's unsafe to do it in person.",
          "Decide in advance that you won't negotiate anything that night: not the house, not the money, not the children. This conversation has one job, which is for them to hear it from you, clearly and kindly. Plan where you'll go afterwards, and who you'll call.",
        ],
      },
      {
        h: "The first sentence",
        paras: [
          "Keep it short, decided and kind: \"I need to tell you something difficult. I've thought about it for a long time, and I've decided I want to separate.\" A sentence that sounds like a question (\"I've been wondering whether...\") invites a debate you've already had with yourself.",
          "How it starts matters. In a study of 124 newlywed couples, Sybil Carrère and John Gottman found that the first three minutes of a disagreement predicted which couples divorced over the next six years. Start without blame, and you give the rest of the conversation its best chance.",
        ],
      },
      {
        h: "What they might say, and what you can say back",
        paras: [
          "If they ask why: \"I've been unhappy for a long time, and I don't think that's going to change. I don't want to go through every reason tonight.\"",
          "If they say you can fix it: \"I know this is a shock. I've thought about it very carefully, and I'm sure.\" If you're open to it, offer counselling to help you separate well, not to reopen the decision.",
          "If they ask about money or the house: \"I want us both to be treated fairly. I'm not going to decide anything tonight. We'll each get advice.\" If it turns into an argument: \"I don't want to fight. I'm going to stop here, and we can talk again when we're both calmer.\" Then leave, as planned.",
        ],
      },
      {
        h: "Before the children hear it",
        paras: [
          "Agree with your partner what you'll tell the children, and tell them together if you can: short, honest, and clear that it isn't their fault. Say what will stay the same, and what happens next week.",
          "Then keep them out of the middle. In a study of 522 teenagers whose parents had separated, Christy Buchanan, Eleanor Maccoby and Sanford Dornbusch found that those who felt caught between their parents were worse off, and felt it more when their parents were hostile and didn't cooperate. So no messages carried by the children, and no questions about the other home.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I see a lawyer before I tell my spouse?",
        a: "Many people do, so they understand their position and know what not to do in the first weeks. If you're afraid of your partner, talk to a domestic abuse advocate first.",
      },
      {
        q: "Should we tell the children together?",
        a: "If it's safe, yes: together, in one conversation, with a simple message you've agreed in advance. Children need to hear that it isn't their fault and that you'll both go on loving them.",
      },
      {
        q: "What if my spouse refuses to accept it?",
        a: "You don't need their agreement to separate, only to settle the arrangements. Stay calm, don't argue the decision, and suggest you each take advice. Mediation can help when you're both ready.",
      },
    ],
    sources: [
      "Carrère, S. and Gottman, J. M. (1999). Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process, 38(3), 293-301.",
      "Buchanan, C. M., Maccoby, E. E. and Dornbusch, S. M. (1991). Caught between parents: Adolescents' experience in divorced homes. Child Development, 62(5), 1008-1029.",
      "National Domestic Violence Hotline (thehotline.org); Refuge, National Domestic Abuse Helpline; 1522 (Italy).",
    ],
  },
  {
    slug: "how-to-split-bills-when-one-partner-earns-more",
    title: "How to split bills when one partner earns far more",
    metaTitle: "How to split bills when one partner earns more: 3 fair ways",
    description:
      "Fifty-fifty stops being fair when incomes are far apart. Three fair ways to split shared costs, worked through with real numbers, and how to stop the partner who pays more from having more say.",
    dek: "Fifty-fifty stops being fair when incomes are far apart. Three fair ways, worked through with real numbers.",
    check: "wealth-gap-check",
    cta: "Is the money gap shaping your relationship? A private 3-minute check with a free result. Your answers stay on your device.",
    published: "2026-12-19",
    updated: "2026-12-22",
    readMinutes: 5,
    sections: [
      {
        h: "Why fifty-fifty stops being fair",
        paras: [
          "Take a couple where one partner earns $300,000 a year and the other $75,000, and their shared life (home, bills, food, holidays averaged out) costs $6,000 a month. Split fifty-fifty, each pays $3,000 a month, or $36,000 a year. For the partner earning $300,000, that's 12% of their income. For the partner earning $75,000, it's nearly half.",
          "Equal payments, very unequal lives. The partner with less either struggles to keep up with a life priced for the richer partner, or quietly holds the couple back. Either way, it builds a resentment neither of them chose.",
        ],
      },
      {
        h: "Three fair ways to split",
        paras: [
          "In proportion to income. Each of you pays the same percentage of what you earn. In the example, the higher earner pays $4,800 a month and the other pays $1,200: about 19% of each income. It's simple to explain, and it adjusts when incomes change.",
          "A base you can both afford, plus upgrades. Shared costs are set at a level the partner with less could manage on their share. Anything above it (the bigger flat, the nicer holiday) is paid by whoever wants it, as a gift with no strings. In the example, set the base at $3,000 a month and pay half each, $1,500. The higher earner adds the other $3,000 as upgrades. The partner earning less now pays 24% of their income instead of 48%, and the higher earner pays 18%.",
          "One pot. All income goes into joint accounts, and each of you gets the same personal allowance to spend freely. In the example, $375,000 a year comes in before tax and $72,000 goes on the life they share. Each has, say, $2,000 a month that nobody asks about, and what's left after tax is savings they both own. It suits couples who already see all the money as shared, and it only works if both of you do.",
        ],
      },
      {
        h: "Work out your own numbers",
        paras: [
          "Write down both incomes, as best you know them, and add up what your shared life costs in a month. Your share in a proportional split is your income divided by both incomes together; your partner's share is the rest. Compare that with what each of you pays now. The difference is the conversation worth having.",
          "Whichever method you choose, leave each of you some money to spend without asking, and look at the numbers again once a year, or whenever an income changes.",
        ],
      },
      {
        h: "Don't let paying become deciding",
        paras: [
          "Research by sociologists Carolyn Vogler and Jan Pahl, who studied couples in Britain, links control over the money with power at home more generally. Even when couples pool what they have, they found, one of them usually controls the pool. When one partner pays for most things, their preferences tend to win, often without either of them noticing.",
          "Agree which decisions are joint (the home, where you live, big purchases, schools), whoever pays, and keep \"my money\" out of arguments. Using data on more than 4,500 US couples, Jeffrey Dew, Sonya Britt and Sandra Huston found that disagreements about money predicted divorce more strongly than other common disagreements. The method matters less than whether you both feel it's fair.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it fair to split bills by income?",
        a: "For many couples with a large gap, yes: each pays the same share of what they earn, so neither is stretched. It's fair when you both chose it knowing the alternatives, and you check it again when incomes change.",
      },
      {
        q: "Should the higher earner just pay for everything?",
        a: "It can work if it comes without strings and you've both agreed it. It goes wrong when it's never discussed, or when paying comes with the final say. Keep money your partner can spend without asking, and make big decisions together.",
      },
      {
        q: "Do we need a joint account?",
        a: "Not necessarily. Many couples use three accounts: a joint one for shared costs and a personal one each. It keeps shared life simple and personal spending private.",
      },
    ],
    sources: [
      "Vogler, C. and Pahl, J. (1994). Money, power and inequality within marriage. The Sociological Review, 42(2), 263-288.",
      "Dew, J., Britt, S. and Huston, S. (2012). Examining the relationship between financial issues and divorce. Family Relations, 61(4), 615-628.",
    ],
  },
  {
    slug: "family-asking-for-money-how-to-say-no",
    title: "When family keep asking for money: how to say no, or yes, and keep them",
    metaTitle: "Family asking for money? How to say no without losing them",
    description:
      "When you have more than the people around you, the requests keep coming. One rule for every request, words for saying no and yes, how to handle loans and tax, and how to keep it off your relationship.",
    dek: "One rule for every request, words for saying no and yes, how to handle loans, and how to keep it off your relationship.",
    check: "wealth-gap-check",
    cta: "Are requests from family landing on your relationship? A private 3-minute check with a free result. Your answers stay on your device.",
    published: "2026-12-19",
    updated: "2026-12-22",
    readMinutes: 5,
    sections: [
      {
        h: "Why it feels impossible",
        paras: [
          "Psychologists Margaret Clark and Judson Mills described two kinds of relationship: communal, where people help because they care, and exchange, where people keep track of what's given and owed. Family is meant to be communal, which is why money requests are so uncomfortable. A no can feel like a refusal to care, and a loan that isn't repaid turns a relationship into a ledger.",
          "The way out isn't to say yes to everything, or no to everything. It's to stop deciding each request under pressure.",
        ],
      },
      {
        h: "One rule: never decide on the spot",
        paras: [
          "No money decision in the same conversation as the request. \"Let me think about it and come back to you by Friday\" is always an answer, and it gives you time to talk to your partner and to work out what you can afford.",
          "Before you say yes, decide two things: is it a gift or a loan, and could you afford never to see it again? Only lend what you could. If it's a loan, write down the amount, when it will be paid back and what happens if a payment is missed, and both sign it.",
        ],
      },
      {
        h: "Words for no, and for yes",
        paras: [
          "Saying no: \"I've thought about it, and I'm not able to help with this one. I know that's disappointing.\" If they push: \"I understand you're upset. My answer is still no, and I hope we can leave it there.\" You don't owe a list of reasons; reasons invite a debate.",
          "Saying yes, as a gift: \"I'd like to help, and I want this to be a gift, not a loan. There's nothing to pay back.\" Saying yes, as a loan: \"I can lend you this. Let's write down the amount and when you'll pay it back, so neither of us has to remember.\"",
        ],
      },
      {
        h: "When it's your partner's family",
        paras: [
          "Requests from your partner's family put your partner in the hardest seat: loyal to their family, and aware it's your money. Agree together how you'll handle them, including a yearly limit, so your partner can answer without asking you each time. Then answer together.",
          "Do the same with your own family, so your partner never learns about large gifts after the fact. A yearly giving plan, with an amount, a short list of who comes first and your partner's part in it, turns a hundred decisions into one.",
        ],
      },
      {
        h: "Large loans and gifts: the tax side",
        paras: [
          "In the US, a loan of more than $10,000 to a relative or friend that charges no interest, or less than the IRS's minimum rate (the applicable federal rate), can be taxed as though you'd charged it. A gift to one person above the yearly exclusion ($19,000 in 2026, $20,000 in 2027) needs a gift tax return, even though tax is rarely due. In the UK, a gift is usually free of inheritance tax if the giver lives for seven years after making it. In Italy, a gift that isn't of modest value generally needs a notary's deed. Ask an accountant before a large one.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it wrong to say no to family when I can afford to help?",
        a: "No. Being able to afford something doesn't make it right for you, or for them. A clear, kind no is better than a resentful yes, and a giving plan makes it easier to say yes to the requests that matter most to you.",
      },
      {
        q: "Should I charge family interest on a loan?",
        a: "For small loans, usually not. In the US, loans of more than $10,000 that charge less than the IRS's minimum rate can have tax consequences, so ask an accountant before lending a large sum.",
      },
      {
        q: "What if they don't pay me back?",
        a: "That's why you only lend what you could afford never to see again. If a loan isn't being repaid, raise it once, calmly, or decide to treat it as a gift and say so. Either is better than silent resentment.",
      },
    ],
    sources: [
      "Clark, M. S. and Mills, J. (1979). Interpersonal attraction in exchange and communal relationships. Journal of Personality and Social Psychology, 37(1), 12-24.",
      "US Internal Revenue Code, section 7872 (below-market loans); IRS yearly gift tax exclusions for 2026 and 2027.",
      "HMRC: inheritance tax on gifts and the seven-year rule (gov.uk).",
      "Italian Civil Code, articles 782 and 783 (gifts).",
    ],
  },
];

export function privateEssayBySlug(slug: string): PrivateEssay | undefined {
  return PRIVATE_ESSAYS.find((e) => e.slug === slug);
}

export const essayHref = (slug: string) => `/private/essays/${slug}`;
