import React, { useState, useEffect } from 'react';
import { ContentRegistry } from '../../data/registry';
import { useTypewriter } from '../../systems/dialogue/useTypewriter';

// 1. Explicitly type our props parameter configuration block
interface InteractionShellProps {
  payloadId: string;
  onClose: () => void;
  registrySource?: any; // Added to catch dynamic district datasets
}

export function InteractionShell({ payloadId, onClose, registrySource }: InteractionShellProps) {
  
  // 2. Fall back cleanly to the primary content map if no local source is explicitly passed
  const activeRegistry = registrySource || ContentRegistry;
  const content = activeRegistry[payloadId];
  
  const [page, setPage] = useState(0);

  // 3. Extended the normalization mapping tree to parse 'venture' type pages array
  const textArray = content?.type === 'log' || content?.type === 'venture'
    ? content.pages?.map((p: any) => p.text) || []
    : content?.type === 'npc' 
    ? content.dialogue?.map((d: any) => d.text) || []
    : [];

  const currentSpeaker = content?.type === 'npc' ? content.dialogue?.[page]?.speaker : null;

  // Pass the current page's text into our hook
  const { displayedText, isFinished, skip } = useTypewriter(textArray[page] || '', 20); // 20ms speed

  // Spacebar binding for RPG flow (Skip -> Next -> Close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!isFinished) {
          skip();
        } else if (page < textArray.length - 1) {
          setPage(p => p + 1);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFinished, page, textArray.length, skip, onClose]);

  if (!content) return null;

  const handleBoxClick = () => {
    if (!isFinished) skip();
  };

  return (
    <div className="absolute z-[100] top-10 left-1/2 -translate-x-1/2 w-[500px] shadow-2xl">
        
      {/* HEADER SECTION */}
      <div className="bg-zinc-800 border-t border-l border-r border-zinc-500 px-4 py-2 flex justify-between items-center">
          
        {/* UPDATED: Injected text-glow-green and chromatic-text utilities */}
        <h2 className="text-lg font-bold text-green-400 text-glow-green chromatic-text tracking-wide">
          {content.title}
        </h2>
          
        <span className="text-xs text-zinc-400 font-mono">
          PAGE {page + 1}/{textArray.length}
        </span>
      </div>

      {/* BODY - Click anywhere to skip typing */}
      <div 
        onClick={handleBoxClick}
        className="bg-zinc-900 border border-zinc-500 p-6 min-h-[160px] cursor-pointer"
      >
        {/* Step 7: NEX / Speaker Preparation */}
        {currentSpeaker && (
          <div className="mb-2 font-bold text-white flex items-center gap-2">
            <span>[{currentSpeaker}]</span>
          </div>
        )}
        
        <p className="text-zinc-300 leading-relaxed min-h-[80px] whitespace-pre-wrap">
          {displayedText}
          {!isFinished && <span className="animate-pulse">_</span>}
        </p>
      </div>

      {/* FOOTER / CONTROLS */}
      <div className="flex gap-2 mt-2">
        <button 
          disabled={page === 0}
          onClick={() => setPage(p => p - 1)} 
          className="flex-1 bg-zinc-800 py-2 hover:bg-zinc-700 disabled:opacity-50 text-sm font-bold border border-zinc-600"
        >
          [BACK]
        </button>
        
        {page < textArray.length - 1 ? (
          <button 
            disabled={!isFinished}
            onClick={() => setPage(p => p + 1)} 
            className="flex-1 bg-zinc-800 py-2 hover:bg-zinc-700 disabled:opacity-50 text-sm font-bold border border-zinc-600"
          >
            [NEXT]
          </button>
        ) : (
          <button 
            disabled={!isFinished}
            onClick={onClose} 
            className="flex-1 bg-green-900 py-2 hover:bg-green-800 disabled:opacity-50 text-sm font-bold border border-green-700 text-white"
          >
            [CLOSE CONNECTION]
          </button>
        )}
      </div>
    </div>
  );
}