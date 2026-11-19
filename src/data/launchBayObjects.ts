export const launchBayObjects = [
    {
      id: "nexus-industrial-ship-object",
      label: "◇ NEXUS INDUSTRIAL\nVENTURE CORVETTE",
      payloadId: "nexus-industrial-ship",
      // Added whitespace-pre-line to the end of the Tailwind string
      color: "bg-cyan-950/40 text-cyan-400 border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.2)] animate-pulse",
      position: { x: 450, y: 300 },
      size: { width: 320, height: 160 } // Formidable scale to represent a venture craft
    },

    {
        // NEW: Odyssey Interceptor Geometry
        id: "odyssey-interceptor-object",
        label: "◈ ODYSSEY\nINTERCEPTOR",
        payloadId: "odyssey-interceptor",
        
        color: "bg-emerald-940/30 text-emerald-400 border-emerald-400/80 shadow-[0_0_15px_rgba(16,185,129,0.3)] border-dashed",
        position: { x: 50, y: 500 }, // Placed low and agile in the right quadrant
        size: { width: 220, height: 100 } // Sleeker, tighter bounding box
    },

    {
      // NEW: The physical exit point to the next district
      id: "launch-bay-exit-elevator",
      label: "[ ARCHIVE ELEVATOR ]",
      payloadId: "launch-bay-exit-elevator", // We will intercept this ID in handleInteract
      color: "bg-zinc-950 text-zinc-600 border-zinc-900", // Default locked colors
      position: { x: 1000, y: 450 }, // Positioned on the far right edge of the room
      size: { width: 140, height: 160 } // Tall elevator door shape
    }
  ];