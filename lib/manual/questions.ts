import { funnelQuiz } from "@/lib/funnel/registry";
import { typeQuiz } from "@/lib/quizzes/typeQuizzes";
import { MANUAL_LINES, type ManualSlug } from "./catalogue";
import type { ReportQuestion } from "./report";

/**
 * One quiz's questions as its manual's test report needs them. Call it in a
 * server component and pass the result down: it reads every quiz's data file.
 */
export function manualQuestions(slug: ManualSlug): ReportQuestion[] {
  const line = MANUAL_LINES[slug];
  if (line.kind === "type") {
    return typeQuiz(slug)!.questions.map((q) => ({
      topic: line.topics[q.id],
      options: q.options.map((o) => ({ text: o.label, t: o.t })),
    }));
  }
  return funnelQuiz(slug)!.questions.map((q) => ({
    topic: line.topics[String(q.id)],
    options: (["A", "B", "C"] as const).map((k) => ({ text: q.options.find((o) => o.key === k)!.text, t: k })),
  }));
}
