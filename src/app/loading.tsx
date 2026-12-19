export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-busy>
      <div className="h-10 w-48 animate-pulse bg-line/60" />

      <div className="mt-6 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-9 w-24 animate-pulse border border-line bg-line/40"
          />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[4/5] animate-pulse bg-line/50" />
            <div className="h-3 w-16 animate-pulse bg-line/60" />
            <div className="h-4 w-3/4 animate-pulse bg-line/60" />
            <div className="h-3 w-20 animate-pulse bg-line/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
