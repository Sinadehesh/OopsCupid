import "server-only";
import type { PrivateKit } from "./types";

/**
 * PAID, SERVER ONLY. The Private Dating Protocol ($249, sku private-dating).
 * Notes and contradiction rules refer to lib/private/tests.ts DATING_CHECK by
 * question id and option position.
 */
export const PRIVATE_DATING: PrivateKit = {
  slug: "private-dating",
  test: "dating-privacy-check",
  sections: [
    {
      id: "start",
      fixed: "start",
      title: "How to use this protocol",
      intro:
        "This is a set of habits, not a suspicion manual. Most people you meet will be exactly who they say they are. The protocol is what lets you relax with them, because the checks are done once, quietly and early.",
      blocks: [
        {
          kind: "p",
          text: "Work through the sections in the order shown. The privacy sweep takes about 30 minutes; almost everything else is a decision you make once and then stop thinking about. The last section turns your decisions into a one-page protocol card.",
        },
        {
          kind: "note",
          tone: "legal",
          text: "Nothing here is legal advice. Privacy and data laws differ between countries; where a step depends on the law, the kit says so. Everything here is a check you can do yourself, openly. Hiring investigators or buying background reports on a date is a different matter, and is restricted in many places, especially under European data protection law.",
        },
      ],
    },
    {
      id: "sweep",
      area: "exposure",
      title: "The 30-minute privacy sweep",
      minutes: 30,
      intro: "What a match can find about you before the first date is the biggest thing you control. This sweep closes the usual gaps, in three ten-minute passes.",
      blocks: [
        {
          kind: "check",
          title: "Search yourself (10 minutes)",
          items: [
            "In a private browser window, search your full name; your name with your city; your name with your company; your name with your previous company.",
            "Search your phone number and your dating-app username, each in quotation marks.",
            "Upload each dating photo to Google Lens and to TinEye. Note every match.",
            "Write down everything that reveals your wealth, your home, your workplace or your children.",
          ],
        },
        {
          kind: "check",
          title: "Fix your profile (10 minutes)",
          items: [
            "Use photos that appear nowhere else online: not your LinkedIn, press, company website or public social accounts.",
            "Remove the company name and exact job title. \"Work in investing\" or \"run a business\" is honest and enough.",
            "Check every background: the outside of your house, street signs, number plates, boats, planes, recognisable art, your children's school uniforms.",
            "Turn off any app setting that links your social accounts or shows your exact distance.",
            "Use your first name, or a short form of it.",
          ],
        },
        {
          kind: "check",
          title: "Separate your contact details (10 minutes)",
          items: [
            "Get a second number for dating: a second SIM or eSIM, or a calling-app number. Give out your main number only when you've decided to.",
            "Create a dating-only email address with no surname in it.",
            "Set payment apps, fitness apps and photo accounts to private. Public payment histories and running maps reveal far more than most people realise.",
          ],
        },
        { kind: "p", text: "Then the slower layer: data brokers and people-search sites, which compile addresses, relatives and property records into one page." },
        {
          kind: "list",
          title: "Removing yourself from people-search sites",
          items: [
            "California: residents can send one deletion request to every registered data broker through the state's free Delete Request and Opt-out Platform (DROP), run by CalPrivacy. Brokers have had to act on requests from it since 1 August 2026, checking for new ones at least every 45 days, and every 30 days from 1 January 2027.",
            "Google: the free \"Results about you\" tool looks for search results that show your phone number, address or email, and lets you ask Google to take them out of search. The page itself stays up, so ask the site too.",
            "Elsewhere in the US: most people-search sites have their own opt-out page. Paid removal services will work through the main ones for you.",
            "EU and UK: data protection law gives you the right to ask organisations to erase your personal data in many situations (the right to erasure, Article 17 of the GDPR). Send the request to the site's privacy contact and keep a copy.",
          ],
        },
        {
          kind: "note",
          tone: "legal",
          text: "Property records are public in many places and can't simply be removed. Future purchases can be held differently; that's a question for your lawyer.",
        },
      ],
    },
    {
      id: "verify",
      area: "verify",
      title: "The verification ladder",
      minutes: 15,
      intro: "Four checks, in order, before you meet anyone from an app or a loose introduction. Each takes minutes. No single one proves who someone is, because photos and even live video can now be faked. Passing all four is much harder than passing one.",
      blocks: [
        {
          kind: "steps",
          items: [
            { label: "Consistency", detail: "Do their photos, job, location and story hang together across the profile and your messages? Small inconsistencies are normal; a pattern isn't." },
            { label: "Reverse image search", detail: "Run two of their photos through Google Lens or TinEye. Photos that belong to someone else, a model or a stock library end the conversation. No match isn't proof: a face made by AI won't appear anywhere else." },
            { label: "A short video call", detail: "Five minutes, framed as normal: \"I always do a quick video call before meeting, it saves us both a wasted evening.\" Repeated excuses are an answer. A good call isn't proof either: in December 2026 Google warned that faces and voices can now be faked live on a short call. Treat it as a filter." },
            { label: "A second source", detail: "Find one thing about them that doesn't come from them: a staff page, a professional register, a friend in common, a company listing. It should match the name, job and city they gave you. If nothing does, ask them about it before you meet." },
          ],
        },
        { kind: "p", text: "Then meet in public, on your terms: a place you chose, at a time you chose, with your own way home. The first-date protocol covers the rest." },
        {
          kind: "list",
          title: "The money rule (US Federal Trade Commission guidance)",
          items: [
            "Never send money or gifts to someone you haven't met in person, even if they send you money first.",
            "Only scammers insist that you pay with gift cards, cryptocurrency, a wire transfer or a payment app.",
            "Nobody legitimate asks you to invest, or to \"help with\" an investment, through a dating conversation. Romance-and-investment scams, sometimes called pig butchering, often start exactly like a promising match.",
          ],
        },
        {
          kind: "list",
          title: "Patterns to treat as a stop sign",
          items: [
            "They quickly try to move you off the app to a private or encrypted chat.",
            "They ask you to share your screen, or to install an app so they can \"help\" you.",
            "They can't meet: working abroad, on an oil rig, deployed, travelling for a deal.",
            "A crisis appears: a medical bill, a customs fee, a frozen account.",
            "They know an investment opportunity and want to share it with you.",
            "They declare strong feelings very fast, before you've met.",
          ],
        },
        {
          kind: "scripts",
          title: "Asking for the video call",
          items: [
            { moment: "Before agreeing a first date", say: "Before we meet, shall we do a quick video call? I do it with everyone. Ten minutes this week?" },
            { moment: "If they stall", say: "No problem. I only meet people I've spoken to on video first. Let me know if you change your mind.", ifPushed: "I understand. It's just my rule, nothing personal." },
          ],
        },
        {
          kind: "note",
          tone: "safety",
          text: "If you've already sent money: contact your bank straight away and ask them to stop or reverse it, then report it. In the US, report it to the FTC at ReportFraud.ftc.gov and to the FBI at ic3.gov. In England, Wales and Northern Ireland, use Report Fraud (reportfraud.police.uk, 0300 123 2040), which replaced Action Fraud; in Scotland, call the police on 101. Elsewhere, report it to your national fraud reporting service or the police, and report the profile to the app.",
        },
      ],
    },
    {
      id: "disclose",
      area: "pace",
      title: "The disclosure ladder",
      minutes: 20,
      intro: "You decide when your money becomes part of the story. Decide it in advance and practise the sentences, so you're never improvising under a direct question.",
      blocks: [
        {
          kind: "p",
          text: "Social penetration theory (Irwin Altman and Dalmas Taylor, 1973) describes relationships deepening layer by layer as both people disclose more, gradually and in turn. Money disclosed early skips layers. Money hidden too long becomes a secret, and secrets found out late feel like deception. The ladder keeps what you share about money in step with trust.",
        },
        {
          kind: "steps",
          title: "Four rungs",
          items: [
            { label: "First dates", detail: "What you do in general terms, why you like it, what you're curious about. Not the company name, the sale, the numbers or the houses." },
            { label: "Seeing each other regularly", detail: "How you actually live: the kind of work, the rhythm of your days, that you're financially comfortable. Your values about money, not the amount." },
            { label: "Exclusive and serious", detail: "The broad picture: roughly what you have and where it came from, what it means for how you live, and what you want to protect." },
            { label: "Moving in or engaged", detail: "Full disclosure, both ways, and the conversation about an agreement. If you're heading there, the Before-the-Lawyer Dossier covers it." },
          ],
        },
        {
          kind: "scripts",
          title: "Examples",
          items: [
            { moment: "\"So what do you do?\"", say: "I built a business and sold it a while ago. These days I invest and spend more time on (something you love). What about you?" },
            { moment: "\"Which company?\" on a first date", say: "I keep that for a few dates in. Not mysterious, I just like people to get to know me first.", ifPushed: "I'll tell you, I promise. Just not tonight." },
            { moment: "They recognise you", say: "Yes, that's me. I'd still rather you got to know the person than the headline. Deal?" },
          ],
        },
        {
          kind: "worksheet",
          id: "lines",
          summary: true,
          title: "Your own sentences (write them now, say them aloud once)",
          fields: [
            { id: "what", label: "When asked \"What do you do?\" on a first date, I'll say:" },
            { id: "push", label: "If they push for the company name or details:" },
            { id: "serious", label: "How I'll tell someone I'm serious about, when the time comes:" },
          ],
        },
      ],
    },
    {
      id: "signals",
      area: "signals",
      title: "Reading interest, not testing it",
      minutes: 15,
      intro:
        "The internet is full of \"tests\" for gold-diggers. They don't work, they insult the many people who pass them, and anyone practised can game them. Watch for reciprocity instead.",
      blocks: [
        {
          kind: "p",
          text: "Margaret Clark and Judson Mills distinguished communal relationships, where people give because they care about the other's needs, from exchange relationships, where giving is tracked and repaid. Healthy partners do some of both. What you're watching for is someone whose interest tracks your resources more than it tracks you.",
        },
        {
          kind: "list",
          title: "Encouraging",
          items: [
            "They're curious about how you think, not what you own.",
            "They offer in their own way: a coffee, a meal they cook, a plan they make, something they remembered you said.",
            "They take a \"not yet\" (meeting your children, a trip together) without sulking.",
            "Their life works without you: friends, work, plans of their own.",
          ],
        },
        {
          kind: "list",
          title: "Worth watching",
          items: [
            "Early questions about your assets, homes or income.",
            "A pattern of you paying, with no attempt at balance in any currency.",
            "Very fast intensity: big declarations, pressure to commit.",
          ],
        },
        {
          kind: "list",
          title: "Stop and think",
          items: [
            "Requests for money, loans, investments or favours that cost you.",
            "Anger or withdrawal when you hold a boundary.",
            "Stories that change when you check them.",
          ],
        },
        {
          kind: "p",
          text: "Balance doesn't mean equal money. Someone with far less can be generous with attention, effort and care. What matters is whether giving flows both ways.",
        },
        {
          kind: "worksheet",
          id: "values",
          title: "What you're actually looking for",
          fields: [
            { id: "want", label: "Three qualities that matter more to me than anything about money:" },
            { id: "deal", label: "My two dealbreakers:" },
          ],
        },
      ],
    },
    {
      id: "firstdate",
      area: "boundaries",
      title: "The first-date protocol",
      minutes: 10,
      intro: "The basics protect everyone. They matter more when you're worth targeting, and they're what let you relax and enjoy the evening.",
      blocks: [
        {
          kind: "check",
          items: [
            "You choose the venue: public, pleasant, ordinary enough that it doesn't announce anything, and easy to leave.",
            "Arrange your own transport both ways. Drivers and security know the plan; the date doesn't need to meet them.",
            "One friend or assistant knows where you are and when to expect a message.",
            "Keep your home address and your children's details to yourself for now.",
            "Drink less than usual. Judgement is the first thing alcohol takes.",
            "Decide in advance how you'll handle the bill. Offering to split, or \"I'll get this one, you get the next\", tells you a lot about what happens next.",
          ],
        },
        {
          kind: "p",
          text: "On confidentiality agreements: some people in the public eye ask a partner to sign one once things become serious. If you're considering it, talk to a lawyer about when and how. Producing one on an early date usually ends the date.",
        },
        {
          kind: "scripts",
          items: [
            { moment: "Leaving early, politely", say: "I've enjoyed meeting you, but I don't think we're a match. I'm going to head off. Take care." },
            { moment: "They ask where you live", say: "Near (a general area). I'll show you around once we know each other better." },
          ],
        },
      ],
    },
    {
      id: "card",
      fixed: "end",
      title: "Your protocol card",
      intro: "Everything you've decided, on one page. Print it or save it to your phone, and reread it before you start talking to someone new.",
      blocks: [
        {
          kind: "worksheet",
          id: "rules",
          summary: true,
          title: "Your rules",
          fields: [
            { id: "checks", label: "My checks before meeting anyone:" },
            { id: "never", label: "Things I won't share until I've decided to:" },
            { id: "exit", label: "How I leave a date that isn't right:" },
          ],
        },
        { kind: "summary", title: "My dating protocol" },
      ],
    },
  ],
  notes: {
    d1: "If your name brings up your company, a deal or press coverage, a curious match knows your money before you've chosen to tell them, and so do the few who are looking for exactly that. If you've never checked, do the sweep's first pass tonight: it takes ten minutes.",
    d2: "Photos that match your LinkedIn, press shots or public accounts let anyone with a reverse image search find your name in seconds. Replace them with photos used nowhere else; it's the single fastest fix in this kit.",
    d3: "Profiles speak before you do. A house, a car or a boat in the background attracts some people for the wrong reasons and puts others off for the right ones. Swap them for photos that show you doing what you enjoy.",
    d4: "Meeting without a video call skips the cheapest check there is. Five minutes on video still stops anyone who can't show a face to match the photos, and the way they react to the request tells you something too. It isn't proof any more, because faces can be faked live, so use it with the other three checks.",
    d5: "A reverse image search takes under a minute: upload a photo to Google Lens or TinEye and see where else it appears. Many fake profiles use stolen photos, so make it a habit, not an occasional check. A clean result isn't proof: a face made by AI won't appear anywhere else.",
    d6: "Any request for money from someone you haven't met in person is the pattern the FTC warns about, however long you've been talking. Long conversations are part of the method, not proof of sincerity. The rule is simple: never send money to someone you haven't met.",
    d7: "When your money comes out early, or your profile announces it, you lose the chance to see who someone is before they know what you have. Write your first-date sentence in the disclosure section, and practise it out loud once.",
    d8: "Meeting at your place or theirs on a first date removes the exits that keep everyone safe, and it tells a stranger where you live. Choose somewhere public and ordinary until you know someone. Somewhere impressive also does the talking for you, which works against the disclosure ladder.",
    d9: "One date where you pay means nothing. A pattern where it's expected, or where a request follows, is worth noticing. Try \"I'll get this one, you get the next\" and see what happens next time.",
    d10: "Early questions about your company, homes or possessions aren't proof of anything, but they show where someone's attention is going. Steer back to the person: \"Enough about work. What are you excited about at the moment?\" Notice whether they follow.",
    d11: "How someone handles a \"not yet\" is one of the clearest signals you'll get. Pushing, sulking or making you feel cold for holding a limit tends to get worse, not better, as the stakes rise.",
    d12: "Nobody knowing where you are is the gap safety advice exists for, whoever you are. Choose one person who always gets the name, the place and a message when you're home. It costs nothing and changes everything if something goes wrong.",
    d13: "Sharing very quickly, or sharing more when someone seems keen, lets their interest set the pace instead of trust. Social penetration theory's point is reciprocity: share a layer when they've shared one too.",
  },
  contradictions: [
    {
      id: "plan-vs-search",
      when: [{ q: "d7", any: [0] }, { q: "d1", any: [2, 3] }],
      text: "You plan to keep your wealth private until there's real trust, but a search for your name brings up your company or press coverage, or you've never checked. Your disclosure plan only works if search results don't make the decision for you. Do the sweep before your next date.",
    },
    {
      id: "plan-vs-photos",
      when: [{ q: "d7", any: [0] }, { q: "d3", any: [2, 3] }],
      text: "You want your money to come up late, but your photos show the house, the trips or the toys, or read as wealthy. Profiles speak first. Swap one or two photos for ones that show you, not what you own.",
    },
    {
      id: "money-rule-vs-meeting",
      when: [{ q: "d6", any: [0] }, { q: "d4", any: [2, 3] }],
      text: "You'd spot a request for money straight away, but you often meet without a video call. Most of the risk comes before money is ever mentioned: knowing who you're actually meeting. Add the five-minute call.",
    },
    {
      id: "pace-vs-money",
      when: [{ q: "d13", any: [0] }, { q: "d7", any: [2, 3] }],
      text: "You share personal things gradually and in step with the other person, but your money tends to come out early. Your wealth is moving faster than the rest of you. The disclosure ladder gives it the same pace as everything else.",
    },
    {
      id: "alone-at-home",
      when: [{ q: "d12", any: [3] }, { q: "d8", any: [3] }],
      text: "No one knows where you are, and first dates sometimes happen at your place or theirs. That's exactly the combination safety advice exists for. Add one person who always knows, and move first dates somewhere public.",
    },
    {
      id: "limits-vs-bill",
      when: [{ q: "d11", any: [0, 1] }, { q: "d9", any: [2, 3] }],
      text: "Your matches respect your limits, but the bill falls to you as expected, or a request has followed. Respecting a stated boundary is easy; balance shows in what isn't asked for. Watch the pattern over several dates rather than any single one.",
    },
    {
      id: "curious-but-asking",
      when: [{ q: "d10", any: [0] }, { q: "d9", any: [3] }],
      text: "Your matches ask about you rather than your assets, yet a request for a favour, a gift or a loan has followed a date. Curiosity can be real and the request still worth noticing. One request isn't a verdict; a second is information.",
    },
  ],
  wordsIntro: "You wrote this at the end of your check. Keep it in mind as you read: each section below should make that worry smaller, and your protocol card should answer it directly.",
  sources: [
    "US Federal Trade Commission, consumer guidance on romance scams (consumer.ftc.gov).",
    "Google, fraud and scams advisory, December 2026 (blog.google); Google Search Help, Results about you.",
    "Report Fraud, the national reporting service for England, Wales and Northern Ireland (reportfraud.police.uk).",
    "Altman, I. and Taylor, D. A. (1973). Social Penetration: The Development of Interpersonal Relationships.",
    "Clark, M. S. and Mills, J. (1979). Interpersonal attraction in exchange and communal relationships. Journal of Personality and Social Psychology, 37(1), 12-24.",
    "California Privacy Protection Agency (CalPrivacy): the Delete Request and Opt-out Platform (DROP) under the Delete Act.",
    "General Data Protection Regulation (EU) 2016/679, Article 17: the right to erasure.",
  ],
  disclaimer:
    "General guidance for your own privacy and safety. It isn't legal advice, and it can't guarantee anyone's intentions. If you feel in danger, contact the police.",
};
