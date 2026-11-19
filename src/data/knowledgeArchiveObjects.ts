// src/data/knowledgeArchiveObjects.ts

export const knowledgeArchiveObjects = [
    // THE ORBITING FRAMEWORK NODES
    {
      id: "framework-systems-thinking-node",
      label: "◇ SYSTEMS THINKING",
      payloadId: "framework-systems-thinking",
      color: "bg-blue-950/30 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
      position: { x: 500, y: 80 }, 
      size: { width: 200, height: 60 }
    },
    {
      id: "framework-state-driven-node",
      label: "◇ STATE-DRIVEN DESIGN",
      payloadId: "framework-state-driven",
      color: "bg-blue-950/30 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
      position: { x: 850, y: 220 }, 
      size: { width: 220, height: 60 }
    },
    {
      id: "framework-first-principles-node",
      label: "◇ FIRST PRINCIPLES",
      payloadId: "framework-first-principles",
      color: "bg-blue-950/30 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
      position: { x: 750, y: 500 }, 
      size: { width: 200, height: 60 }
    },
    {
      id: "framework-automation-node",
      label: "◇ AUTOMATION PHILOSOPHY",
      payloadId: "framework-automation",
      color: "bg-blue-950/30 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
      position: { x: 250, y: 500 }, 
      size: { width: 240, height: 60 }
    },
    {
      id: "framework-human-middleware-node",
      label: "◇ HUMAN MIDDLEWARE",
      payloadId: "framework-human-middleware",
      color: "bg-blue-950/30 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
      position: { x: 150, y: 220 }, 
      size: { width: 200, height: 60 }
    },
  
    // THE CENTRAL SERVER MONOLITH
    // Notice it uses a distinct payloadId that we won't allow interaction with until 5/5
    {
      id: "archive-core-synthesis-node",
      label: "ARCHIVE CORE", // Hidden until opened
      payloadId: "archive-core-synthesis",
      color: "", // Managed dynamically in the component
      position: { x: 520, y: 220 }, 
      size: { width: 160, height: 260 }
    }
  ];