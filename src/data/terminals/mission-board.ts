import { BaseContent } from '../schemas';

export const MissionBoard: BaseContent = {
  id: "mission-board-data",
  title: "MISSION BOARD: Active Tasks",
  type: "log", // Or create a new type if you want a special mission UI
  pages: [
    {
      text: "Current Status: Awaiting initialization of Archive access. Objective: Locate data terminal 'Archive_01' and establish secure connection."
    }
  ]
};