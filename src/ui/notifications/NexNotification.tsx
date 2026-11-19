import { useEffect } from 'react';

export function NexNotification({ message, onClear }: { message: string, onClear: () => void }) {
  // Auto-dismiss after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClear();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClear]);

  return (
    <div className="absolute bottom-10 right-10 z-[110] bg-zinc-900 border border-cyan-500/30 p-4 w-[300px] shadow-[0_0_15px_rgba(0,255,255,0.1)] flex gap-4 items-start animate-[fade-in_0.3s_ease-out]">
      <div className="text-cyan-400 mt-1 animate-pulse">◈</div>
      <div>
        <div className="text-xs text-cyan-500/70 font-bold mb-1 tracking-widest">NEX</div>
        <p className="text-sm text-zinc-300">{message}</p>
      </div>
    </div>
  );
}