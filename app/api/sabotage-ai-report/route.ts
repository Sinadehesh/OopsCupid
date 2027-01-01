import { NextRequest, NextResponse } from "next/server";
import { askJson } from "@/lib/ai/client";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { driverPlan } from "@/lib/report/sabotage/plan";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * The six short AI readings in the paid self-sabotage report. The report's own
 * writing, its plan and its scripts don't depend on this (lib/report/sabotage).
 */

const AREAS: Record<string, string> = {
  fear_of_closeness: "Fear of Closeness",
  rejection_alarm: "Rejection Alarm",
  worthiness_wounds: "Worthiness Wounds",
  protest_testing: "Protest and Testing",
  withdrawal_exit: "Withdrawal and Exit",
};

const NEED = ["archetypeInsight", "subscaleInsight", "anxiousAvoidantInsight", "topDriversInsight", "rootInsight", "actionInsight"];

/** Only her five scores and the pattern's name reach the AI, whatever was posted. */
function readScores(raw: unknown): { pattern: string; areas: { key: string; score: number }[] } | null {
  const r = raw as { archetype?: unknown; subscales?: unknown } | null;
  if (!r || !Array.isArray(r.subscales)) return null;
  const areas = r.subscales
    .filter((s) => typeof s?.key === "string" && s.key in AREAS && Number.isFinite(Number(s.score)))
    .map((s) => ({ key: s.key as string, score: Math.min(40, Math.max(0, Math.round(Number(s.score)))) }));
  if (new Set(areas.map((a) => a.key)).size !== 5 || areas.length !== 5) return null;
  const pattern = typeof r.archetype === "string" ? r.archetype.replace(/[^A-Za-z '-]/g, "").slice(0, 60) : "";
  return { pattern, areas: areas.sort((a, b) => b.score - a.score) };
}

export async function POST(req: NextRequest) {
  // The readings are part of the paid report, and every call costs an AI
  // request: only someone who has bought the report may ask for them.
  if (!readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value)?.premiumReport) {
    return NextResponse.json({ success: false, error: "locked" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const her = readScores(body?.result);
  if (!her) return NextResponse.json({ success: false, error: "No result provided" }, { status: 400 });

  const score = (k: string) => her.areas.find((a) => a.key === k)?.score ?? 0;
  const plan = driverPlan(her.areas[0].key);

  const user = `She took a quiz about how she protects herself in relationships. Write six short readings of her result.

HER RESULT
Pattern: ${her.pattern || "not named"}
Areas, highest first, each out of 40:
${her.areas.map((a) => `- ${AREAS[a.key]}: ${a.score}`).join("\n")}
Chasing side (Rejection Alarm + Protest and Testing): ${score("rejection_alarm") + score("protest_testing")} out of 80
Pulling-away side (Fear of Closeness + Withdrawal and Exit): ${score("fear_of_closeness") + score("withdrawal_exit")} out of 80

THE PLAN SHE ALREADY HAS (written by us, for her highest area)
${plan.steps.map((s) => `- ${s.when}: ${s.title}. ${s.detail}`).join("\n")}

RULES
- Read only what is here. If a score is under 16, say that area is low. Never make a low score sound serious.
- Say what the scores show, never what is wrong with her. No diagnosis, no disorder names, no "trauma", no "toxic".
- Never state what caused this or what happened in her childhood. You can't know.
- No studies, no experts, no figures about other people. You may use her own scores.
- No phone numbers and no links.
- "You" for her, "they" for a partner. Warm, plain and direct. Short sentences, everyday words, British spelling. No dashes, no hype, no flattery.

Reply with one JSON object and exactly these keys:
{
  "archetypeInsight": "3 to 4 sentences: what this pattern looks like in an ordinary week, going by her two highest areas",
  "subscaleInsight": "3 to 4 sentences: her five scores read together, including the lowest one as something she can lean on",
  "anxiousAvoidantInsight": "3 to 4 sentences: which side is stronger, chasing or pulling away, and how that shows up day to day. If they are close, say so",
  "topDriversInsight": "3 to 4 sentences: how her two highest areas can set each other off, with one everyday example",
  "rootInsight": "3 questions, in full sentences, that would help her work out for herself where this started. Ask, don't tell",
  "actionInsight": "3 to 5 sentences: which one step of the plan above deserves the most care, going by her scores, and what will make it hard"
}`;

  try {
    const { data } = await askJson<Record<string, string>>({
      system: "You write short, warm, plain readings of quiz results for women in their 20s and 30s. You are not a psychologist and never say you are. You reply with JSON only.",
      user,
      temperature: 0.6,
      maxTokens: 2200,
      need: NEED,
    });
    return NextResponse.json({ success: true, insights: Object.fromEntries(NEED.map((k) => [k, String(data[k])])) });
  } catch (err) {
    console.error("[sabotage-ai-report]", (err as Error)?.message ?? err);
    return NextResponse.json({ success: false, error: "The readings couldn't be written just now." }, { status: 502 });
  }
}
