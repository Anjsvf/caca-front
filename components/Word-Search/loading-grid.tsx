export function LoadingGrid() {
  return (
    <div
      className="grid gap-[3px]"
      style={{ gridTemplateColumns: "repeat(15, 1fr)", width: "min(96vw, 560px)" }}
    >
      {Array.from({ length: 225 }).map((_, i) => (
        <div
          key={i}
          className="aspect-square rounded-md bg-white/5 animate-pulse"
          style={{ animationDelay: `${(i % 15) * 30}ms` }}
        />
      ))}
    </div>
  );
}