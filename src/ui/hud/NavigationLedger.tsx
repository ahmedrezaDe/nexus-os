import React, { useEffect, useState } from 'react';

interface NavigationLedgerProps {
  districtName: string;
  discoveredCount: number;
  totalCount: number;
  themeColor?: 'cyan' | 'green' | 'amber';
  labelOverride?: string; // NEW: Allow districts to inject custom terminology
}

export function NavigationLedger({ districtName, discoveredCount, totalCount, themeColor = 'cyan', labelOverride = "REGISTRY INDEX" }: NavigationLedgerProps) {
  const [pulse, setPulse] = useState(false);

  // Trigger the 800ms reward pulse whenever the user discovers a new registry item
  useEffect(() => {
    if (discoveredCount > 0) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 800);
      return () => clearTimeout(timer);
    }
  }, [discoveredCount]);

  // Inside NavigationLedger.tsx
  const colorClass = themeColor === 'cyan' ? 'text-cyan-400' : themeColor === 'amber' ? 'text-amber-500' : 'text-emerald-400';
  const bgGlowClass = themeColor === 'cyan' ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]' : themeColor === 'amber' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]' : 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]';
  // The high-intensity flash color for the brief pulse animation
  const pulseClass = themeColor === 'cyan' ? 'bg-cyan-200 shadow-[0_0_20px_rgba(34,211,238,1)]' : themeColor === 'amber' ? 'bg-amber-200 shadow-[0_0_20px_rgba(245,158,11,1)]' : 'bg-emerald-200 shadow-[0_0_20px_rgba(16,185,129,1)]';

  const syncPercentage = Math.round((discoveredCount / totalCount) * 100) || 0;

  return (
    <div className="absolute top-8 left-8 z-[100] pointer-events-none font-mono flex flex-col gap-1.5 select-none transition-all duration-300">
      
      {/* DISTRICT HEADER */}
      <div className="flex items-center gap-2">
        <div className={`w-3 h-3 ${bgGlowClass} animate-pulse`} />
        <span className={`text-xs font-bold tracking-[0.2em] uppercase ${colorClass}`}>
          {districtName}
        </span>
      </div>

      {/* METRICS TRACKER & SYNC PERCENTAGE */}
      <div className="text-[10px] text-zinc-200 tracking-widest pl-4 flex gap-3">
        {/* UPDATED: Dynamic Label */}
        <span>{labelOverride}: [{discoveredCount}/{totalCount}]</span>
        <span className={`transition-colors duration-300 ${pulse ? colorClass : ''}`}>
          SYNC {syncPercentage}%
        </span>
      </div>

      {/* HARDWARE PROGRESS BAR */}
      <div className="flex gap-1 pl-4 mt-1">
        {Array.from({ length: totalCount }).map((_, i) => {
          const isDiscovered = i < discoveredCount;
          // Only pulse the exact block that was just unlocked
          const isJustDiscovered = pulse && i === discoveredCount - 1;

          return (
            <div 
              key={i} 
              className={`w-6 h-1 transition-all duration-700 ${
                isJustDiscovered ? pulseClass : isDiscovered ? bgGlowClass : 'bg-zinc-800'
              }`} 
            />
          );
        })}
      </div>
      
    </div>
  );
}