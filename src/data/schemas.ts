// src/data/schemas.ts
export type ContentType = 'log' | 'npc' | 'project' | 'achievement';

export interface BaseContent {
  id: string;
  title: string;
  type: ContentType;
  author?: string;
  pages?: { text: string }[]; // For logs
  dialogue?: { speaker: string; text: string }[]; // For NPCs
}
