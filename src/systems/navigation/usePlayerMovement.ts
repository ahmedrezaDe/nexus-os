import { useState, useEffect, useRef } from 'react';

export const usePlayerMovement = () => {
  const [pos, setPos] = useState({ x: 500, y: 300 });
  const keys = useRef<{ [key: string]: boolean }>({});
  const speed = 5; // Pixels per frame

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const loop = () => {
      setPos((prev) => {
        let { x, y } = prev;
        if (keys.current['w']) y -= speed;
        if (keys.current['s']) y += speed;
        if (keys.current['a']) x -= speed;
        if (keys.current['d']) x += speed;
        return { x, y };
      });
      requestAnimationFrame(loop);
    };

    const animFrame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return pos;
};