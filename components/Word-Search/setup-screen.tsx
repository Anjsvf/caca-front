"use client";

import { useState } from "react";
import type { GameMode } from "./types";

interface SetupScreenProps {
  onStart: (mode: GameMode, timeLimitSeconds: number | null) => void;
}

const PRESET_TIMES = [
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
  { label: "15 min", seconds: 900 },
  { label: "30 min", seconds: 1800 },
];

export function SetupScreen({ onStart }: SetupScreenProps) {
  const [mode, setMode] = useState<GameMode>("free");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customMinutes, setCustomMinutes] = useState("");

  function handleStart() {
    if (mode === "free") {
      onStart("free", null);
      return;
    }
    
    const limit =
      customMinutes !== ""
        ? parseInt(customMinutes) * 60
        : selectedPreset;
    if (!limit || limit <= 0) return;
    onStart("competitive", limit);
  }

  const canStart =
    mode === "free" ||
    selectedPreset !== null ||
    (customMinutes !== "" && parseInt(customMinutes) > 0);

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4"
      style={{ background: "#0d0f14" }}>

     
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">
          Caça-Palavras
        </h1>
        <p className="text-white/30 font-mono text-sm">infinito · português</p>
      </div>

  
      <div className="w-full max-w-sm bg-white/[0.04] border border-white/10 rounded-3xl p-6 flex flex-col gap-6">

     
        <div>
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-3">
            Modo de jogo
          </p>
          <div className="grid grid-cols-2 gap-2">
          
            <button
              onClick={() => setMode("free")}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 ${
                mode === "free"
                  ? "bg-blue-500/20 border-blue-500/60 text-white"
                  : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              <span className="text-2xl">🕊️</span>
              <span className="font-bold text-sm">Free</span>
              <span className="text-[10px] text-center opacity-60 leading-tight">
                Sem limite de tempo
              </span>
            </button>

            {/* Competitivo */}
            <button
              onClick={() => setMode("competitive")}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 ${
                mode === "competitive"
                  ? "bg-rose-500/20 border-rose-500/60 text-white"
                  : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              <span className="text-2xl">⚡</span>
              <span className="font-bold text-sm">Competitivo</span>
              <span className="text-[10px] text-center opacity-60 leading-tight">
                Contra o relógio
              </span>
            </button>
          </div>
        </div>

      
        {mode === "competitive" && (
          <div className="flex flex-col gap-3">
            <p className="text-white/40 text-xs font-mono uppercase tracking-widest">
              Tempo limite
            </p>

            {/* Presets */}
            <div className="grid grid-cols-4 gap-2">
              {PRESET_TIMES.map((p) => (
                <button
                  key={p.seconds}
                  onClick={() => {
                    setSelectedPreset(p.seconds);
                    setCustomMinutes("");
                  }}
                  className={`py-2 rounded-xl border text-xs font-bold transition-all duration-150 ${
                    selectedPreset === p.seconds && customMinutes === ""
                      ? "bg-rose-500/30 border-rose-500/60 text-rose-300"
                      : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className={`flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all ${
                customMinutes !== ""
                  ? "border-rose-500/60 bg-rose-500/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}>
                <input
                  type="number"
                  min={1}
                  max={120}
                  placeholder="Minutos personalizados..."
                  value={customMinutes}
                  onChange={(e) => {
                    setCustomMinutes(e.target.value);
                    setSelectedPreset(null);
                  }}
                  className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/20 font-mono"
                />
                <span className="text-white/30 text-xs font-mono">min</span>
              </div>
            </div>
          </div>
        )}

       
        <button
          onClick={handleStart}
          disabled={!canStart}
          className={`w-full py-3.5 rounded-2xl font-bold text-base transition-all duration-200 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed ${
            mode === "free"
              ? "bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/30"
              : "bg-rose-500 hover:bg-rose-400 text-white shadow-lg shadow-rose-500/30"
          }`}
        >
          {mode === "free" ? "Jogar 🕊️" : "Iniciar Desafio ⚡"}
        </button>
      </div>
    </div>
  );
}