export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="flex gap-2" aria-label="Loading">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-4 w-4 animate-bounce-soft rounded-full bg-brand-500" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}
