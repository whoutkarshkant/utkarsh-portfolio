export default function Loading() {
  return (
    <main
      aria-label="Loading"
      className="flex min-h-screen flex-col items-center justify-center gap-5"
    >
      <p className="font-display text-3xl font-bold text-cream">
        UKK<span className="animate-pulse-dot text-lime">.</span>
      </p>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-panel">
        <div className="animate-marquee h-full w-1/2 rounded-full bg-lime" />
      </div>
    </main>
  );
}
