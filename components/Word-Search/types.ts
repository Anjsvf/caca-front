export interface GameData {
  game_id: string;
  rows: number;
  cols: number;
  grid: string[][];
  words: string[];
   words_display: string[];
}

export type GameStatus = "setup" | "loading" | "playing" | "won" | "lost" | "error";
export type GameMode = "free" | "competitive";

export interface CellPos {
  row: number;
  col: number;
}

export interface FoundWordInternal {
  word: string;
  cells: CellPos[];
  colorIndex: number;
}

export interface SavedState {
  gameId: string;
  game: GameData;
  foundWords: FoundWordInternal[];
  elapsedSeconds: number;
  mode: GameMode;
  timeLimitSeconds: number | null;
}