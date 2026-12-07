import crypto from "node:crypto";

/**
 * Signed links for "confirm" and "unsubscribe", so nobody can change someone
 * else's email preferences by guessing a URL. The token is the address
 * (base64url) plus an HMAC of action + address, keyed with the server's
 * ACCESS_TOKEN_SECRET. No database lookup, no expiry: an unsubscribe link has
 * to keep working forever.
 */
export type EmailAction = "confirm" | "unsubscribe" | "buy";

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const unb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");

function mac(action: EmailAction, email: string): string {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret) throw new Error("ACCESS_TOKEN_SECRET is not set");
  return crypto.createHmac("sha256", secret).update(`${action}:${email}`).digest("base64url").slice(0, 32);
}

export function signEmailToken(action: EmailAction, email: string): string {
  return `${b64(email)}.${mac(action, email)}`;
}

/** The address the token was made for, or null if it's forged or broken. */
export function readEmailToken(action: EmailAction, token: string | null | undefined): string | null {
  if (!token || token.length > 600) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  let email: string;
  try {
    email = unb64(encoded);
  } catch {
    return null;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const expected = mac(action, email);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? email : null;
}
