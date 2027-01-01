import OpenAI from "openai";
import { tidy } from "@/lib/ai/tidy";

/**
 * THE AI BEHIND THE PAID READS
 *
 * One way to ask, used by the $4.99 read, the weekly programme reviews and
 * the written part of the self-sabotage report. Everything here is already
 * paid for when it runs, so it is built not to fail: the main provider's
 * current model, then its older name, then OpenAI if that key is set, and a
 * second try when an answer comes back empty or broken.
 *
 *   AI_PROVIDER    = deepseek | openai | moonshot   (default: deepseek)
 *   AI_API_KEY     = the key for that provider
 *   AI_MODEL       = optional override, tried first (moonshot needs it)
 *   OPENAI_API_KEY = optional: the backup when the main provider fails
 *
 * Providers retire models. On Dec 22, 2026 the site was still asking for
 * "deepseek-chat", which DeepSeek retired on July 24, 2026, and for "gpt-4o",
 * which OpenAI stops on January 14, 2027. /api/ai/status says which models
 * answer right now, and the $4.99 offer hides itself when none does.
 */

type Provider = "deepseek" | "moonshot" | "openai";

interface Model {
  id: string;
  /** Request fields only this model understands. */
  extra?: Record<string, unknown>;
}

interface ProviderConfig {
  baseURL?: string;
  /** Best first. The next one is tried when the one before it is gone. */
  models: Model[];
  keyEnv: string;
  /** What this provider calls the length limit. */
  limit: "max_tokens" | "max_completion_tokens";
}

// Thinking is on by default at DeepSeek, and makes a short read slow.
const quick = { thinking: { type: "disabled" } };

// Model names checked against each provider's own documentation on Dec 22, 2026.
const PROVIDERS: Record<Provider, ProviderConfig> = {
  deepseek: {
    baseURL: "https://api.deepseek.com",
    models: [
      { id: "deepseek-flash", extra: quick },
      { id: "deepseek-v4-flash", extra: quick },
    ],
    keyEnv: "DEEPSEEK_API_KEY",
    limit: "max_tokens",
  },
  moonshot: {
    // Kimi. Use api.moonshot.cn for a mainland-China account. Set AI_MODEL: its names change often.
    baseURL: "https://api.moonshot.ai/v1",
    models: [],
    keyEnv: "MOONSHOT_API_KEY",
    limit: "max_tokens",
  },
  openai: {
    baseURL: undefined, // SDK default
    models: [{ id: "gpt-6-luna", extra: { reasoning_effort: "none" } }],
    keyEnv: "OPENAI_API_KEY",
    limit: "max_completion_tokens",
  },
};

type Env = Record<string, string | undefined>;

export interface Candidate extends Model {
  provider: Provider;
  apiKey: string;
  baseURL?: string;
  limit: ProviderConfig["limit"];
}

function mainProvider(env: Env): Provider {
  const p = (env.AI_PROVIDER ?? "deepseek").trim().toLowerCase();
  return (p in PROVIDERS ? p : "deepseek") as Provider;
}

/** Every model to try, best first. Empty when no key is set. */
export function candidates(env: Env = process.env): Candidate[] {
  const main = mainProvider(env);
  const list: Candidate[] = [];
  const add = (provider: Provider, apiKey: string | undefined, override?: string) => {
    if (!apiKey) return;
    const { models, baseURL, limit } = PROVIDERS[provider];
    const own = override ? [models.find((m) => m.id === override) ?? { id: override }, ...models.filter((m) => m.id !== override)] : models;
    for (const m of own) list.push({ ...m, provider, apiKey, baseURL, limit });
  };
  add(main, env.AI_API_KEY || env[PROVIDERS[main].keyEnv], env.AI_MODEL);
  if (main !== "openai") add("openai", env.OPENAI_API_KEY);
  return list;
}

/** True when a usable key is configured, callers degrade rather than throw. */
export function aiConfigured(): boolean {
  return candidates().length > 0;
}

export interface Ask {
  system?: string;
  /** Must contain the word JSON (or the system text must): both providers insist on it. */
  user: string;
  temperature?: number;
  maxTokens?: number;
  /** Keys that must come back filled in. Without them the answer is asked for again. */
  need: string[];
}

export type Caller = (c: Candidate, ask: Ask, timeoutMs: number) => Promise<string>;

/** One request to one model. The client is built here, never at module scope: a missing key must not break a build. */
const callModel: Caller = async (c, ask, timeoutMs) => {
  const ai = new OpenAI({ apiKey: c.apiKey, baseURL: c.baseURL, maxRetries: 0, timeout: timeoutMs });
  const body = {
    model: c.id,
    response_format: { type: "json_object" as const },
    temperature: ask.temperature ?? 0.7,
    [c.limit]: ask.maxTokens ?? 2000,
    ...c.extra,
    messages: [
      ...(ask.system ? [{ role: "system" as const, content: ask.system }] : []),
      { role: "user" as const, content: ask.user },
    ],
  };
  const res = await ai.chat.completions.create(body as OpenAI.Chat.Completions.ChatCompletionCreateParamsNonStreaming);
  return res.choices[0]?.message?.content ?? "";
};

const filled = (v: unknown): boolean =>
  typeof v === "string" ? v.trim().length > 0 : Array.isArray(v) ? v.length > 0 : Boolean(v) && typeof v === "object" ? Object.keys(v as object).length > 0 : v !== undefined && v !== null;

/** The answer as an object, or null when it is empty, broken or missing a part the page shows. */
export function parseAnswer(raw: string, need: string[]): Record<string, unknown> | null {
  try {
    const v = JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
    if (!v || typeof v !== "object" || Array.isArray(v)) return null;
    return need.every((k) => filled(v[k])) ? v : null;
  } catch {
    return null;
  }
}

const statusOf = (err: unknown): number | undefined => (err as { status?: number } | null)?.status;

/**
 * Ask for a JSON answer and get one, or throw the last reason it couldn't be had.
 * Stays inside `budgetMs`, which must be under the route's maxDuration.
 */
export async function askJson<T>(
  ask: Ask,
  { budgetMs = 52_000, call = callModel, list = candidates() }: { budgetMs?: number; call?: Caller; list?: Candidate[] } = {}
): Promise<{ data: T; provider: string; model: string }> {
  const end = Date.now() + budgetMs;
  const refused = new Set<Provider>();
  let last: unknown = new Error("No AI key is set.");
  for (const c of list) {
    if (refused.has(c.provider)) continue;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const left = end - Date.now();
      if (left < 4_000) throw last;
      try {
        const data = parseAnswer(await call(c, ask, Math.min(left, 28_000)), ask.need);
        if (data) return { data: tidy(data) as T, provider: c.provider, model: c.id };
        last = new Error("The answer came back empty or incomplete.");
        console.error(`[ai] ${c.provider}/${c.id}: empty or incomplete answer, attempt ${attempt}`);
      } catch (err) {
        last = err;
        const status = statusOf(err);
        console.error(`[ai] ${c.provider}/${c.id} failed:`, status ?? "", (err as Error)?.message ?? err);
        // A refused key or an empty account fails for every model of that provider.
        if (status === 401 || status === 402 || status === 403) refused.add(c.provider);
        break;
      }
    }
  }
  throw last;
}

export interface Health {
  /** At least one model answers, so a paid read can be delivered. */
  ok: boolean;
  checks: { provider: string; model: string; ok: boolean; status?: number; ms: number }[];
}

/** Asks each provider one tiny question (a few tokens each). For /api/ai/status. */
export async function aiHealth(call: Caller = callModel, list: Candidate[] = candidates()): Promise<Health> {
  const byProvider = new Map<Provider, Candidate[]>();
  for (const c of list) byProvider.set(c.provider, [...(byProvider.get(c.provider) ?? []), c]);
  const checks = await Promise.all(
    [...byProvider.values()].map(async (models) => {
      const start = Date.now();
      try {
        const r = await askJson({ user: 'Reply with exactly this JSON: {"ok":"yes"}', need: ["ok"], maxTokens: 50 }, { budgetMs: 20_000, call, list: models });
        return { provider: r.provider, model: r.model, ok: true, ms: Date.now() - start };
      } catch (err) {
        return { provider: models[0].provider, model: models[0].id, ok: false, status: statusOf(err), ms: Date.now() - start };
      }
    })
  );
  return { ok: checks.some((c) => c.ok), checks };
}
