import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "MAVIC Case Study | Utkarsh Kant Khare",
  description:
    "How MAVIC, Tata Consumer Products' field-sales platform, scaled to 8,000 representatives with offline-first React Native architecture: +50% DAU, $1.8M revenue uplift, retention 60% to 85%.",
  alternates: { canonical: "/work/mavic" },
};

const results = [
  { value: "8,000", label: "field representatives" },
  { value: "+50%", label: "daily active users" },
  { value: "$1.8M", label: "revenue uplift, Q1" },
  { value: "60→85%", label: "retention" },
  { value: "-30%", label: "onboarding time" },
];

const sections = [
  {
    title: "The problem",
    body: "Field sales representatives across India were running daily operations — outlet visits, attendance, orders, approvals — through fragmented, connectivity-dependent processes. In low-network territories, work simply stopped. Managers had no real-time visibility, and approvals waited for someone to reach a desk.",
  },
  {
    title: "My role",
    body: "React Native Lead Developer from February 2024, working directly with Tata Consumer Products' business teams on roadmap and adoption, leading feature development, mentoring developers and owning code quality through reviews. The apps — MAVIC and MAVIC TSE — are live on the Play Store and App Store.",
  },
  {
    title: "Architecture decisions",
    body: "Offline-first by default: local persistence with queued synchronisation, so a rep can complete a full day's route with zero connectivity and sync when a network appears. Redux Toolkit for predictable state across complex workflows, Firebase Cloud Messaging for actionable push notifications — managers approve or reject directly from the notification tray, no app open required. Real-time location and attendance feed territory visibility without manual reporting.",
  },
  {
    title: "Performance work",
    body: "List virtualisation and memoisation for data-heavy outlet screens, lazy loading for non-critical flows, and careful re-render discipline in form-heavy workflows. The result reps actually feel: the app stays fast on the mid-range Android devices the field force carries, not just on flagship test phones.",
  },
  {
    title: "Adoption is a feature",
    body: "Technology alone doesn't move daily active users. Working with business teams, we prioritised the workflows reps touch every hour, cut onboarding time by 30%, and iterated on feedback from the field. Retention climbing from 60% to 85% is the metric I'm proudest of — it means the tool earned its place in the rep's day.",
  },
  {
    title: "What I'd do next",
    body: "Migrate remaining surfaces to the React Native New Architecture (Fabric and TurboModules) for rendering headroom, deepen AI-assisted verification in outlet workflows, and expand offline intelligence so the app can recommend next-best actions without a server round-trip.",
  },
];

export default function MavicCaseStudy() {
  return (
    <main>
      <Cursor />
      <Navbar />
      <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft size={16} aria-hidden /> Selected work
        </Link>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-lime">
          Case study · Feb 2024 — Present
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight text-cream sm:text-6xl">
          MAVIC: the field-sales platform for{" "}
          <span className="text-lime">8,000 reps.</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Tata Consumer Products&apos; enterprise mobile platform — offline-first
          React Native, real-time tracking, and approvals from the notification
          tray.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-5">
          {results.map((r) => (
            <div key={r.label} className="bg-panel px-3 py-6 text-center">
              <p className="font-display text-2xl font-bold text-lime sm:text-3xl">
                {r.value}
              </p>
              <p className="mt-1 text-xs text-muted">{r.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 space-y-12">
          {sections.map((section, i) => (
            <section key={section.title}>
              <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold text-cream">
                <span className="text-sm text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <p className="mt-3.5 leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-3 border-t border-line pt-10">
          <a
            href="https://play.google.com/store/apps/details?id=com.tataconsumer.products.mavic"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Mavic on Play Store <ArrowUpRight size={17} aria-hidden />
          </a>
          <a
            href="https://apps.apple.com/in/app/mavic-tse/id6590631978"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-cream transition-colors hover:border-lime hover:text-lime"
          >
            Mavic TSE on App Store <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </article>
    </main>
  );
}
