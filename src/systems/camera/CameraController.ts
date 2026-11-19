import { gsap } from 'gsap';

export const focusObject = (targetRef: React.RefObject<HTMLDivElement>, worldRef: React.RefObject<HTMLDivElement>) => {
  if (!targetRef.current || !worldRef.current) return;

  // Calculate the center of the target
  const rect = targetRef.current.getBoundingClientRect();
  const worldRect = worldRef.current.getBoundingClientRect();

  const centerX = rect.left + rect.width / 2 - worldRect.left;
  const centerY = rect.top + rect.height / 2 - worldRect.top;

  // Zoom and Pan the world container
  gsap.to(worldRef.current, {
    duration: 1,
    scale: 2, // The "Zoom" factor
    x: `-${centerX - worldRect.width / 4}`,
    y: `-${centerY - worldRect.height / 4}`,
    ease: "power2.inOut"
  });
};

export const resetCamera = (worldRef: React.RefObject<HTMLDivElement>) => {
  gsap.to(worldRef.current, {
    duration: 1,
    scale: 1,
    x: 0,
    y: 0,
    ease: "power2.inOut"
  });
};