"use client";

import { useState } from "react";
import {
  useGame,
  GameGrid,
  Header,
  LoadingGrid,
  VictoryOverlay,
  WordList,
} from "../components/Word-Search";
import type { FoundWordInternal, GameMode } from "../components/Word-Search";
import { SetupScreen } from "../components/Word-Search/setup-screen";
import { DefeatOverlay } from "../components/Word-Search/defeat-overlay";

export default function Home() {
  const {
    game,
    status,
    mode,
    elapsedSeconds,
    remainingSeconds,
    timeLimitSeconds,
    foundWordObjs,
    setFoundWordObjs,
    fetchGame,
    handleAllFound,
    goToSetup,
  } = useGame();

  function handleStart(newMode: GameMode, limit: number | null) {
    fetchGame(newMode, limit);
  }

  return (
    <>
      <style>{`
        @keyframes popIn {
          0%   { transform: scale(0.7); opacity: 0; }
          60%  { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {status === "setup" && <SetupScreen onStart={handleStart} />}

      {status !== "setup" && (
        <div className="min-h-dvh flex flex-col" style={{ background: "#0d0f14" }}>
          <Header
            foundCount={foundWordObjs.length}
            totalCount={game?.words.length ?? 0}
            onNext={() => fetchGame(mode, timeLimitSeconds)}
            onGoSetup={goToSetup}
            loading={status === "loading"}
            mode={mode}
            elapsedSeconds={elapsedSeconds}
            remainingSeconds={remainingSeconds}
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
                  onClick={() => fetchGame(mode, timeLimitSeconds)}
                  className="mt-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-xl transition-colors active:scale-95"
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {status === "loading" && <LoadingGrid />}

            {(status === "playing" || status === "won" || status === "lost") && game && (
              <div className="flex flex-col lg:flex-row items-start justify-center gap-6 w-full max-w-5xl px-2">

                {/* Grid */}
                <div className="flex-shrink-0 w-full flex justify-center">
                  <GameGrid
                    grid={game.grid}
                    words={game.words}
                    onFoundWordsChange={setFoundWordObjs}
                    onAllFound={handleAllFound}
                    initialFoundWords={foundWordObjs}
                  />
                </div>

             
                <div className="w-full lg:w-52 lg:sticky lg:top-6 px-3 lg:px-0 lg:pt-1">
                  <p className="text-[10px] text-white/20 font-mono text-center lg:text-left mb-3 tracking-[0.2em] uppercase">
                    Encontre estas palavras
                  </p>
                  <WordList words={game.words}
                   words_display={game.words_display}
                   foundWordObjs={foundWordObjs} />
                </div>

              </div>
            )}

          </main>

          {status === "won" && (
            <VictoryOverlay
              onNext={() => fetchGame(mode, timeLimitSeconds)}
              onGoSetup={goToSetup}
              elapsedSeconds={elapsedSeconds}
              mode={mode}
            />
          )}

          {status === "lost" && (
            <DefeatOverlay
              onTryAgain={() => fetchGame(mode, timeLimitSeconds)}
              onGoSetup={goToSetup}
              foundCount={foundWordObjs.length}
              totalCount={game?.words.length ?? 0}
            />
          )}
        </div>
      )}
    </>
  );
}