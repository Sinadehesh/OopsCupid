import { deckEnabled } from "@/lib/replies/solo";
import type { PriceKey } from "@/lib/pricing";

// Public links to each standalone offer. Bundles and add-ons appear in the relevant checkout.
export const products: { name: string; detail: string; price: PriceKey; href: string }[] = [
  { name: "The Owner’s Manual", detail: "Take the boyfriend quiz for a printable joke gift.", price: "ownersManual", href: "/golden-retriever-or-black-cat-boyfriend" },
  ...(deckEnabled ? [{ name: "The Reply Deck", detail: "Try six texts free. Get 72 replies for friends, dates and exes.", price: "replyDeck" as const, href: "/reply-deck" }] : []),
  { name: "Compare & Roast", detail: "Play the same quiz with a friend. Compare your answers.", price: "compare", href: "/is-my-friend-a-pick-me" },
  { name: "Relationship guides", detail: "Pick a topic. Read a guide in ten minutes.", price: "guide", href: "/guides" },
  { name: "Personal read", detail: "Take a quick test for a written read of your answers.", price: "quickRead", href: "/am-i-avoidant" },
  { name: "Full breakdown", detail: "Take the avoidant quiz for a seven-day plan.", price: "tactical", href: "/is-he-avoidant" },
  { name: "Hinge Prompt Pack", detail: "Try three answers for free, then see the pack.", price: "promptPack", href: "/hinge-prompts" },
  { name: "First Date Field Kit", detail: "Get ready for your next date.", price: "firstDateKit", href: "/kits/first-date-kit" },
  { name: "Full reports", detail: "Start with your attachment style. One payment unlocks all reports.", price: "fullReport", href: "/attachment-style-quiz" },
  { name: "Guided programmes", detail: "Choose a four-week programme. Week one is free.", price: "programme", href: "/workbook" },
  { name: "Pattern Pass", detail: "All reports and programmes, including new ones as they open.", price: "patternPass", href: "/workbook#pattern-pass" },
  { name: "OopsCupid Private", detail: "Start with a free check. Each kit is sold separately.", price: "privateKit", href: "/private" },
];
