// The six samples below are public. The remaining lines stay on the server.
export const DECK_READ = "replies:deck";

export const topics = {
  friends: { label: "Friends", scene: "A friend puts you down for a laugh", line: "I liked that story better when we were both funny.", tint: "#FFDAEB" },
  plans: { label: "Making plans", scene: "You always do the organising", line: "I’m retiring as social secretary. Your turn to pick a place.", tint: "#FFE68A" },
  flirting: { label: "Flirting", scene: "They ask what your type is", line: "You’re doing suspiciously well for someone asking that.", tint: "#FFD1AA" },
  mixed: { label: "Mixed signals", scene: "They vanish, then send “hey”", line: "Look who made it back to civilisation. Coffee this week?", tint: "#DAD2FF" },
  limits: { label: "Boundaries", scene: "“It was only a joke”", line: "You can keep the joke. Leave me out of the punchline.", tint: "#BEEBD9" },
  exes: { label: "Exes", scene: "Your ex wants their hoodie back", line: "The hoodie can make a comeback. We can’t.", tint: "#C9E6FF" },
} as const;

export type Topic = keyof typeof topics;
export const topicIds = Object.keys(topics) as Topic[];
export const isTopic = (value: unknown): value is Topic =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(topics, value);

export const quizTopic: Record<string, Topic> = {
  "am-i-a-pick-me": "friends",
  "am-i-mothering-my-boyfriend": "plans",
  "am-i-the-mom-friend": "plans",
  "are-you-the-therapist-friend": "limits",
  "is-he-a-pick-me-boy": "flirting",
  "is-he-a-player": "mixed",
  "is-my-friend-a-pick-me": "friends",
  "is-my-friend-mad-at-me": "friends",
  "is-my-fwb-catching-feelings": "flirting",
  "whats-my-toxic-trait": "plans",
  "decode-his-text": "mixed",
  "guess-the-attachment-style": "mixed",
  "gaslighting-or-not": "limits",
  "friend-or-frenemy": "limits",
  "friend-vs-friend": "friends",
  "him-vs-your-ex": "exes",
  "red-flag-or-green-flag": "limits",
  "flag-runner": "mixed",
  "love-tower": "flirting",
  "kiss-the-frogs": "flirting",
  "heart-wars": "exes",
  daily: "mixed",
};

export const deckPath = (topic: Topic) => `/reply-deck?topic=${topic}`;
export function isDeckPath(path: string) {
  return path === "/reply-deck" || topicIds.some(t => path === deckPath(t));
}

export type Scene = { title: string; replies: [string, string, string] };
export type Deck = Record<Topic, Scene[]>;
export const tones = ["Warm", "Cheeky", "Direct"] as const;
