"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { COLORS, cellKey, getLineCells } from "./constants";
import type { CellPos, FoundWordInternal } from "./types";
import { useWakeLock } from "./use-wake-lock";

interface GameGridProps {
  grid: string[][];
  words: string[];
  onFoundWordsChange: (objs: FoundWordInternal[]) => void;
  onAllFound: () => void;
  initialFoundWords?: FoundWordInternal[];
}

function shuffleColors(): number[] {
  const indexes = Array.from({ length: COLORS.length }, (_, i) => i);
  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  return indexes;
}


function removeAccents(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}

export function GameGrid({ grid, words, onFoundWordsChange, onAllFound, initialFoundWords = [] }: GameGridProps) {
  const initialRef = useRef(initialFoundWords);
  const [selecting, setSelecting] = useState<CellPos[]>([]);
  const [startCell, setStartCell] = useState<CellPos | null>(null);
  const [foundWordObjs, setFoundWordObjs] = useState<FoundWordInternal[]>(initialRef.current);
  const [flashWrong, setFlashWrong] = useState(false);
  const [justFoundKeys, setJustFoundKeys] = useState<Set<string>>(new Set());
  const [lastFound, setLastFound] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [colorOrder, setColorOrder] = useState<number[]>(() => shuffleColors());

  useWakeLock(true);
  const isDown = useRef(false);

  useEffect(() => {
    setSelecting([]);
    setStartCell(null);
    setFoundWordObjs(initialRef.current);
    setFlashWrong(false);
    setJustFoundKeys(new Set());
    setLastFound(null);
    setColorOrder(shuffleColors());
    isDown.current = false;
  }, [grid]);

  useEffect(() => {
    onFoundWordsChange(foundWordObjs);
  }, [foundWordObjs, onFoundWordsChange]);

  useEffect(() => {
    if (words.length > 0 && foundWordObjs.length === words.length) {
      const t = setTimeout(onAllFound, 800);
      return () => clearTimeout(t);
    }
  }, [foundWordObjs, words, onAllFound]);

  const foundCellMap = new Map<string, number>();
  foundWordObjs.forEach((fw) => {
    fw.cells.forEach((c) => foundCellMap.set(cellKey(c.row, c.col), fw.colorIndex));
  });

  const selectingSet = new Set(selecting.map((c) => cellKey(c.row, c.col)));

  const handlePointerDown = useCallback((row: number, col: number) => {
    isDown.current = true;
    setStartCell({ row, col });
    setSelecting([{ row, col }]);
  }, []);

  const handlePointerEnter = useCallback(
    (row: number, col: number) => {
      setHoveredKey(cellKey(row, col));
      if (!isDown.current || !startCell) return;
      const cells = getLineCells(startCell, { row, col });
      if (cells) setSelecting(cells);
    },
    [startCell]
  );

  const validateSelection = useCallback(() => {
    if (!isDown.current || selecting.length < 2) {
      isDown.current = false;
      setSelecting([]);
      setStartCell(null);
      return;
    }
    isDown.current = false;

    // Remove acentos das letras selecionadas antes de comparar
    const forward = selecting
      .map((c) => removeAccents(grid[c.row]?.[c.col] ?? ""))
      .join("");
    const backward = forward.split("").reverse().join("");

    const foundSet = new Set(foundWordObjs.map((fw) => fw.word));
    const matchedWord = words.find(
      (w) => !foundSet.has(w) && (w === forward || w === backward)
    );

    if (matchedWord) {
      const colorIndex = colorOrder[foundWordObjs.length % colorOrder.length];
      const newFoundObj: FoundWordInternal = {
        word: matchedWord,
        cells: [...selecting],
        colorIndex,
      };

      const newKeys = new Set(selecting.map((c) => cellKey(c.row, c.col)));
      setJustFoundKeys(newKeys);
      setTimeout(() => setJustFoundKeys(new Set()), 600);

      setFoundWordObjs((prev) => [...prev, newFoundObj]);
      setLastFound(matchedWord);
      setTimeout(() => setLastFound(null), 1800);
    } else {
      setFlashWrong(true);
      setTimeout(() => setFlashWrong(false), 500);
    }

    setSelecting([]);
    setStartCell(null);
  }, [selecting, grid, words, foundWordObjs, colorOrder]);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      const el = document.elementFromPoint(touch.clientX, touch.clientY);
      if (!el) return;
      const r = (el as HTMLElement).dataset.row;
      const c = (el as HTMLElement).dataset.col;
      if (r !== undefined && c !== undefined) {
        handlePointerEnter(parseInt(r), parseInt(c));
      }
    },
    [handlePointerEnter]
  );

  return (
    <div className="flex flex-col items-center w-full">
      
      <div
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 ${
          lastFound ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-500/40 whitespace-nowrap">
          <span className="text-base">✦</span>
          {lastFound} encontrada!
        </div>
      </div>

   
      <div
        className={`grid gap-[3px] select-none touch-none transition-all duration-200 ${
          flashWrong ? "opacity-30 scale-[0.98]" : "opacity-100 scale-100"
        }`}
        style={{
          gridTemplateColumns: `repeat(${grid[0]?.length ?? 15}, 1fr)`,
          width: "min(96vw, 560px)",
        }}
        onMouseLeave={() => {
          setHoveredKey(null);
          if (isDown.current) validateSelection();
        }}
        onMouseUp={validateSelection}
        onTouchEnd={validateSelection}
        onTouchMove={handleTouchMove}
      >
        {grid.map((row, r) =>
          row.map((letter, c) => {
            const key = cellKey(r, c);
            const isSelecting = selectingSet.has(key);
            const foundColorIdx = foundCellMap.get(key);
            const isFound = foundColorIdx !== undefined;
            const isJustFound = justFoundKeys.has(key);
            const isHovered = hoveredKey === key && !isDown.current;
            const color = isFound ? COLORS[foundColorIdx!] : null;

            return (
              <div
                key={key}
                data-row={r}
                data-col={c}
                onMouseDown={() => handlePointerDown(r, c)}
                onMouseEnter={() => handlePointerEnter(r, c)}
                onTouchStart={() => handlePointerDown(r, c)}
                className={`
                  relative flex items-center justify-center
                  aspect-square rounded-md
                  font-mono font-bold text-[clamp(0.6rem,1.8vw,0.85rem)]
                  cursor-pointer border transition-all duration-150
                  ${isFound
                    ? `${color!.cell} text-white border-transparent shadow-md ${color!.glow} ${isJustFound ? "scale-110 shadow-lg" : "scale-100"}`
                    : isSelecting
                    ? "bg-blue-500/30 border-blue-400/80 text-blue-200 scale-110 shadow-md shadow-blue-500/40"
                    : isHovered
                    ? "bg-white/10 border-white/20 text-white scale-105"
                    : "bg-white/[0.04] border-transparent text-white/50 hover:bg-white/10 hover:text-white hover:scale-105 hover:border-white/20"
                  }
                `}
                style={{
                  transition: isJustFound ? "all 0.1s ease" : "all 0.12s ease",
                }}
              >
                {isSelecting && !isFound && (
                  <span className="absolute inset-0 rounded-md bg-blue-400/20 animate-pulse" />
                )}
                <span className="relative z-10">{letter}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}