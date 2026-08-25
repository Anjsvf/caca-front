"use client";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

interface VictoryOverlayProps {
  onNext: () => void;
  onGoSetup: () => void;
  elapsedSeconds: number;
  mode: string;
}

export function VictoryOverlay({ onNext, onGoSetup, elapsedSeconds, mode }: VictoryOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div
        className="bg-[#13161e] border border-white/10 rounded-3xl p-10 text-center max-w-sm mx-4 shadow-2xl"
        style={{ animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}
      >
        <div className="text-6xl mb-5">🎉</div>
        <h2 className="font-bold text-white text-3xl mb-2 tracking-tight">
          Parabéns!
        </h2>
        <p className="text-white/50 text-sm mb-1">
          Você encontrou todas as palavras!
        </p>
        <p className="text-white/30 text-xs font-mono mb-8">
          Tempo: <span className="text-white/60 font-bold">{formatTime(elapsedSeconds)}</span>
          {mode === "competitive" && " ⚡"}
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onNext}
            className="w-full py-3.5 px-6 bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-bold rounded-2xl transition-all duration-150 shadow-lg shadow-blue-500/30"
          >
            Próxima Rodada →
          </button>
          <button
            onClick={onGoSetup}
            className="w-full py-3 px-6 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white font-medium rounded-2xl transition-all duration-150"
          >
            Mudar modo de jogo
          </button>
        </div>
      </div>
    </div>
  );
}