"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function NexDaemon() {
  const nexRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Traverse the live DOM to find the structural elements in the current room
    const parentCanvas = nexRef.current?.parentElement;
    if (!parentCanvas) return;

    // Target the actual player element by searching for the "YOU" label or component wrapper
    const playerElement = parentCanvas.querySelector('.player-token') || parentCanvas.querySelector('div[style*="translate"]');

    const nexTick = () => {
      if (playerElement && nexRef.current) {
        // 2. Measure absolute real-time viewport geometries
        const playerRect = playerElement.getBoundingClientRect();
        const canvasRect = parentCanvas.getBoundingClientRect();

        // 3. Compute frame-by-frame coordinate vectors relative to the active room
        const pX = playerRect.left - canvasRect.left;
        const pY = playerRect.top - canvasRect.top;

        const nX = gsap.getProperty(nexRef.current, "x") as number || 0;
        const nY = gsap.getProperty(nexRef.current, "y") as number || 0;

        // 4. Anchor points: Hover slightly to the top-right escort threshold
        const targetX = pX + 45;
        const targetY = pY - 25;

        // 5. Apply the smooth cinematic drag catch-up frame rate interpolation
        gsap.set(nexRef.current, {
          x: nX + (targetX - nX) * 0.08,
          y: nY + (targetY - nY) * 0.08
        });
      }
    };

    gsap.ticker.add(nexTick);
    return () => gsap.ticker.remove(nexTick);
  }, []);

  return (
    <div 
      ref={nexRef} 
      className="absolute w-4 h-4 border border-cyan-400 rotate-45 flex items-center justify-center font-mono text-[9px] text-cyan-400 pointer-events-none z-30 shadow-[0_0_10px_rgba(34,211,238,0.3)] bg-cyan-950/20"
    >
      <div className="w-1 h-1 bg-cyan-400 rounded-full animate-ping" />
    </div>
  );
}