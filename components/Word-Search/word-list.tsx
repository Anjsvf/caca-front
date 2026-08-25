import { COLORS } from "./constants";
import type { FoundWordInternal } from "./types";

interface WordListProps {
  words: string[];
  words_display: string[];
  foundWordObjs: FoundWordInternal[];

}

export function WordList({ words,words_display, foundWordObjs }: WordListProps) {
  const foundMap = new Map(foundWordObjs.map((fw) => [fw.word, fw.colorIndex]));

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {words.map((w, i) => {
        const colorIdx = foundMap.get(w);
        const isFound = colorIdx !== undefined;
        const color = isFound ? COLORS[colorIdx!] : null;

        return (
          <span
            key={w}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold
              tracking-widest transition-all duration-500
              ${isFound
                ? `${color!.badge} line-through opacity-70 scale-95`
                : "bg-white/5 text-white/40 border-white/10"
              }
            `}
          >
            {isFound && <span className="text-[10px]">✓</span>}
            {words_display[i]} {/* ← agora funciona */}
          </span>
        );
      })}
    </div>
  );
}