"use server";

import OpenAI from "openai";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";

export async function generatePremiumReport(profile: any, demographics: any, rawAnswers: any = {}) {
  // A server action is a public endpoint: without this check anyone could
  // run the paid AI report, and every run is a paid AI request.
  if (!readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value)?.premiumReport) {
    return { success: false, error: "locked" };
  }
  try {
    const openai = new OpenAI();
    
    const isSingle = demographics?.isSingle || false;
    const status = isSingle ? "Single" : "In a relationship / Married";
    const kids = demographics?.hasChildren ? "Has children" : "No children";
    const gender = demographics?.gender || "Unknown";

    const systemPrompt = `You are a warm, plain-spoken relationship writer. You read their raw quiz answers and scores and describe, in simple words, how they tend to feel, what they fear and how they act. Say only what their answers support, quote or point to the answers you are drawing on, and never claim certainty you don't have.

STRICT WRITING RULES:
1. Write at a simple reading level. Short, direct sentences.
2. NEVER use AI jargon ("delve", "tapestry", "navigate", "foster").
3. NO GENERIC ADVICE such as "meditate" or "journal". Give concrete behavioural shifts (e.g., telling a thought apart from a physical stress response, taking a 90-second break to calm down, setting a one-sentence boundary). If their answers point to real distress, it is right to suggest talking to a professional.
4. Output strictly as JSON. Use basic HTML tags (<p>, <b>) for text formatting. Do NOT use markdown.`;
    
    const userPrompt = `USER DEMOGRAPHICS:
    Status: ${status}
    Parental Status: ${kids}
    Gender: ${gender}
    
    USER ATTACHMENT SCORES:
    Mother: Anx ${profile?.mother?.anxietyScore}, Avo ${profile?.mother?.avoidanceScore}
    Father: Anx ${profile?.father?.anxietyScore}, Avo ${profile?.father?.avoidanceScore}
    Romantic: Anx ${profile?.romantic?.anxietyScore}, Avo ${profile?.romantic?.avoidanceScore}
    Work: Anx ${profile?.work?.anxietyScore}, Avo ${profile?.work?.avoidanceScore}
    
    USER'S RAW QUIZ ANSWERS:
    ${JSON.stringify(rawAnswers, null, 2)}

    MISSION:
    Create a deeply personal profile and a tailored playbook for each area of their life based on their exact answers.

    JSON SCHEMA TO RETURN:
    {
      "unifiedProfile": "<p>3 paragraphs. The 'Hot Read'. Synthesize their demographics and raw answers. Tell them exactly what their core fear is, how it makes them behave, and the exhaustion it causes. Make it insanely accurate.</p>",
      "subcategories": {
        "mother": {
          "threat": "<p>1-2 paragraphs on how their mother dynamic is secretly causing a specific threat in their life right now.</p>",
          "playbook": {
            "immediate": "One specific behavioral action to take right now for an emotional win.",
            "oneWeek": "One specific boundary to set or pattern to interrupt this week.",
            "oneMonth": "One major psychological shift to complete over the next 30 days."
          }
        },
        "father": {
          "threat": "<p>1-2 paragraphs on the specific threat their father dynamic causes.</p>",
          "playbook": { "immediate": "...", "oneWeek": "...", "oneMonth": "..." }
        },
        "romantic": {
          "threat": "<p>1-2 paragraphs on the lethal threat to their romantic life (tailored to if they are single or taken).</p>",
          "playbook": { "immediate": "...", "oneWeek": "...", "oneMonth": "..." }
        },
        "work": {
          "threat": "<p>1-2 paragraphs on how this causes burnout, people-pleasing, or isolation at work.</p>",
          "playbook": { "immediate": "...", "oneWeek": "...", "oneMonth": "..." }
        }
      }
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      response_format: { type: "json_object" },
      temperature: 0.7, 
    });

    const aiContent = response.choices[0].message.content;
    return { success: true, report: JSON.parse(aiContent || "{}") };
  } catch (error: any) {
    console.error("AI Action Error:", error);
    return { success: false, error: error.message };
  }
}
