import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Notes | Utkarsh Kant Khare",
  description:
    "Notes on React Native New Architecture, AI in mobile, and building enterprise mobile products at scale.",
  alternates: { canonical: "/notes" },
};

const posts = [
  {
    href: "/notes/react-native-new-architecture",
    title: "React Native New Architecture: what actually changes for your app",
    excerpt:
      "Fabric, TurboModules and the end of the bridge — what senior engineers should evaluate before migrating a production app.",
    tag: "React Native",
  },
  {
    href: "/notes/ai-in-mobile",
    title: "AI in mobile: from demo to production workflow",
    excerpt:
      "Face detection, image comparison and LLM features inside enterprise apps — latency, fallbacks and trust.",
    tag: "AI / Mobile",
  },
];

export default function Notes() {
  return (
    <main>
      <Cursor />
      <Navbar />
      <div className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft size={16} aria-hidden /> Home
        </Link>
        <h1 className="mt-10 font-display text-5xl font-bold tracking-tight text-cream sm:text-6xl">
          Notes<span className="text-lime">.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Working notes from building mobile products at enterprise scale.
        </p>
        <div className="mt-14">
          {posts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="group block border-t border-line py-9 last:border-b"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                {post.tag}
              </p>
              <h2 className="mt-2.5 flex items-start justify-between gap-4 font-display text-2xl font-bold leading-snug text-cream transition-colors group-hover:text-lime sm:text-3xl">
                {post.title}
                <ArrowUpRight
                  size={26}
                  aria-hidden
                  className="mt-1 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                />
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
