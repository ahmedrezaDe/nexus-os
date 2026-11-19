// src/world/entities/player/Player.tsx
import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import React from 'react';

interface PlayerProps {
  position: { x: number; y: number };
  onInteract: () => void;
}

// We use forwardRef to expose the internal div to the parent
export const Player = forwardRef<HTMLDivElement, PlayerProps>(({ position, onInteract }, ref) => {
  const localRef = useRef<HTMLDivElement>(null);

  // Link the localRef to the ref passed from the parent
  useImperativeHandle(ref, () => localRef.current as HTMLDivElement);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'e') {
        onInteract();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onInteract]);

  return (
    <div 
      ref={localRef} // This is the div GSAP will target!
      className="player-token absolute bg-white z-10 flex items-center justify-center text-black font-bold text-xs border-2 border-zinc-400"
      style={{
        width: '40px',
        height: '40px',
        // Start at initial position
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      YOU
    </div>
  );
});

Player.displayName = 'Player';