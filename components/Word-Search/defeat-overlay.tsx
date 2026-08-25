"use client";

interface DefeatOverlayProps {
  onTryAgain: () => void;
  onGoSetup: () => void;
  foundCount: number;
  totalCount: number;
}

export function DefeatOverlay({ onTryAgain, onGoSetup, foundCount, totalCount }: DefeatOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div
        className="bg-[#13161e] border border-white/10 rounded-3xl p-10 text-center max-w-sm mx-4 shadow-2xl"
        style={{ animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}
      >
        <div className="text-6xl mb-5">⏰</div>
        <h2 className="font-bold text-white text-3xl mb-2 tracking-tight">
          Tempo esgotado!
        </h2>
        <p className="text-white/50 text-sm mb-2">
          Você encontrou{" "}
          <span className="text-white font-bold">{foundCount}</span> de{" "}
          <span className="text-white font-bold">{totalCount}</span> palavras.
        </p>

      
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-8 mt-4">
          <div
            className="h-full bg-rose-500 rounded-full transition-all"
            style={{ width: `${(foundCount / totalCount) * 100}%` }}
          />
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={onTryAgain}
            className="w-full py-3.5 px-6 bg-rose-500 hover:bg-rose-400 active:scale-95 text-white font-bold rounded-2xl transition-all duration-150 shadow-lg shadow-rose-500/30"
          >
            Tentar novamente ⚡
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