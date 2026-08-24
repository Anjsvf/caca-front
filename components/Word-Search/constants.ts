import type { CellPos } from "./types";

export const COLORS = [
  { cell: "bg-emerald-500/90", glow: "shadow-emerald-500/60", badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
  { cell: "bg-blue-500/90",    glow: "shadow-blue-500/60",    badge: "bg-blue-500/20 text-blue-300 border-blue-500/40" },
  { cell: "bg-violet-500/90",  glow: "shadow-violet-500/60",  badge: "bg-violet-500/20 text-violet-300 border-violet-500/40" },
  { cell: "bg-rose-500/90",    glow: "shadow-rose-500/60",    badge: "bg-rose-500/20 text-rose-300 border-rose-500/40" },
  { cell: "bg-amber-500/90",   glow: "shadow-amber-500/60",   badge: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
  { cell: "bg-cyan-500/90",    glow: "shadow-cyan-500/60",    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" },
  { cell: "bg-fuchsia-500/90", glow: "shadow-fuchsia-500/60", badge: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40" },
  { cell: "bg-teal-500/90",    glow: "shadow-teal-500/60",    badge: "bg-teal-500/20 text-teal-300 border-teal-500/40" },
  { cell: "bg-orange-500/90",  glow: "shadow-orange-500/60",  badge: "bg-orange-500/20 text-orange-300 border-orange-500/40" },
  { cell: "bg-pink-500/90",    glow: "shadow-pink-500/60",    badge: "bg-pink-500/20 text-pink-300 border-pink-500/40" },
] as const;

export function cellKey(r: number, c: number): string {
  return `${r}-${c}`;
}

export function getLineCells(start: CellPos, end: CellPos): CellPos[] | null {
  const dr = end.row - start.row;
  const dc = end.col - start.col;
  const adsr = Math.abs(dr);
  const adsc = Math.abs(dc);
  if (adsr !== 0 && adsc !== 0 && adsr !== adsc) return null;
  const steps = Math.max(adsr, adsc);
  if (steps === 0) return [start];
  const stepR = dr === 0 ? 0 : dr / adsr;
  const stepC = dc === 0 ? 0 : dc / adsc;
  const cells: CellPos[] = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({ row: start.row + i * stepR, col: start.col + i * stepC });
  }
  return cells;
}