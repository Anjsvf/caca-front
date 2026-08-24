export interface GameData {
  game_id: string;
  rows: number;
  cols: number;
  grid: string[][];
  words: string[];
}

export type GameStatus = "idle" | "loading" | "playing" | "won" | "error";

export interface CellPos {
  row: number;
  col: number;
}

export interface FoundWordInternal {
  word: string;
  cells: CellPos[];
  colorIndex: number;
}