"use client";

import { useEffect, useState } from "react";
import {
  useGame,
  GameGrid,
  Header,
  LoadingGrid,
  VictoryOverlay,
  WordList,
} from "../components/Word-Search";
import type { FoundWordInternal } from "../components/Word-Search";

export default function Home() {
  const { game, status, fetchGame, handleAllFound } = useGame();
  const [foundWordObjs, setFoundWordObjs] = useState<FoundWordInternal[]>([]);

  useEffect(() => {
    setFoundWordObjs([]);
  }, [game]);

  return (
    <>
      <style>{`
        @keyframes popIn {
          0%   { transform: scale(0.7); opacity: 0; }
          60%  { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div className="min-h-dvh flex flex-col" style={{ background: "#0d0f14" }}>
        <Header
          foundCount={foundWordObjs.length}
          totalCount={game?.words.length ?? 0}
          onNext={fetchGame}
          loading={status === "loading"}
        />

        <main className="flex-1 flex flex-col items-center gap-6 px-2 pb-10">
          {status === "error" && (
            <div className="flex flex-col items-center gap-4 mt-20 text-center px-4">
              <div className="text-5xl">⚠️</div>
              <p className="text-white/70 font-semibold text-lg">Backend offline</p>
              <p className="text-white/30 text-sm font-mono">
                Rode o servidor Go em{" "}
                <code className="text-blue-400">localhost:8080</code>
              </p>
              <button
                onClick={fetchGame}
                className="mt-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-xl transition-colors active:scale-95"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {status === "loading" && <LoadingGrid />}

          {(status === "playing" || status === "won") && game && (
            <>
              <GameGrid
                grid={game.grid}
                words={game.words}
                onFoundWordsChange={setFoundWordObjs}
                onAllFound={handleAllFound}
              />
              <div className="w-full max-w-lg px-3">
                <p className="text-[10px] text-white/20 font-mono text-center mb-3 tracking-[0.2em] uppercase">
                  Encontre estas palavras
                </p>
                <WordList words={game.words} foundWordObjs={foundWordObjs} />
              </div>
            </>
          )}
        </main>

        {status === "won" && <VictoryOverlay onNext={fetchGame} />}
      </div>
    </>
  );
}