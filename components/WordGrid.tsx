// "use client";

// import React, { useCallback, useEffect, useRef, useState } from "react";

// // ─── Tipos ────────────────────────────────────────────────────────────────────

// interface CellPos {
//   row: number;
//   col: number;
// }

// interface FoundWord {
//   word: string;
//   cells: CellPos[];
//   colorIndex: number;
// }

// interface WordGridProps {
//   grid: string[][];
//   words: string[];
//   onAllFound: () => void;
// }

// // ─── Cores para palavras encontradas ──────────────────────────────────────────
// const FOUND_COLORS = [
//   "bg-emerald-700/80 border-emerald-500/40",
//   "bg-blue-700/80 border-blue-500/40",
//   "bg-violet-700/80 border-violet-500/40",
//   "bg-rose-700/80 border-rose-500/40",
//   "bg-amber-700/80 border-amber-500/40",
//   "bg-cyan-700/80 border-cyan-500/40",
//   "bg-indigo-700/80 border-indigo-500/40",
//   "bg-fuchsia-700/80 border-fuchsia-500/40",
//   "bg-teal-700/80 border-teal-500/40",
//   "bg-orange-700/80 border-orange-500/40",
// ];

// const WORD_BADGE_COLORS = [
//   "bg-emerald-700/30 text-emerald-300 border-emerald-700/50",
//   "bg-blue-700/30 text-blue-300 border-blue-700/50",
//   "bg-violet-700/30 text-violet-300 border-violet-700/50",
//   "bg-rose-700/30 text-rose-300 border-rose-700/50",
//   "bg-amber-700/30 text-amber-300 border-amber-700/50",
//   "bg-cyan-700/30 text-cyan-300 border-cyan-700/50",
//   "bg-indigo-700/30 text-indigo-300 border-indigo-700/50",
//   "bg-fuchsia-700/30 text-fuchsia-300 border-fuchsia-700/50",
//   "bg-teal-700/30 text-teal-300 border-teal-700/50",
//   "bg-orange-700/30 text-orange-300 border-orange-700/50",
// ];

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function cellKey(r: number, c: number) {
//   return `${r}-${c}`;
// }

// /**
//  * Dada uma célula inicial e uma final, retorna as células em linha reta
//  * (horizontal, vertical ou diagonal). Retorna null se não formar linha reta.
//  */
// function getLineCells(start: CellPos, end: CellPos): CellPos[] | null {
//   const dr = end.row - start.row;
//   const dc = end.col - start.col;

//   const adsr = Math.abs(dr);
//   const adsc = Math.abs(dc);

//   // Deve ser linha reta
//   if (adsr !== 0 && adsc !== 0 && adsr !== adsc) return null;

//   const steps = Math.max(adsr, adsc);
//   if (steps === 0) return [start];

//   const stepR = dr === 0 ? 0 : dr / adsr;
//   const stepC = dc === 0 ? 0 : dc / adsc;

//   const cells: CellPos[] = [];
//   for (let i = 0; i <= steps; i++) {
//     cells.push({ row: start.row + i * stepR, col: start.col + i * stepC });
//   }
//   return cells;
// }

// /**
//  * Extrai a string de letras de um conjunto de células no grid
//  */
// function cellsToWord(grid: string[][], cells: CellPos[]): string {
//   return cells.map((c) => grid[c.row]?.[c.col] ?? "").join("");
// }

// // ─── Componente ───────────────────────────────────────────────────────────────

// export default function WordGrid({ grid, words, onAllFound }: WordGridProps) {
//   const [selecting, setSelecting] = useState<CellPos[]>([]);
//   const [startCell, setStartCell] = useState<CellPos | null>(null);
//   const [foundWords, setFoundWords] = useState<FoundWord[]>([]);
//   const [flashWrong, setFlashWrong] = useState(false);
//   const [lastFound, setLastFound] = useState<string | null>(null);
//   const isDown = useRef(false);
//   const gridRef = useRef<HTMLDivElement>(null);

//   // Reset quando o grid mudar (nova rodada)
//   useEffect(() => {
//     setSelecting([]);
//     setStartCell(null);
//     setFoundWords([]);
//     setFlashWrong(false);
//     setLastFound(null);
//     isDown.current = false;
//   }, [grid]);

//   // Checa vitória
//   useEffect(() => {
//     if (words.length > 0 && foundWords.length === words.length) {
//       const t = setTimeout(onAllFound, 600);
//       return () => clearTimeout(t);
//     }
//   }, [foundWords, words, onAllFound]);

//   // Conjuntos de células já encontradas
//   const foundCellMap = useRef<Map<string, number>>(new Map());
//   useEffect(() => {
//     const m = new Map<string, number>();
//     foundWords.forEach((fw) => {
//       fw.cells.forEach((c) => m.set(cellKey(c.row, c.col), fw.colorIndex));
//     });
//     foundCellMap.current = m;
//   }, [foundWords]);

//   const selectingSet = new Set(selecting.map((c) => cellKey(c.row, c.col)));

//   // ── Seleção ──────────────────────────────────────────────────────────────

//   const handlePointerDown = useCallback((row: number, col: number) => {
//     isDown.current = true;
//     setStartCell({ row, col });
//     setSelecting([{ row, col }]);
//   }, []);

//   const handlePointerEnter = useCallback(
//     (row: number, col: number) => {
//       if (!isDown.current || !startCell) return;
//       const cells = getLineCells(startCell, { row, col });
//       if (cells) setSelecting(cells);
//     },
//     [startCell]
//   );

//   const validateSelection = useCallback(() => {
//     if (!isDown.current || selecting.length < 2) {
//       isDown.current = false;
//       setSelecting([]);
//       setStartCell(null);
//       return;
//     }
//     isDown.current = false;

//     const forward = cellsToWord(grid, selecting);
//     const backward = forward.split("").reverse().join("");

//     const matchedWord = words.find(
//       (w) => !foundWords.some((fw) => fw.word === w) && (w === forward || w === backward)
//     );

//     if (matchedWord) {
//       const colorIndex = foundWords.length % FOUND_COLORS.length;
//       const newFound: FoundWord = {
//         word: matchedWord,
//         cells: [...selecting],
//         colorIndex,
//       };
//       setFoundWords((prev) => [...prev, newFound]);
//       setLastFound(matchedWord);
//       setTimeout(() => setLastFound(null), 1500);
//     } else {
//       setFlashWrong(true);
//       setTimeout(() => setFlashWrong(false), 400);
//     }

//     setSelecting([]);
//     setStartCell(null);
//   }, [selecting, grid, words, foundWords]);

//   // Touch support
//   const handleTouchMove = useCallback(
//     (e: React.TouchEvent) => {
//       e.preventDefault();
//       const touch = e.touches[0];
//       const el = document.elementFromPoint(touch.clientX, touch.clientY);
//       if (!el) return;
//       const r = (el as HTMLElement).dataset.row;
//       const c = (el as HTMLElement).dataset.col;
//       if (r !== undefined && c !== undefined) {
//         handlePointerEnter(parseInt(r), parseInt(c));
//       }
//     },
//     [handlePointerEnter]
//   );

//   return (
//     <div className="flex flex-col items-center gap-2 w-full">
//       {/* Feedback de acerto */}
//       {lastFound && (
//         <div className="animate-slide-up fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-emerald-600 text-white font-display font-semibold text-sm shadow-lg shadow-emerald-900/40 pointer-events-none">
//           ✓ {lastFound} encontrada!
//         </div>
//       )}

//       {/* Grid */}
//       <div
//         ref={gridRef}
//         className={`grid gap-[2px] select-none touch-none transition-all duration-150 ${
//           flashWrong ? "opacity-60" : "opacity-100"
//         }`}
//         style={{
//           gridTemplateColumns: `repeat(${grid[0]?.length ?? 15}, 1fr)`,
//           width: "min(98vw, 560px)",
//         }}
//         onMouseLeave={() => {
//           if (isDown.current) validateSelection();
//         }}
//         onMouseUp={validateSelection}
//         onTouchEnd={validateSelection}
//         onTouchMove={handleTouchMove}
//       >
//         {grid.map((row, r) =>
//           row.map((letter, c) => {
//             const key = cellKey(r, c);
//             const isSelecting = selectingSet.has(key);
//             const foundColorIdx = foundCellMap.current.get(key);
//             const isFound = foundColorIdx !== undefined;

//             return (
//               <div
//                 key={key}
//                 data-row={r}
//                 data-col={c}
//                 className={`cell
//                   ${isFound ? `found ${FOUND_COLORS[foundColorIdx!]} border` : "bg-panel border-transparent"}
//                   ${isSelecting && !isFound ? "selecting" : ""}
//                 `}
//                 onMouseDown={() => handlePointerDown(r, c)}
//                 onMouseEnter={() => handlePointerEnter(r, c)}
//                 onTouchStart={() => handlePointerDown(r, c)}
//               >
//                 {letter}
//               </div>
//             );
//           })
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── WordList (exportado separado para uso no page.tsx) ────────────────────────

// interface WordListProps {
//   words: string[];
//   foundWords: string[];
// }

// export function WordList({ words, foundWords }: WordListProps) {
//   const foundSet = new Set(foundWords);
//   return (
//     <div className="flex flex-wrap gap-2 justify-center">
//       {words.map((w, i) => {
//         const isFound = foundSet.has(w);
//         const colorClass = isFound
//           ? WORD_BADGE_COLORS[foundWords.indexOf(w) % WORD_BADGE_COLORS.length]
//           : "bg-panel text-text border-border";
//         return (
//           <span
//             key={w}
//             className={`
//               inline-flex items-center px-3 py-1.5 rounded-md border text-xs font-mono font-semibold
//               tracking-widest transition-all duration-300
//               ${colorClass}
//               ${isFound ? "line-through opacity-60" : ""}
//             `}
//           >
//             {isFound && <span className="mr-1.5 text-xs not-italic">✓</span>}
//             {w}
//           </span>
//         );
//       })}
//     </div>
//   );
// }
