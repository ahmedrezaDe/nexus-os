"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function FabricationLink({ onComplete }: { onComplete: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const textRef1 = useRef<HTMLDivElement>(null);
    const textRef2 = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(containerRef.current, { 
                    opacity: 0, 
                    duration: 1, 
                    ease: "power2.inOut",
                    onComplete 
                });
            }
        });

        // 1. Harsh amber scanline ripping across the void
        tl.to(lineRef.current, { scaleX: 1, duration: 1.2, ease: "power4.inOut" })
          .to(lineRef.current, { opacity: 0, duration: 0.3, ease: "power2.out" }, "+=0.1");

        // 2. NEX Engineering Dialogue
        tl.to(textRef1.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.2")
          .to(textRef2.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "+=1.5");

        // 3. Hold to read
        tl.to({}, { duration: 3.5 });

    }, [onComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[500] bg-black flex flex-col items-center justify-center font-mono overflow-hidden">
            
            <div 
                ref={lineRef} 
                className="absolute top-1/2 left-0 right-0 h-[2px] bg-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,1)] scale-x-0 origin-center" 
            />

            <div className="max-w-[600px] text-center flex flex-col gap-8 px-6">
                <div 
                    ref={textRef1} 
                    className="opacity-0 translate-y-4 text-amber-500 text-sm tracking-widest leading-relaxed"
                >
                    <span className="font-bold">◈ NEX</span>
                    <br /><br />
                    Cognitive architecture locked.
                </div>
                
                <div 
                    ref={textRef2} 
                    className="opacity-0 translate-y-4 text-zinc-400 text-xs tracking-[0.2em] leading-loose"
                >
                    Theoretical frameworks are insufficient without execution.
                    <br /><br />
                    <span className="text-zinc-200">Routing to Fabrication Bay...</span>
                </div>
            </div>
        </div>
    );
}