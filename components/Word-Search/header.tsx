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

  return (
    <header className="w-full max-w-2xl mx-auto px-4 pt-5 pb-4">
      <div className="flex items-center justify-between gap-3">

        {/* Logo + modo */}
        <div>
          <h1 className="font-bold text-white text-lg leading-none tracking-tight">
            Caça-Palavras
          </h1>
          <button
            onClick={onGoSetup}
            className={`text-[10px] mt-0.5 font-mono transition-colors hover:text-white/60 ${
              mode === "competitive" ? "text-rose-400/70" : "text-white/30"
            }`}
          >
            {mode === "competitive" ? "⚡ competitivo" : "🕊️ free"} · trocar
          </button>
        </div>

        {/* Timer */}
        <div className={`font-mono font-bold text-lg tabular-nums transition-colors ${
          remainingSeconds !== null
            ? isUrgent
              ? "text-rose-400 animate-pulse"
              : "text-white/80"
            : "text-white/40"
        }`}>
          {remainingSeconds !== null
            ? formatTime(remainingSeconds)
            : formatTime(elapsedSeconds)
          }
        </div>

        {/* Progresso */}
        <div className="flex-1 max-w-[140px]">
          <div className="flex justify-between text-[10px] text-white/30 mb-1 font-mono">
            <span>palavras</span>
            <span className="text-white/60 font-semibold">{foundCount}/{totalCount}</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Nova rodada */}
        <button
          onClick={onNext}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 text-white/70 hover:text-white text-xs font-medium rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        >
          {loading ? (
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          {loading ? "..." : "Novo"}
        </button>
      </div>
    </header>
  );
}