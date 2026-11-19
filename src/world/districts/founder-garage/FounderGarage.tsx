'use client';
import React from 'react';
import { gsap } from 'gsap';
import { useState, useEffect, useRef } from 'react';
import { useMachine } from '@xstate/react';
import { worldMachine } from '../../../state/worldMachine';
import { Player } from '../../../entities/player/Player';
import { InteractableObject } from '../../../entities/objects/InteractableObject';
import { garageObjects, GameObject } from '../../../data/objects';
import { usePlayerMovement } from '../../../systems/navigation/usePlayerMovement';
import { InteractionShell } from '../../../ui/dialogue-box/InteractionShell';
import { NexDaemon } from '../../../entities/nex/NexDaemon'; 
import { NexNotification } from '../../../ui/notifications/NexNotification';
import { NavigationLedger } from '../../../ui/hud/NavigationLedger';
import { districtRegistry } from '../../../data/districtRegistry';

export function FounderGarage({ onTransitionToLaunchBay }: { onTransitionToLaunchBay: () => void }) {
  const worldRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const playerPos = usePlayerMovement();
  const [state, send] = useMachine(worldMachine);
  const activeObjRef = useRef<HTMLDivElement>(null);
  const fadeOverlayRef = React.useRef<HTMLDivElement>(null);
  const activeDistrict = districtRegistry["founder-garage"];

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

  const handleInteract = () => {
    if (!state.matches('idle')) return;

    const playerCenterX = playerPos.x + 20;
    const playerCenterY = playerPos.y + 20;

    const nearbyObject = garageObjects.find((obj) => {
      const objCenterX = obj.position.x + obj.size.width / 2;
      const objCenterY = obj.position.y + obj.size.height / 2;
      return Math.hypot(objCenterX - playerCenterX, objCenterY - playerCenterY) < 120;
    });

    if (nearbyObject) {
      if (nearbyObject.id === "garage-exit-hatch") {
        const currentProgress = state.context.indexedObjects.length;

        if (currentProgress < 3) {
          send({
            type: 'NEX_NOTIFY',
            message: `ACCESS DENIED. Founder profile incomplete. Full synchronization required: [${currentProgress}/3] archives logged.`
          });
        } else {
          send({
            type: 'NEX_NOTIFY',
            message: "INITIALIZATION VECTOR CLEARED. Launch Bay access authorized. Proceeding through terminal gate..."
          });

          if (fadeOverlayRef.current) {
            gsap.timeline()
              .to(fadeOverlayRef.current, {
                opacity: 1,
                duration: 1.2,
                ease: "power2.inOut",
                delay: 0.5,
                onComplete: () => {
                  console.log("District Shift: Triggering route to Command Launch Bay.");
                  onTransitionToLaunchBay();
                }
              });
          }
        }
        return;
      }

      send({
        type: 'INTERACT',
        payloadId: nearbyObject.payloadId,
        activeObjectId: nearbyObject.id
      });

      setTimeout(() => {
        if (activeObjRef.current) {
          gsap.to(activeObjRef.current, {
            scale: 1.05,
            boxShadow: "0 0 30px rgba(74, 222, 128, 0.4)",
            duration: 0.4,
            ease: "power2.out",
            onComplete: () => {
              setTimeout(() => {
                send({ type: 'FOCUS_COMPLETE' });
              }, 200);
            }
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

    const updatedList = state.context.indexedObjects.includes(closedId)
      ? state.context.indexedObjects
      : [...state.context.indexedObjects, closedId];

    const currentDiscoveries = activeDistrict.discoverables.filter(id => 
        updatedList.includes(id)
    ).length;

    let nexMessage = "";

    if (currentDiscoveries === activeDistrict.discoverables.length) {
      nexMessage = "◈ CRITICAL METRICS MET. Founder profile fully validated. Launch Bay door manual override: GRANTED.";
    } else {
      if (closedId === "founder-log-001") {
        nexMessage = `Founder archive indexed. Personal narrative loaded. Profile completion: [${currentDiscoveries}/3]`;
      } else if (closedId === "mission-board-data") {
        nexMessage = `Objective registry synchronized. Active subroutines online. Profile completion: [${currentDiscoveries}/3]`;
      } else if (closedId === "broken-maintenance-bot") {
        nexMessage = `Environmental diagnostics complete. Unit 7-B mapped. Profile completion: [${currentDiscoveries}/3]`;
      }
    }

    if (nexMessage) {
      setTimeout(() => {
        send({ type: 'NEX_NOTIFY', message: nexMessage });
      }, 400);
    }
  };

  const garageDiscoveries = activeDistrict.discoverables.filter(id => 
    state.context.indexedObjects.includes(id)
  ).length;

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
    <div className="relative w-full min-h-screen flex items-center justify-center bg-black">

      {/* GLOBAL CINEMATIC TRANSITION MASK */}
      <div
        ref={fadeOverlayRef}
        className="absolute inset-0 bg-black opacity-0 pointer-events-none z-[200]"
      />

      {/* FIXED: Mounted the fully dynamic Navigation Ledger into the viewport wrapper */}
      <NavigationLedger 
          districtName={activeDistrict.name}
          discoveredCount={garageDiscoveries}
          totalCount={activeDistrict.discoverables.length}
          themeColor="green"
      />

      {/* NEX NOTIFICATIONS LAYER */}
      {state.context.nexMessage && (
        <NexNotification
          message={state.context.nexMessage}
          onClear={() => send({ type: 'CLEAR_NEX' })}
        />
      )}

      {state.matches('interacting') && state.context.payloadId && (
        <InteractionShell
          payloadId={state.context.payloadId}
          onClose={handleClose}
        />
      )}

      <div
        ref={worldRef}
        onClick={handleWorldClick}
        className="relative w-[1000px] h-[600px] bg-zinc-950 border border-zinc-800 overflow-hidden cursor-crosshair"
      >
        {/* THE DIMMING OVERLAY */}
        <div
          className={`absolute inset-0 bg-black pointer-events-none transition-opacity duration-500 z-40 ${state.matches('focusing') || state.matches('interacting') ? 'opacity-60' : 'opacity-0'
            }`}
        />

        <NexDaemon />

        {garageObjects.map((obj) => {
          const isExitDoor = obj.id === "garage-exit-hatch";
          const isUnlocked = state.context.indexedObjects.length >= 3;

          let customColorClass = obj.color;
          if (isExitDoor) {
            customColorClass = isUnlocked
              ? "bg-cyan-950 text-cyan-400 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse"
              : "bg-red-950/20 text-red-700 border-red-900/50";
          }
          return (
            <InteractableObject
              key={obj.id}
              data={{
                ...obj,
                color: customColorClass
              }}
              isFocused={state.context.activeObjectId === obj.id}
              ref={state.context.activeObjectId === obj.id ? activeObjRef : null}
            />
          );
        })}
        <Player ref={playerRef} position={playerPos} onInteract={handleInteract} />
      </div>
    </div>
  );
}