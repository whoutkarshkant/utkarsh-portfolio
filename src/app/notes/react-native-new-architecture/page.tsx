import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "React Native New Architecture: what actually changes | Utkarsh Kant Khare",
  description:
    "Fabric, TurboModules and the end of the bridge — what senior engineers should evaluate before migrating a production React Native app.",
  alternates: { canonical: "/notes/react-native-new-architecture" },
};

const sections = [
  {
    title: "The bridge was the bottleneck",
    body: "Classic React Native serialised every JS-to-native call across an asynchronous bridge. For most screens that was fine; for gesture-heavy, list-heavy enterprise workflows it meant dropped frames and input lag you could feel. The New Architecture removes that bottleneck rather than optimising around it.",
  },
  {
    title: "Fabric: synchronous rendering",
    body: "Fabric is the new rendering system. Layout and rendering can happen synchronously, concurrent features from React become available, and the shadow tree is shared between JS and native. In practice: fewer blank flashes, smoother lists, and measurements you can trust during gestures.",
  },
  {
    title: "TurboModules: native, but typed and lazy",
    body: "TurboModules replace the old native-module system with codegen-typed interfaces and lazy loading — modules initialise when first used, not at app start. For large enterprise apps with many native integrations, startup time and memory both improve, and the type safety catches integration bugs at build time instead of in the field.",
  },
  {
    title: "How I evaluate a migration",
    body: "Audit native dependencies first: every library needs New Architecture support or a replacement. Migrate behind a flag, measure cold start, list scroll performance and crash-free rate on the mid-range devices your users actually carry, and only then roll out. On a platform used by 8,000 field reps, 'it works on my phone' is not a rollout strategy.",
  },
  {
    title: "The senior takeaway",
    body: "The New Architecture is not a rewrite; it is headroom. It buys rendering performance and startup time you can spend on product. The engineers who benefit most are the ones who measure before and after — and can explain the trade-off to a business stakeholder in one sentence.",
  },
];

export default function Post() {
  return (
    <main>
      <Cursor />
      <Navbar />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft size={16} aria-hidden /> Notes
        </Link>
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-lime">
          React Native
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-cream sm:text-5xl">
          React Native New Architecture: what actually changes for your app
        </h1>
        <p className="mt-5 text-sm text-muted">
          By Utkarsh Kant Khare · Senior React Native Engineer
        </p>
        <div className="mt-12 space-y-11">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-bold text-cream">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
