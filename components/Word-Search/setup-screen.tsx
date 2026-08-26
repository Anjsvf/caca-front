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
    <div
      className="min-h-dvh flex flex-col items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "#0a0c10" }}
    >
     
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Brilho central */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
        }}
      />

     
      <div className="text-center mb-12 relative z-10">
     
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {["C","A","Ç","A","-","P","A","L","A","V","R","A","S"].map((l, i) => (
            <div
              key={i}
              className="w-7 h-7 flex items-center justify-center rounded-md bg-white/5 border border-white/10 text-white/60 text-xs font-mono font-bold"
              style={{
                animationDelay: `${i * 50}ms`,
                backgroundColor: l === "-" ? "transparent" : undefined,
                borderColor: l === "-" ? "transparent" : undefined,
              }}
            >
              {l === "-" ? <span className="w-3 h-px bg-white/20 block" /> : l}
            </div>
          ))}
        </div>

        <h1 className="text-5xl font-bold text-white tracking-tight mb-3 leading-none">
          Caça-Palavras
        </h1>
        <p className="text-white/25 font-mono text-xs tracking-[0.3em] uppercase">
          infinito · português
        </p>
      </div>

    
      <div className="w-full max-w-sm relative z-10 flex flex-col gap-3">

       
        <div className="grid grid-cols-2 gap-2">
        
          <button
            onClick={() => setMode("free")}
            className={`relative flex flex-col items-start gap-3 p-5 rounded-2xl border transition-all duration-200 overflow-hidden text-left ${
              mode === "free"
                ? "bg-blue-500/10 border-blue-500/40"
                : "bg-white/[0.03] border-white/8 hover:border-white/15 hover:bg-white/[0.05]"
            }`}
          >
            {mode === "free" && (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
            )}

         
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              mode === "free" ? "bg-blue-500/20" : "bg-white/5"
            }`}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2C8 2 3 5 3 9a5 5 0 0010 0C13 5 8 2 8 2z"
                  stroke={mode === "free" ? "#60a5fa" : "rgba(255,255,255,0.3)"}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 6v4M6 9l2 2 2-2"
                  stroke={mode === "free" ? "#60a5fa" : "rgba(255,255,255,0.3)"}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className={`font-bold text-sm mb-0.5 ${mode === "free" ? "text-white" : "text-white/50"}`}>
                Free
              </p>
              <p className={`text-[10px] leading-tight ${mode === "free" ? "text-blue-300/70" : "text-white/25"}`}>
                Sem pressão, jogue no seu ritmo
              </p>
            </div>

            {mode === "free" && (
              <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-blue-400" />
            )}
          </button>

          {/* Competitivo */}
          <button
            onClick={() => setMode("competitive")}
            className={`relative flex flex-col items-start gap-3 p-5 rounded-2xl border transition-all duration-200 overflow-hidden text-left ${
              mode === "competitive"
                ? "bg-rose-500/10 border-rose-500/40"
                : "bg-white/[0.03] border-white/8 hover:border-white/15 hover:bg-white/[0.05]"
            }`}
          >
            {mode === "competitive" && (
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent pointer-events-none" />
            )}

            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              mode === "competitive" ? "bg-rose-500/20" : "bg-white/5"
            }`}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8" cy="8" r="5.5"
                  stroke={mode === "competitive" ? "#fb7185" : "rgba(255,255,255,0.3)"}
                  strokeWidth="1.2"
                />
                <path
                  d="M8 5v3.5l2 1.5"
                  stroke={mode === "competitive" ? "#fb7185" : "rgba(255,255,255,0.3)"}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className={`font-bold text-sm mb-0.5 ${mode === "competitive" ? "text-white" : "text-white/50"}`}>
                Competitivo
              </p>
              <p className={`text-[10px] leading-tight ${mode === "competitive" ? "text-rose-300/70" : "text-white/25"}`}>
                Contra o relógio
              </p>
            </div>

            {mode === "competitive" && (
              <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-rose-400" />
            )}
          </button>
        </div>

      
        {mode === "competitive" && (
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 flex flex-col gap-3">
            <p className="text-white/30 text-[10px] font-mono uppercase tracking-[0.2em]">
              Tempo limite
            </p>

            <div className="grid grid-cols-4 gap-1.5">
              {PRESET_TIMES.map((p) => (
                <button
                  key={p.seconds}
                  onClick={() => {
                    setSelectedPreset(p.seconds);
                    setCustomMinutes("");
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition-all duration-150 border ${
                    selectedPreset === p.seconds && customMinutes === ""
                      ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
                      : "bg-white/[0.03] border-white/8 text-white/30 hover:text-white/60 hover:border-white/20"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all ${
              customMinutes !== ""
                ? "border-rose-500/50 bg-rose-500/8"
                : "border-white/8 bg-white/[0.02]"
            }`}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="shrink-0 opacity-30">
                <circle cx="8" cy="8" r="5.5" stroke="white" strokeWidth="1.2" />
                <path d="M8 5v3.5l2 1.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input
                type="number"
                min={1}
                max={120}
                placeholder="Personalizado..."
                value={customMinutes}
                onChange={(e) => {
                  setCustomMinutes(e.target.value);
                  setSelectedPreset(null);
                }}
                className="flex-1 bg-transparent text-white text-xs outline-none placeholder:text-white/20 font-mono"
              />
              <span className="text-white/20 text-xs font-mono shrink-0">min</span>
            </div>
          </div>
        )}

        {/* Botão iniciar */}
        <button
          onClick={handleStart}
          disabled={!canStart}
          className={`w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all duration-200 active:scale-[0.98] disabled:opacity-20 disabled:cursor-not-allowed relative overflow-hidden ${
            mode === "free"
              ? "bg-blue-500 hover:bg-blue-400 text-white"
              : "bg-rose-500 hover:bg-rose-400 text-white"
          }`}
        >
          <span className="relative z-10">
            {mode === "free" ? "Começar a jogar" : "Iniciar desafio"}
          </span>
       
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 pointer-events-none" />
        </button>

     
        <p className="text-center text-white/15 text-[10px] font-mono pt-1">
          palavras em português · grid 15×15
        </p>
      </div>
    </div>
  );
}