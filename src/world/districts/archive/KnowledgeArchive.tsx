"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useMachine } from '@xstate/react';
import { worldMachine } from '../../../state/worldMachine';
import { knowledgeArchiveObjects } from '../../../data/knowledgeArchiveObjects';
import { knowledgeArchiveRegistry } from '../../../data/registry';
import { districtRegistry } from '../../../data/districtRegistry';
import { NexNotification } from '../../../ui/notifications/NexNotification';
import { InteractionShell } from '../../../ui/dialogue-box/InteractionShell';
import { Player } from '../../../entities/player/Player';
import { NexDaemon } from '../../../entities/nex/NexDaemon';
import { usePlayerMovement } from '../../../systems/navigation/usePlayerMovement';
import { NavigationLedger } from '../../../ui/hud/NavigationLedger';
import gsap from 'gsap';

export function KnowledgeArchive({ onTransitionToWorkshop }: { onTransitionToWorkshop: () => void }) {
    const worldRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<HTMLDivElement>(null);
    const activeObjRef = useRef<HTMLDivElement>(null);
    
    // Monolith Animation Refs
    const monolithLeftRef = useRef<HTMLDivElement>(null);
    const monolithRightRef = useRef<HTMLDivElement>(null);
    const monolithCoreRef = useRef<HTMLDivElement>(null);

    const [state, send] = useMachine(worldMachine);
    const playerPos = usePlayerMovement();
    const activeDistrict = districtRegistry["knowledge-archive"];
    const [isCoreUnlocked, setIsCoreUnlocked] = useState(false);

    // Dynamic Discovery Counter
    const archiveDiscoveries = activeDistrict.discoverables.filter(id => 
        state.context.indexedObjects.includes(id)
    ).length;
    const fadeOverlayRef = useRef<HTMLDivElement>(null);

    // --- MONOLITH PROGRESSION LOGIC ---
    useEffect(() => {
        if (archiveDiscoveries === 5 && !isCoreUnlocked) {
            setIsCoreUnlocked(true);
            
            // 1. NEX Audio/Visual interruption
            setTimeout(() => {
                send({
                    type: 'NEX_NOTIFY',
                    message: "◈ NEX: Cross-reference matrix complete. Cognitive architecture synchronized. Archive Core available."
                });
            }, 1000);

            // 2. The Monolith Unfolding Sequence
            const tl = gsap.timeline({ delay: 0.5 });
            
            // Power up the inner core visually
            tl.to(monolithCoreRef.current, {
                backgroundColor: "rgba(34, 211, 238, 1)",
                boxShadow: "0 0 80px rgba(34, 211, 238, 0.8)",
                duration: 1,
                ease: "power2.in"
            });

            // Split the heavy physical doors apart
            tl.to(monolithLeftRef.current, { x: -40, duration: 2.5, ease: "power3.inOut" }, "+=0.2");
            tl.to(monolithRightRef.current, { x: 40, duration: 2.5, ease: "power3.inOut" }, "<");
        }
    }, [archiveDiscoveries, isCoreUnlocked, send]);

    const handleWorldClick = (e: React.MouseEvent) => {
        if (!state.matches('idle')) return;
        const rect = worldRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left - 20;
        const y = e.clientY - rect.top - 20;

        send({ type: 'WALK' });
        gsap.to(playerRef.current, {
            x: x, y: y, duration: 0.8, ease: "power1.out",
            onComplete: () => send({ type: 'ARRIVED' })
        });
    };

    const handleInteract = () => {
        if (!state.matches('idle') || !playerRef.current || !worldRef.current) return;

        const playerRect = playerRef.current.getBoundingClientRect();
        const worldRect = worldRef.current.getBoundingClientRect();
        const playerLocalX = playerRect.left - worldRect.left;
        const playerLocalY = playerRect.top - worldRect.top;
        const playerCenterX = playerLocalX + (playerRect.width / 2);
        const playerCenterY = playerLocalY + (playerRect.height / 2);

        const nearbyNode = knowledgeArchiveObjects.find((node) => {
            const nodeCenterX = node.position.x + node.size.width / 2;
            const nodeCenterY = node.position.y + node.size.height / 2;
            return Math.hypot(nodeCenterX - playerCenterX, nodeCenterY - playerCenterY) < 180;
        });

        if (nearbyNode) {
            // Hard lock the monolith if the player hasn't synced the 5 orbital nodes
            if (nearbyNode.payloadId === "archive-core-synthesis" && archiveDiscoveries < 5) {
                return; 
            }

            send({
                type: 'INTERACT',
                payloadId: nearbyNode.payloadId,
                activeObjectId: nearbyNode.id
            });
            send({ type: 'FOCUS_COMPLETE' });
        }
    };

    const handleClose = () => {
        const closedId = state.context.payloadId;
        send({ type: 'CLOSE' });
        if (!closedId) return;

        send({ type: 'INDEX_OBJECT', id: closedId });
        
        // NEW: If they just closed the Synthesis Core, trigger the exit sequence
        if (closedId === "archive-core-synthesis") {
             if (fadeOverlayRef.current) {
                 gsap.timeline()
                     .to(fadeOverlayRef.current, {
                         opacity: 1,
                         duration: 1.5,
                         ease: "power2.inOut",
                         delay: 0.5,
                         onComplete: () => {
                             onTransitionToWorkshop();
                         }
                     });
             }
             return;
        }
        // minor notification for orbital nodes
        setTimeout(() => {
            send({ type: 'NEX_NOTIFY', message: "◈ NEX: Framework indexed. Cross-reference count updated." });
        }, 400);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'e') handleInteract();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [state, playerPos]);

    // Calculate dynamic monolith styles based on progress
    const getMonolithStyles = () => {
        if (archiveDiscoveries === 0) return "border-zinc-900 bg-zinc-950";
        if (archiveDiscoveries === 1) return "border-blue-900 shadow-[0_0_2px_rgba(59,130,246,0.1)] bg-zinc-950";
        if (archiveDiscoveries === 2) return "border-blue-800 shadow-[0_0_5px_rgba(59,130,246,0.2)] bg-zinc-950";
        if (archiveDiscoveries === 3) return "border-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.2)] bg-blue-950/10";
        if (archiveDiscoveries === 4) return "border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.3)] bg-blue-950/20";
        return "border-transparent bg-transparent"; // At 5, the doors take over
    };

    return (
        <div className="relative w-full min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden">
            {/* Global cinematic exit mask */}
            <div ref={fadeOverlayRef} className="absolute inset-0 bg-black opacity-0 pointer-events-none z-[200]" />
            
            <NavigationLedger 
                districtName={activeDistrict.name}
                discoveredCount={archiveDiscoveries}
                totalCount={activeDistrict.discoverables.length}
                themeColor="cyan"
                labelOverride="CROSS-REFERENCE"
            />

            {state.context.nexMessage && (
                <NexNotification message={state.context.nexMessage} onClear={() => send({ type: 'CLEAR_NEX' })} />
            )}

            {state.matches('interacting') && state.context.payloadId && (
                <InteractionShell
                    payloadId={state.context.payloadId}
                    onClose={handleClose}
                    registrySource={knowledgeArchiveRegistry}
                />
            )}

            <div ref={worldRef} onClick={handleWorldClick} className="relative w-[1200px] h-[700px] border border-zinc-800 bg-black/80 rounded cursor-crosshair overflow-hidden">
                
                {/* Subdued architectural grid background to simulate the data center floor */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                <NexDaemon />

                {/* THE ORBITING FRAMEWORK NODES */}
                {knowledgeArchiveObjects.filter(obj => obj.id !== "archive-core-synthesis-node").map((obj) => (
                    <div
                        key={obj.id}
                        className={`absolute flex flex-col items-center justify-center border font-mono text-center p-4 transition-all duration-700 ${
                            state.context.indexedObjects.includes(obj.payloadId) 
                            ? 'opacity-50 border-dashed' // Visually dim indexed nodes slightly
                            : obj.color
                        }`}
                        style={{ left: obj.position.x, top: obj.position.y, width: obj.size.width, height: obj.size.height }}
                    >
                        <span className="font-bold tracking-widest text-xs">{obj.label}</span>
                    </div>
                ))}

                {/* THE CENTRAL SERVER MONOLITH */}
                {(() => {
                    const coreObj = knowledgeArchiveObjects.find(o => o.id === "archive-core-synthesis-node")!;
                    return (
                        <div 
                            className="absolute flex items-center justify-center z-10"
                            style={{ left: coreObj.position.x, top: coreObj.position.y, width: coreObj.size.width, height: coreObj.size.height }}
                        >
                            {/* Inner Glowing Core (Hidden initially) */}
                            <div 
                                ref={monolithCoreRef}
                                className="absolute inset-0 bg-transparent rounded-sm opacity-0 flex items-center justify-center text-black font-bold tracking-widest text-sm z-0"
                            >
                                {isCoreUnlocked && "[ PRESS E TO ACCESS ARCHIVE CORE ]"}
                            </div>

                            {/* Left Monolith Door */}
                            <div 
                                ref={monolithLeftRef}
                                className={`absolute left-0 top-0 bottom-0 w-1/2 border-l border-t border-b transition-colors duration-1000 z-10 ${getMonolithStyles()}`}
                            />
                            {/* Right Monolith Door */}
                            <div 
                                ref={monolithRightRef}
                                className={`absolute right-0 top-0 bottom-0 w-1/2 border-r border-t border-b transition-colors duration-1000 z-10 ${getMonolithStyles()}`}
                            />
                        </div>
                    );
                })()}

                <Player ref={playerRef} position={playerPos} onInteract={handleInteract} />
            </div>
        </div>
    );
}