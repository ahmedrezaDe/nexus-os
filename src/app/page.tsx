"use client";

import { FounderGarage } from '../world/districts/founder-garage/FounderGarage';
import { useState } from 'react';
import { LaunchBay } from '../world/districts/launch-bay/LaunchBay';
import { KnowledgeArchive } from '../world/districts/archive/KnowledgeArchive';
import { DataConduit } from '../ui/cinematics/DataConduit';
import { FabricationLink } from '../ui/cinematics/FabricationLink'; // Add this import
import { Workshop } from '../world/districts/workshop/Workshop';     // Add this import

export default function NexusOS() {
  // District manager router state
  const [currentView, setCurrentView] = useState<'garage' | 'launch-bay' | 'conduit' | 'archive' | 'fabrication-link' | 'workshop'>('garage');

  return (
    // INJECTED: The CRT screen hardware framing wrapper
    <main className="crt-terminal-layer w-screen h-screen bg-black overflow-hidden flex items-center justify-center">
      {currentView === 'garage' && (
        <FounderGarage onTransitionToLaunchBay={() => setCurrentView('launch-bay')} />
      )}

      {currentView === 'launch-bay' && (
        <LaunchBay onTransitionToArchive={() => setCurrentView('conduit')} />
      )}

      {currentView === 'conduit' && (
        <DataConduit onComplete={() => setCurrentView('archive')} />
      )}

      {currentView === 'archive' && (
        <KnowledgeArchive onTransitionToWorkshop={() => setCurrentView('fabrication-link')} />
      )}

      {currentView === 'fabrication-link' && (
        <FabricationLink onComplete={() => setCurrentView('workshop')} />
      )}

      {currentView === 'workshop' && (
        <Workshop />
      )}
    </main>
  );
}
