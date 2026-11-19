"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function DataConduit({ onComplete }: { onComplete: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const textRef1 = useRef<HTMLDivElement>(null);
    const textRef2 = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                // Fade out the entire conduit, then trigger the next room
                gsap.to(containerRef.current, { 
                    opacity: 0, 
                    duration: 1, 
                    ease: "power2.inOut",
                    onComplete 
                });
            }
        });

        // 1. Initial dark void, laser line strikes across the screen
        tl.to(lineRef.current, { scaleX: 1, duration: 1.5, ease: "expo.inOut" })
          .to(lineRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" }, "+=0.2");

        // 2. NEX Archivist Dialogue appears
        tl.to(textRef1.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.2")
          .to(textRef2.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "+=1.5");

        // 3. Hold the text for reading time (3 seconds) before the timeline completes
        tl.to({}, { duration: 3 });

    }, [onComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[500] bg-black flex flex-col items-center justify-center font-mono overflow-hidden">
            
            {/* Holographic scanning laser */}
            <div 
                ref={lineRef} 
                className="absolute top-1/2 left-0 right-0 h-[1px] bg-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.8)] scale-x-0 origin-left" 
            />

            <div className="max-w-[600px] text-center flex flex-col gap-8 px-6">
                <div 
                    ref={textRef1} 
                    className="opacity-0 translate-y-4 text-cyan-400 text-sm tracking-widest leading-relaxed"
                >
                    <span className="font-bold">◈ NEX</span>
                    <br /><br />
                    Archive access granted.
                </div>
                
                <div 
                    ref={textRef2} 
                    className="opacity-0 translate-y-4 text-zinc-400 text-xs tracking-[0.2em] leading-loose"
                >
                    Operational records explain <span className="text-zinc-200">what</span> is being built.
                    <br />
                    Framework records explain <span className="text-zinc-200">why</span>.
                </div>
            </div>
        </div>
    );
}