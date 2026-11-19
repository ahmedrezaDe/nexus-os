import { founderLog001 } from './terminals/founder-log-001';
import { brokenBotNpc } from './npc/broken-bot';
import { MissionBoard } from './terminals/mission-board'; // Import the new object
import { BaseContent } from './schemas';

export const ContentRegistry: Record<string, BaseContent> = {
  "founder-log-001": founderLog001,
  "broken-maintenance-bot": brokenBotNpc,
  "mission-board-data": MissionBoard, // Now this will work!
};

export const launchBayRegistry = {
  "nexus-industrial-ship": {
    id: "nexus-industrial-ship",
    title: "Venture Profile // Nexus Industrial",
    type: "venture",
    pages: [
      {
        text: "System Manifest Initialized.\n\nIndustrial systems generate enormous amounts of information, but much of it remains trapped inside disconnected tools, spreadsheets, and manual workflows.\n\nThe result is friction, delay, and decisions made with incomplete context."
      },
      {
        text: "The challenge is rarely a lack of data.\n\nThe challenge is coordination.\n\nWhen every system speaks a different language, people become the middleware.\n\nThat does not scale."
      },
      {
        text: "Nexus Industrial explores a different model.\n\nBuild environments where operational systems, engineering workflows, and software platforms share a common source of truth.\n\nState is visible. Processes are traceable. Automation becomes predictable."
      },
      {
        text: "Venture Status: Active.\n\nCurrent Focus:\n• Industrial automation\n• Systems integration\n• Operational intelligence\n\nLaunch rail remains active."
      }
    ]
  },

  // NEW: The Autonomous Engine Block
  "odyssey-interceptor": {
    id: "odyssey-interceptor",
    title: "Venture Profile // Odyssey",
    type: "venture",
    pages: [
      {
        text: "System Manifest Initialized.\n\nModern technical work rarely fails because people lack tools.\n\nIt fails because coordinating those tools across long, multi-step workflows becomes fragile and expensive."
      },
      {
        text: "Automation handles tasks.\n\nOrchestration handles systems.\n\nThe larger the technical operation becomes, the more valuable intelligent orchestration becomes."
      },
      {
        text: "Odyssey explores autonomous workflow coordination.\n\nInstead of automating isolated steps, it focuses on managing entire technical pipelines from intake to execution.\n\nAgents communicate. Pipelines execute. Complexity is abstracted."
      },
      {
        text: "Venture Status: Active.\n\nCurrent Focus:\n• Pipeline orchestration\n• Agent coordination\n• Autonomous operations\n\nFlight systems remain online."
      }
    ]
  }
};


export const knowledgeArchiveRegistry = {
  // ---------------------------------------------------------
  // NODE 1: SYSTEMS THINKING
  // ---------------------------------------------------------
  "framework-systems-thinking": {
    id: "framework-systems-thinking",
    title: "Framework // Systems Thinking",
    type: "log",
    pages: [
      { text: "PROBLEM:\nWriting syntax is no longer the primary bottleneck in engineering. System design is." },
      { text: "OBSERVATION:\nGenerative engines can output code rapidly, but they cannot architect a coherent, multi-layered system without a rigorous, human-authored blueprint. Without high-level design, codebases collapse under their own weight." },
      { text: "FRAMEWORK:\nThe engineer must transition from laborer to architect. The human owns the complex structural mapping, the integration logic, and the ultimate vision. The machine handles the granular implementation." },
      { text: "APPLICATION:\nElevating the abstraction layer. By focusing entirely on how discrete components interact and scale, we can design systems that are infinitely more ambitious than what could be typed by hand." }
    ]
  },

  // ---------------------------------------------------------
  // NODE 2: HUMAN MIDDLEWARE PROBLEM
  // ---------------------------------------------------------
  "framework-human-middleware": {
    id: "framework-human-middleware",
    title: "Framework // The Human Middleware",
    type: "log",
    pages: [
      { text: "PROBLEM:\nModern technical environments deploy powerful, but highly fragmented, software ecosystems." },
      { text: "OBSERVATION:\nWhen disparate systems lack native integration, humans are forced to become the API. We spend immense cognitive energy copying, routing, and translating data across operational boundaries." },
      { text: "FRAMEWORK:\nFriction must be eradicated at the root. Software should communicate autonomously. Humans should be reserved exclusively for high-leverage decision making and creative velocity." },
      { text: "APPLICATION:\nDeploying intelligent orchestrators that bridge data silos. When the pipeline routes itself, the human operator is freed from the mechanical treadmill." }
    ]
  },

  // ---------------------------------------------------------
  // NODE 3: STATE-DRIVEN DESIGN
  // ---------------------------------------------------------
  "framework-state-driven": {
    id: "framework-state-driven",
    title: "Framework // State-Driven Design",
    type: "log",
    pages: [
      { text: "PROBLEM:\nRelying on implicit states and tangled boolean flags creates unpredictable, fragile applications." },
      { text: "OBSERVATION:\nAs digital experiences scale in complexity, hidden assumptions fail. When the visual interface loses synchronization with the underlying mathematical logic, the user experience shatters." },
      { text: "FRAMEWORK:\nState must be explicit, finite, and strictly defined. A user interface is not a collection of screens; it is merely a visual projection of a state machine." },
      { text: "APPLICATION:\nStructuring applications using rigid state architectures. By defining exact transitions and boundaries, invalid states become computationally impossible to reach." }
    ]
  },

  // ---------------------------------------------------------
  // NODE 4: AUTOMATION PHILOSOPHY
  // ---------------------------------------------------------
  "framework-automation": {
    id: "framework-automation",
    title: "Framework // Automation Philosophy",
    type: "log",
    pages: [
      { text: "PROBLEM:\nAutomating isolated tasks only provides linear efficiency gains." },
      { text: "OBSERVATION:\nA script that clicks buttons faster does not change the fundamental nature of the work. It merely accelerates a flawed process." },
      { text: "FRAMEWORK:\nThe paradigm must shift from task automation to deep-layer workflow orchestration. We must design autonomous pipelines that govern entire operational lifecycles." },
      { text: "APPLICATION:\nBuilding autonomous fleets and background daemons that handle end-to-end execution. True orchestration transforms a system from reactive to proactive." }
    ]
  },

  // ---------------------------------------------------------
  // NODE 5: ENGINEERING FIRST PRINCIPLES
  // ---------------------------------------------------------
  "framework-first-principles": {
    id: "framework-first-principles",
    title: "Framework // First Principles",
    type: "log",
    pages: [
      { text: "PROBLEM:\nSyntax evolves. Frameworks decay. Tool-specific knowledge is highly transient." },
      { text: "OBSERVATION:\nEngineers who anchor their identity to a specific language or library build fragile skill sets that shatter when the industry shifts." },
      { text: "FRAMEWORK:\nComplex problems must be violently reduced to their absolute foundational truths. Physics, logic, and core data structures persist regardless of the rendering engine." },
      { text: "APPLICATION:\nApproaching every system from the ground up. Architectures must be built to scale logically, independent of the transient technologies utilized to execute them today." }
    ]
  },

  // ---------------------------------------------------------
  // NODE 6: THE SYNTHESIS (UNLOCKABLE BOSS)
  // ---------------------------------------------------------
  "archive-core-synthesis": {
    id: "archive-core-synthesis",
    title: "Archive Core // The Nexus Synthesis",
    type: "log",
    pages: [
      { text: "◈ ARCHIVE CORE DECRYPTED.\n\nCognitive synchronization at 100%." },
      { text: "These five frameworks do not exist in isolation. They are distinct layers of a single operating methodology." },
      { text: "If logic is governed by explicit State-Driven Design, the system becomes predictable.\n\nIf the system is predictable, First Principles can be applied to scale it.\n\nIf the architecture scales, Systems Thinking allows us to map the blueprint." },
      { text: "With the blueprint mapped, Automation Philosophy orchestrates the execution.\n\nAnd when the execution is orchestrated, the Human Middleware Problem is eradicated." },
      { text: "The result is absolute leverage.\n\nThe human is elevated from a laborer writing syntax to an architect building universes.\n\nThis is the operating system." }
    ]
  },
};

export const workshopRegistry = {
  // ---------------------------------------------------------
  // ARTIFACT 1: ODYSSEY ORCHESTRATION
  // ---------------------------------------------------------
  "artifact-odyssey": {
    id: "artifact-odyssey",
    title: "Artifact // Odyssey Engine",
    type: "log",
    pages: [
      { text: "HYPOTHESIS:\nStandard automation handles isolated tasks. To solve complex, multi-step problems, systems require deep-layer orchestration." },
      { text: "EXECUTION:\nDeployed the Odyssey AI Fleet Commander. Engineered a robust FastAPI backend integrated with LLM-based parsing to evaluate and route data dynamically." },
      { text: "RESULT:\nAn autonomous pipeline capable of executing end-to-end operational workflows without human middleware. The machine parses, decides, and executes." }
    ]
  },

  // ---------------------------------------------------------
  // ARTIFACT 2: TOWER HUNTER DAEMON
  // ---------------------------------------------------------
  "artifact-tower-hunter": {
    id: "artifact-tower-hunter",
    title: "Artifact // Tower Hunter Daemon",
    type: "log",
    pages: [
      { text: "HYPOTHESIS:\nGamified productivity systems fail when they rely on fragile, session-based memory. True gamification requires immutable, background state tracking." },
      { text: "EXECUTION:\nArchitected the 'Grand Administrator' core module. Deployed a background monitoring daemon wired directly into a local SQLite database to guarantee state persistence." },
      { text: "RESULT:\nA bulletproof local environment where player state, progress, and rules are rigidly enforced regardless of frontend lifecycle events." }
    ]
  },

  // ---------------------------------------------------------
  // ARTIFACT 3: NEXUS OS ENGINE (META)
  // ---------------------------------------------------------
  "artifact-nexus-os": {
    id: "artifact-nexus-os",
    title: "Artifact // NexusOS Architecture",
    type: "log",
    pages: [
      { text: "HYPOTHESIS:\nDigital portfolios are static documents. A true engineering profile should be a live, state-driven operating system." },
      { text: "EXECUTION:\nDesigned a decoupled, multi-district spatial routing engine using XState and independent viewport telemetry. The human dictates the complex architectural layers and systems design; the AI is leveraged strictly for syntax generation." },
      { text: "RESULT:\nA scalable, interactive universe. Proof that high-level 'vibecoding' is not about generating code, but about orchestrating perfect systemic blueprints." }
    ]
  }
};