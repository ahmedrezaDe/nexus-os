"use client";
import React, { useEffect, useRef } from 'react';
import { useMachine } from '@xstate/react';
import { worldMachine } from '../../../state/worldMachine';
import { launchBayObjects } from '../../../data/launchBayObjects';
import { launchBayRegistry } from '../../../data/registry';
import { NexNotification } from '../../../ui/notifications/NexNotification';
import { InteractionShell } from '../../../ui/dialogue-box/InteractionShell';
import { Player } from '../../../entities/player/Player';
import { NexDaemon } from '../../../entities/nex/NexDaemon'; // RE-IMPORTED: Back to our clean component model
import { usePlayerMovement } from '../../../systems/navigation/usePlayerMovement';
import { NavigationLedger } from '../../../ui/hud/NavigationLedger';
import { districtRegistry } from '../../../data/districtRegistry';
import gsap from 'gsap';

export function LaunchBay({ onTransitionToArchive }: { onTransitionToArchive: () => void }) {
    const worldRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<HTMLDivElement>(null);
    const [state, send] = useMachine(worldMachine);
    const playerPos = usePlayerMovement();

    const introOverlayRef = useRef<HTMLDivElement>(null);
    const activeObjRef = useRef<HTMLDivElement>(null);

    // 2. Add the cinematic exit mask
    const fadeOverlayRef = useRef<HTMLDivElement>(null);

    const handleWorldClick = (e: React.MouseEvent) => {
        if (!state.matches('idle')) return;

        const rect = worldRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = e.clientX - rect.left - 20;
        const y = e.clientY - rect.top - 20;

        send({ type: 'WALK' });

        gsap.to(playerRef.current, {
            x: x,
            y: y,
            duration: 0.8,
            ease: "power1.out",
            onComplete: () => {
                send({ type: 'ARRIVED' });
            }
        });
    };

    // Initial load setup
    useEffect(() => {
        if (playerRef.current) {
            gsap.set(playerRef.current, { x: 80, y: 320 });
        }
        if (introOverlayRef.current) {
            gsap.to(introOverlayRef.current, { opacity: 0, duration: 1.5, ease: 'power2.out', delay: 0.2 });
        }

        setTimeout(() => {
            send({
                type: 'NEX_NOTIFY',
                message: "◈ SEC_VECTOR // LAUNCH BAY ACTIVE. Sector power grid: Nominal. Venture shipyard array initialized."
            });
        }, 800);
    }, [send]);

    const handleClose = () => {
        const closedId = state.context.payloadId;
        send({ type: 'CLOSE' });

        if (!closedId) return;

        send({ type: 'INDEX_OBJECT', id: closedId });

        // Calculate theoretical progress to inform NEX
        const updatedList = state.context.indexedObjects.includes(closedId)
            ? state.context.indexedObjects
            : [...state.context.indexedObjects, closedId];

        // SCALABLE DISCOVERY COUNT:
        const currentDiscoveries = activeDistrict.discoverables.filter(id =>
            updatedList.includes(id)
        ).length;

        let nexMessage = "";
        if (currentDiscoveries === activeDistrict.discoverables.length) {
            nexMessage = "◈ ALL VENTURES CACHED. Sector registry complete. Architectural loop validated.";
        } else if (closedId === "nexus-industrial-ship") {
            nexMessage = "◈ NEX: Industrial profile cached. Structural parameters mapped to system ledger.";
        } else if (closedId === "odyssey-interceptor") {
            nexMessage = "◈ NEX: Autonomous engine registry synchronized. Pipeline operations: STANDBY.";
        }

        setTimeout(() => {
            send({ type: 'NEX_NOTIFY', message: nexMessage });
        }, 400);
    };

    // Live state counter for the HUD prop
    // 3. Count the specific Launch Bay ships discovered for the HUD
    const activeDistrict = districtRegistry["launch-bay"];
    const launchBayDiscoveries = state.context.indexedObjects.filter(id =>
        state.context.indexedObjects.includes(id)
    ).length;
    const handleInteract = () => {
        if (!state.matches('idle')) return;

        if (!playerRef.current || !worldRef.current) return;

        // 1. Extract true physical bounding boxes from the browser, bypassing React/GSAP mismatches
        const playerRect = playerRef.current.getBoundingClientRect();
        const worldRect = worldRef.current.getBoundingClientRect();

        // 2. Calculate your exact local coordinates relative to the Launch Bay floor
        const playerLocalX = playerRect.left - worldRect.left;
        const playerLocalY = playerRect.top - worldRect.top;

        // 3. Find the exact center of your avatar token
        const playerCenterX = playerLocalX + (playerRect.width / 2);
        const playerCenterY = playerLocalY + (playerRect.height / 2);

        // 4. Sweep the room for ships
        const nearbyShip = launchBayObjects.find((ship) => {
            const shipCenterX = ship.position.x + ship.size.width / 2;
            const shipCenterY = ship.position.y + ship.size.height / 2;

            // Adjust distance threshold to accommodate different ship scales
            return Math.hypot(shipCenterX - playerCenterX, shipCenterY - playerCenterY) < 240;
        });

        if (nearbyShip) {
            // NEW: Intercept the interaction if it's the exit door
            if (nearbyShip.id === "launch-bay-exit-elevator") {
                const isUnlocked = launchBayDiscoveries >= 2;
                if (!isUnlocked) {
                    send({
                        type: 'NEX_NOTIFY',
                        message: `ACCESS DENIED. Sector registry incomplete. Required: [${launchBayDiscoveries}/2] ventures cached.`
                    });
                } else {
                    send({
                        type: 'NEX_NOTIFY',
                        message: "ARCHIVE PROTOCOL ACCEPTED. Routing to Knowledge Archive..."
                    });
                    if (fadeOverlayRef.current) {
                        gsap.timeline()
                            .to(fadeOverlayRef.current, {
                                opacity: 1,
                                duration: 1.2,
                                ease: "power2.inOut",
                                delay: 0.5,
                                onComplete: () => {
                                    // Trigger the cinematic conduit transition
                                    onTransitionToArchive();
                                }
                            });
                    }
                }
                return; // Stop execution so the text dialogue box doesn't attempt to open
            }
            send({
                type: 'INTERACT',
                payloadId: nearbyShip.payloadId,
                activeObjectId: nearbyShip.id
            });

            send({ type: 'FOCUS_COMPLETE' });

            setTimeout(() => {
                if (activeObjRef.current) {
                    gsap.to(activeObjRef.current, {
                        scale: 1.05,
                        boxShadow: `0 0 45px ${nearbyShip.id === 'odyssey-interceptor-object' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(6, 182, 212, 0.5)'}`,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                }
            }, 0);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'e') handleInteract();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [state, playerPos]);

    return (
        <div className="relative w-full min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden">
            {/* NEW: Global cinematic exit mask */}
            <div ref={fadeOverlayRef} className="absolute inset-0 bg-black opacity-0 pointer-events-none z-[200]" />

            {/* 4. MOUNT THE HUD LAYER HERE */}
            <NavigationLedger
                districtName={activeDistrict.name}
                discoveredCount={launchBayDiscoveries}
                totalCount={activeDistrict.discoverables.length}
                themeColor="cyan"
            />

            {state.context.nexMessage && (
                <NexNotification message={state.context.nexMessage} onClear={() => send({ type: 'CLEAR_NEX' })} />
            )}

            {state.matches('interacting') && state.context.payloadId && (
                <InteractionShell
                    payloadId={state.context.payloadId}
                    onClose={handleClose}
                    registrySource={launchBayRegistry}
                />
            )}

            {/* ... NEX Notification and InteractionShell ... */}

            <div ref={worldRef} onClick={handleWorldClick} className="relative w-[1200px] h-[700px] border border-zinc-800 bg-black/60 rounded cursor-crosshair">
                <NexDaemon />

                {/* UPDATED: Dynamic coloring for the exit elevator */}
                {launchBayObjects.map((obj) => {
                    const isExitDoor = obj.id === "launch-bay-exit-elevator";
                    const isUnlocked = launchBayDiscoveries >= 2;

                    let customColorClass = obj.color;
                    if (isExitDoor) {
                        customColorClass = isUnlocked
                            ? "bg-cyan-950 text-cyan-400 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse"
                            : "bg-red-950/10 text-red-700 border-red-900/40"; // Red when locked
                    }
                    return (
                        <div
                            key={obj.id}
                            ref={state.context.activeObjectId === obj.id ? activeObjRef : null}
                            className={`absolute flex flex-col items-center justify-center border font-mono text-center p-4 rounded transition-all ${customColorClass}`}
                            style={{
                                left: obj.position.x,
                                top: obj.position.y,
                                width: obj.size.width,
                                height: obj.size.height
                            }}
                        >
                            <span className="font-bold tracking-widest">{obj.label}</span>
                            {!isExitDoor && <span className="text-[10px] text-cyan-500/60 mt-2 block">[ STAND NEARBY AND PRESS E TO VIEW VENTURE PROFILE ]</span>}
                            {isExitDoor && <span className="text-[10px] text-zinc-500/60 mt-2 block">{isUnlocked ? "[ PRESS E TO PROCEED ]" : "[ SYNCHRONIZATION REQUIRED ]"}</span>}
                        </div>
                    );
                })}

                <Player ref={playerRef} position={playerPos} onInteract={handleInteract} />
            </div>
        </div>
    );
}