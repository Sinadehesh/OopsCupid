-- "Email me my result" and the opt-in list (Dec 7).
-- marketingConsent is only set true by the confirm link in the result email
-- (double opt-in), never by the form alone. unsubscribedAt wins over it.
-- Applied to the Neon project raspy-field-98840356 on 2026-12-07.

ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "marketingConsent" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "confirmedAt" TIMESTAMP(3);
ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "unsubscribedAt" TIMESTAMP(3);
