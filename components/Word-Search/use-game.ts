"use client";

import { useCallback, useEffect, useState } from "react";
import type { GameData, GameStatus } from "./types";

export function useGame() {
  const [game, setGame] = useState<GameData | null>(null);
  const [status, setStatus] = useState<GameStatus>("idle");

  const fetchGame = useCallback(async () => {
    setStatus("loading");
    setGame(null);
    try {
      const res = await fetch("/api/game/new");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: GameData = await res.json();
      setGame(data);
      setStatus("playing");
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchGame();
  }, [fetchGame]);

  const handleAllFound = useCallback(() => setStatus("won"), []);

  return { game, status, fetchGame, handleAllFound };
}