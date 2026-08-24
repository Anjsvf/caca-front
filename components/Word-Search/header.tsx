interface HeaderProps {
  foundCount: number;
  totalCount: number;
  onNext: () => void;
  loading: boolean;
}

export function Header({ foundCount, totalCount, onNext, loading }: HeaderProps) {
  const progress = totalCount > 0 ? (foundCount / totalCount) * 100 : 0;

  return (
    <header className="w-full max-w-2xl mx-auto px-4 pt-6 pb-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-white text-xl leading-none tracking-tight">
            Caça-Palavras
          </h1>
          <p className="text-xs text-white/30 mt-0.5 font-mono">infinito · português</p>
        </div>

        <div className="flex-1 max-w-[180px]">
          <div className="flex justify-between text-xs text-white/30 mb-1.5 font-mono">
            <span>encontradas</span>
            <span className="text-white/60 font-semibold">
              {foundCount}/{totalCount}
            </span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 text-white/70 hover:text-white text-sm font-medium rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        >
          {loading ? (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          {loading ? "Gerando..." : "Nova Rodada"}
        </button>
      </div>
    </header>
  );
}