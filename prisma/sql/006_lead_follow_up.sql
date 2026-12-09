-- Follow-up emails after a funnel quiz (Dec 9). See lib/email/followUp.ts.
-- quizAt: when she last asked for a result by email (set by /api/email/result).
-- followQuiz / followStep / followAt: which quiz the follow-ups were about,
-- how many went (0 to 2) and when the last one went. No result is stored.
-- Applied to the Neon project raspy-field-98840356 on 2026-12-09.

ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "quizAt" TIMESTAMP(3);
ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "followQuiz" TEXT;
ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "followStep" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "followAt" TIMESTAMP(3);
