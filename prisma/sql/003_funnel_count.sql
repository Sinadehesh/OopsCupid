-- Funnel step counts: one row per day, step, quiz and traffic source, with a
-- running count. No cookies, no visitor ids, nothing personal: just how many
-- people reached each step, so the drop between steps can be read.
--
-- Applied to the Neon project "oopscupid-celeste-house"
-- (raspy-field-98840356) on 2026-12-04. Kept here because this repo uses
-- `prisma db push`; the primary key name matches Prisma's convention.

CREATE TABLE IF NOT EXISTS "FunnelCount" (
  "day"    DATE    NOT NULL,
  "event"  TEXT    NOT NULL,
  "quiz"   TEXT    NOT NULL DEFAULT '',
  "source" TEXT    NOT NULL DEFAULT '',
  "n"      INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "FunnelCount_pkey" PRIMARY KEY ("day", "event", "quiz", "source")
);
