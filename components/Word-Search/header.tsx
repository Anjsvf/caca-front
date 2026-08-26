"use client";

import type { GameMode } from "./types";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

interface HeaderProps {
  foundCount: number;
  totalCount: number;
  onNext: () => void;
  onGoSetup: () => void;
  loading: boolean;
  mode: GameMode;
  elapsedSeconds: number;
  remainingSeconds: number | null;
}

export function Header({
  foundCount, totalCount, onNext, onGoSetup,
  loading, mode, elapsedSeconds, remainingSeconds,
}: HeaderProps) {
  const progress = totalCount > 0 ? (foundCount / totalCount) * 100 : 0;
  const isUrgent = remainingSeconds !== null && remainingSeconds <= 60;
  const isCompetitive = mode === "competitive";

  return (
    <header className="w-full max-w-5xl mx-auto px-4 pt-4 pb-3">
      <div className="flex items-center gap-3">

      
        <div className="flex flex-col min-w-0">
          <h1 className="font-bold text-white text-base leading-none tracking-tight">
            Caça-Palavras
          </h1>
          <button
            onClick={onGoSetup}
            className={`flex items-center gap-1 mt-1 transition-colors group w-fit ${
              isCompetitive ? "text-rose-400/60 hover:text-rose-300" : "text-white/25 hover:text-white/50"
            }`}
          >
          
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              isCompetitive ? "bg-rose-400" : "bg-blue-400"
            }`} />
            <span className="text-[10px] font-mono">
              {isCompetitive ? "competitivo" : "free"} · trocar
            </span>
          </button>
        </div>

        {/* Timer */}
        <div className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono font-bold text-base tabular-nums
          transition-all duration-300
          ${remainingSeconds !== null
            ? isUrgent
              ? "text-rose-400 border-rose-500/30 bg-rose-500/10 animate-pulse"
              : "text-white/80 border-white/10 bg-white/[0.04]"
            : "text-white/35 border-white/8 bg-white/[0.02]"
          }
        `}>
         
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0 opacity-60">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {remainingSeconds !== null
            ? formatTime(remainingSeconds)
            : formatTime(elapsedSeconds)
          }
        </div>

      
        <div className="flex-1 max-w-[160px]">
          <div className="flex justify-between text-[10px] text-white/25 mb-1.5 font-mono">
            <span>encontradas</span>
            <span className={`font-bold ${foundCount > 0 ? "text-white/60" : "text-white/25"}`}>
              {foundCount}/{totalCount}
            </span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isCompetitive && isUrgent ? "bg-rose-500" : "bg-blue-500"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

       
        <button
          onClick={onNext}
          disabled={loading}
          className={`
            flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium
            transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95
            bg-white/[0.04] hover:bg-white/8 border-white/8 hover:border-white/20 text-white/50 hover:text-white
          `}
        >
          {loading ? (
           
            <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.2" />
              <path d="M8 2a6 6 0 016 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
          
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
              <path
                d="M13.5 8A5.5 5.5 0 112.5 5.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M2.5 2.5v3h3"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {loading ? "Gerando..." : "Novo jogo"}
        </button>

      </div>

     
      <div className="mt-3 h-px bg-white/[0.05]" />
    </header>
  );
}