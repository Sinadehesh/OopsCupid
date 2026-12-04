-- Rate limit for /api/checkout/restore (getting a purchase back on a new
-- device with the email paid with and the card's last 4 digits). One row per
-- attempt, keyed by a SHA-256 hash of the email and of the IP address, so no
-- email or IP is stored. Rows older than a day are deleted by the route.
--
-- Applied to the Neon project "oopscupid-celeste-house"
-- (raspy-field-98840356) on 2026-12-04. Kept here because this repo uses
-- `prisma db push`.

CREATE TABLE IF NOT EXISTS "RestoreAttempt" (
  "id"  BIGSERIAL   PRIMARY KEY,
  "key" TEXT        NOT NULL,
  "at"  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "RestoreAttempt_key_at_idx" ON "RestoreAttempt" ("key", "at");
