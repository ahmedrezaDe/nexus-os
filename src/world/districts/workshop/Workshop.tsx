"use client";
import React, { useEffect, useRef } from 'react';
import { useMachine } from '@xstate/react';
import { worldMachine } from '../../../state/worldMachine';
import { workshopObjects } from '../../../data/workshopObjects';
import { workshopRegistry } from '../../../data/registry';
import { districtRegistry } from '../../../data/districtRegistry';
import { NexNotification } from '../../../ui/notifications/NexNotification';
import { InteractionShell } from '../../../ui/dialogue-box/InteractionShell';
import { Player } from '../../../entities/player/Player';
import { NexDaemon } from '../../../entities/nex/NexDaemon';
import { usePlayerMovement } from '../../../systems/navigation/usePlayerMovement';
import { NavigationLedger } from '../../../ui/hud/NavigationLedger';
import gsap from 'gsap';

export function Workshop() {
    const worldRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<HTMLDivElement>(null);
    const activeObjRef = useRef<HTMLDivElement>(null);

    const [state, send] = useMachine(worldMachine);
    const playerPos = usePlayerMovement();
    const activeDistrict = districtRegistry["workshop"];

    const workshopDiscoveries = activeDistrict.discoverables.filter(id => 
        state.context.indexedObjects.includes(id)
    ).length;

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

        const nearbyArtifact = workshopObjects.find((artifact) => {
            const artCenterX = artifact.position.x + artifact.size.width / 2;
            const artCenterY = artifact.position.y + artifact.size.height / 2;
            return Math.hypot(artCenterX - playerCenterX, artCenterY - playerCenterY) < 180;
        });

        if (nearbyArtifact) {
            send({
                type: 'INTERACT',
                payloadId: nearbyArtifact.payloadId,
                activeObjectId: nearbyArtifact.id
            });
            send({ type: 'FOCUS_COMPLETE' });

            setTimeout(() => {
                if (activeObjRef.current) {
                    gsap.to(activeObjRef.current, {
                        scale: 1.05,
                        boxShadow: "0 0 45px rgba(245, 158, 11, 0.4)", // Amber glow
                        duration: 0.4,
                        ease: "power2.out"
                    });
                }
            }, 0);
        }
    };

    const handleClose = () => {
        const closedId = state.context.payloadId;
        send({ type: 'CLOSE' });
        if (!closedId) return;

        send({ type: 'INDEX_OBJECT', id: closedId });
        
        setTimeout(() => {
            send({ type: 'NEX_NOTIFY', message: "◈ NEX: Artifact parameters recorded. Engineering execution validated." });
        }, 400);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'e') handleInteract();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [state, playerPos]);

    useEffect(() => {
        if (state.matches('idle') && activeObjRef.current) {
            gsap.to(activeObjRef.current, {
                scale: 1,
                boxShadow: "none",
                duration: 0.3
            });
        }
    }, [state.value]);

    return (
        <div className="relative w-full min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden">
            
            {/* Added standard HUD element with custom Amber color support (ensure your HUD component accepts 'amber' if you want a custom color, otherwise default to cyan/green) */}
            <NavigationLedger 
                districtName={activeDistrict.name}
                discoveredCount={workshopDiscoveries}
                totalCount={activeDistrict.discoverables.length}
                themeColor="amber" // Make sure to add an 'amber' hex class logic inside NavigationLedger.tsx!
                labelOverride="ARTIFACT SYNC"
            />

            {state.context.nexMessage && (
                <NexNotification message={state.context.nexMessage} onClear={() => send({ type: 'CLEAR_NEX' })} />
            )}

            {state.matches('interacting') && state.context.payloadId && (
                <InteractionShell
                    payloadId={state.context.payloadId}
                    onClose={handleClose}
                    registrySource={workshopRegistry}
                />
            )}

            <div ref={worldRef} onClick={handleWorldClick} className="relative w-[1200px] h-[700px] border border-zinc-800 bg-black/90 rounded cursor-crosshair overflow-hidden">
                
                {/* Horizontal hazard/testing bay lines on the floor */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:100%_40px] pointer-events-none" />

                <NexDaemon />

                {workshopObjects.map((obj) => (
                    <div
                        key={obj.id}
                        ref={state.context.activeObjectId === obj.id ? activeObjRef : null}
                        className={`absolute flex flex-col items-center justify-center border font-mono text-center p-4 transition-all duration-500 ${obj.color}`}
                        style={{ left: obj.position.x, top: obj.position.y, width: obj.size.width, height: obj.size.height }}
                    >
                        <span className="font-bold tracking-widest text-sm">{obj.label}</span>
                        <span className="text-[10px] text-amber-500/50 mt-4 block">[ INSPECT ARTIFACT ]</span>
                    </div>
                ))}

                <Player ref={playerRef} position={playerPos} onInteract={handleInteract} />
            </div>
        </div>
    );
}