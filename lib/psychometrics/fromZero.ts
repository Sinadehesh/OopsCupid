import { attractionQuestions } from "./attraction/questions";
import { generateAttractionProfile } from "./attraction/scoring";
import { attractorQuestions } from "./attractor/questions";
import { generateAttractorProfile } from "./attractor/scoring";
import { partnerAttachmentQuestions } from "./partner-attachment/questions";
import { generatePartnerAttachmentProfile } from "./partner-attachment/scoring";

/**
 * ANSWERS, COUNTED FROM ZERO
 *
 * Three scoring engines take an answer's place on its scale, counting from 0
 * ("Works if max val is the highest index", as one of them says). Most options
 * on these quizzes are printed from 1 ("1 - Never" to "5 - Very Often"), and
 * the engines used the printed number. Every answer therefore counted one step
 * too high: "Sometimes" on everything came out as 68 of 100 and the most
 * alarming type, and full marks as 125.
 *
 * This hands the engines the place instead. The engines and their thresholds
 * are untouched. Always score these three quizzes through here
 * (tests/funnel/scoring.test.ts).
 */
type Answers = Record<string, string | number>;

function fromZero(questions: { id: string; options: string[] }[], answers: Answers): Record<string, string> {
  const out: Record<string, string> = {};
  for (const q of questions) {
    const given = answers[q.id];
    if (given === undefined || given === null || given === "") continue;
    const place = q.options.findIndex((o) => o === given || o.split(" ")[0] === String(given));
    if (place >= 0) out[q.id] = `${place} ${q.options[place]}`;
  }
  return out;
}

export const scoreAttraction = (a: Answers) => generateAttractionProfile(fromZero(attractionQuestions, a));
export const scoreAttractor = (a: Answers) => generateAttractorProfile(fromZero(attractorQuestions, a));
export const scorePartner = (a: Answers) => generatePartnerAttachmentProfile(fromZero(partnerAttachmentQuestions, a));
