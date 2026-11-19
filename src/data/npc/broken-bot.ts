// src/data/npc/broken-bot.ts
import { BaseContent } from '../schemas';

export const brokenBotNpc: BaseContent = {
  id: "broken-maintenance-bot",
  title: "Unit 7-B (Damaged)",
  type: "npc",
  dialogue: [
    { speaker: "Unit 7-B", text: "SYSTEM ERROR." },
    { speaker: "Unit 7-B", text: "I was told learning automation would make us rich." },
    { speaker: "Unit 7-B", text: "Please stop clicking me. I am on a mandated union break." }
  ]
};