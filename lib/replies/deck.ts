import "server-only";
import { topicIds, topics, type Deck } from "./catalogue";

// This repository is public. Read the paid copy only on the server.
// A missing or incomplete pack must stop checkout before a buyer is charged.
export function parseDeck(raw: string | undefined): Deck | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Deck;
    const titles = new Set<string>();
    const texts = new Set<string>();
    if (Object.keys(data).length !== topicIds.length) return null;
    for (const id of topicIds) {
      const scenes = data[id];
      if (!Array.isArray(scenes) || scenes.length !== 4) return null;
      for (const scene of scenes) {
        if (typeof scene.title !== "string" || !scene.title.trim()) return null;
        titles.add(scene.title.trim());
        if (!Array.isArray(scene.replies) || scene.replies.length !== 3) return null;
        for (const line of scene.replies) {
          if (typeof line !== "string" || !line.trim()) return null;
          texts.add(line.trim());
        }
      }
      if (scenes[0].title !== topics[id].scene || scenes[0].replies[1] !== topics[id].line) return null;
    }
    return titles.size === 24 && texts.size === 72 ? data : null;
  } catch {
    return null;
  }
}

export const deck = parseDeck(process.env.REPLY_DECK_V1);
