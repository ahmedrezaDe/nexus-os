// src/data/objects.ts

export type InteractionType = 'dialogue' | 'inspection' | 'transition';

export interface Position {
  x: number;
  y: number;
}

export interface GameObject {
  id: string;
  label: string;
  color: string; // Placeholder for greybox
  size: { width: number; height: number };
  position: Position;
  interactionType: InteractionType;
  contentId: string; // Maps to dialogue.ts or inspection data
  payloadId: string;
}

export const garageObjects: GameObject[] = [
  {
    id: 'founder-terminal',
    label: 'FOUNDER TERMINAL',
    color: 'bg-blue-900',
    payloadId: "founder-log-001",
    size: { width: 120, height: 80 },
    position: { x: 400, y: 100 },
    interactionType: 'inspection',
    contentId: 'data_terminal_01'
  },
  {
    id: 'broken-robot',
    label: 'BROKEN ROBOT',
    color: 'bg-red-900',
    size: { width: 60, height: 60 },
    position: { x: 700, y: 300 },
    interactionType: 'dialogue',
    contentId: 'dialogue_robot_01',
    payloadId: "broken-maintenance-bot" // Added to match your ContentRegistry
  },
  {
    id: 'mission-board',
    label: 'MISSION BOARD',
    color: 'bg-green-900',
    size: { width: 160, height: 40 },
    position: { x: 400, y: 500 },
    interactionType: 'inspection',
    contentId: 'data_mission_01',
    payloadId: "mission-board-data" // Ensure this is in your Registry
  },
  {
    id: 'garage-exit-hatch',
    label: 'LAUNCH BAY HATCH',
    color: 'bg-neutral-900 text-neutral-500 border-neutral-700',
    size: { width: 40, height: 100 },
    position: { x: 900, y: 250 },
    interactionType: 'inspection',
    contentId: 'data_mission_01',
    payloadId: "exit-hatch-data"
  }
];