"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GameData, GameMode, GameStatus, FoundWordInternal, SavedState } from "./types";

const STORAGE_KEY = "cacapalavras_state";

function loadSaved(): SavedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedState;
  } catch {
    return null;
  }
}

function clearSaved() {
  localStorage.removeItem(STORAGE_KEY);
}

export function useGame() {
  const [game, setGame] = useState<GameData | null>(null);
  const [status, setStatus] = useState<GameStatus>("setup");
  const [mode, setMode] = useState<GameMode>("free");
  const [timeLimitSeconds, setTimeLimitSeconds] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [foundWordObjs, setFoundWordObjs] = useState<FoundWordInternal[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);


  useEffect(() => {
    if (!game || status !== "playing") return;
    const state: SavedState = {
      gameId: game.game_id,
      game,
      foundWords: foundWordObjs,
      elapsedSeconds,
      mode,
      timeLimitSeconds,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [game, foundWordObjs, elapsedSeconds, mode, timeLimitSeconds, status]);


  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);


  useEffect(() => {
    if (mode !== "competitive" || !timeLimitSeconds || status !== "playing") return;
    if (elapsedSeconds >= timeLimitSeconds) {
      stopTimer();
      setStatus("lost");
      clearSaved();
    }
  }, [elapsedSeconds, timeLimitSeconds, mode, status, stopTimer]);


  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

 
  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      setGame(saved.game);
      setFoundWordObjs(saved.foundWords);
      setElapsedSeconds(saved.elapsedSeconds);
      setMode(saved.mode);
      setTimeLimitSeconds(saved.timeLimitSeconds);
      setStatus("playing");
      startTimer();
    }
  }, [startTimer]);


  const fetchGame = useCallback(
    async (newMode: GameMode, newLimit: number | null) => {
      stopTimer();
      setStatus("loading");
      setGame(null);
      setFoundWordObjs([]);
      setElapsedSeconds(0);
      setMode(newMode);
      setTimeLimitSeconds(newLimit);
      clearSaved();
      try {
        const res = await fetch("/api/game/new");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: GameData = await res.json();
        setGame(data);
        setStatus("playing");
        startTimer();
      } catch (e) {
        console.error(e);
        setStatus("error");
      }
    },
    [startTimer, stopTimer]
  );


  const handleAllFound = useCallback(() => {
    stopTimer();
    setStatus("won");
    clearSaved();
  }, [stopTimer]);


  const goToSetup = useCallback(() => {
    stopTimer();
    clearSaved();
    setGame(null);
    setFoundWordObjs([]);
    setElapsedSeconds(0);
    setStatus("setup");
  }, [stopTimer]);


  const remainingSeconds =
    mode === "competitive" && timeLimitSeconds !== null
      ? Math.max(0, timeLimitSeconds - elapsedSeconds)
      : null;

  return {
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
  };
}