import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-lg font-bold text-cream">
        UKK<span className="text-lime">.</span>
      </p>
      <h1 className="text-stroke mt-6 font-display text-8xl font-bold leading-none sm:text-9xl">
        404
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">
        This screen doesn&apos;t exist — unlike the ones I ship. Head back to the
        work that does.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        <ArrowLeft size={18} aria-hidden />
        Back to portfolio
      </Link>
    </main>
  );
}
