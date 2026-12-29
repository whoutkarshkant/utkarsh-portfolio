import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "AI in mobile: from demo to production workflow | Utkarsh Kant Khare",
  description:
    "Face detection, image comparison and LLM features inside enterprise React Native apps — latency, fallbacks, offline behaviour and user trust.",
  alternates: { canonical: "/notes/ai-in-mobile" },
};

const sections = [
  {
    title: "Demos ignore the field",
    body: "An AI feature that works on office Wi-Fi with a flagship phone is a demo. Production means mid-range Android devices, patchy networks, gloves, glare and users in a hurry. Every AI workflow I ship is designed for the worst environment first, then polished for the best.",
  },
  {
    title: "Face detection and image comparison",
    body: "Verification workflows — is this the right person, does this photo match the expected state — are where computer vision earns its keep in enterprise mobile. The engineering is in the edges: guidance UI that helps users capture a usable image first time, confidence thresholds tuned with real field data, and a human fallback path when the model is unsure. Automation with an escape hatch beats automation that blocks work.",
  },
  {
    title: "LLM features need guardrails",
    body: "LLM integration inside a mobile workflow is powerful for summarising, classifying and drafting — but responses must be bounded: structured outputs, validation before anything touches a business record, timeouts with graceful degradation, and clear labelling so users know what the machine produced. Latency is a UX feature; a spinner with no progress is a bug.",
  },
  {
    title: "Offline is not optional",
    body: "Field workflows cannot wait for connectivity. Capture now, process when possible, sync results later — with state the user can understand. If an AI step needs the network, the app should say so plainly and queue the work, never silently fail.",
  },
  {
    title: "Trust is the metric",
    body: "Adoption tells you whether AI helped. When verification gets faster and approvals get easier, daily active users and retention move — the same numbers I optimise for on MAVIC. Ship AI that removes steps from a real workflow, measure whether people keep using it, and iterate. That is the whole playbook.",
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
          AI / Mobile
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-cream sm:text-5xl">
          AI in mobile: from demo to production workflow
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
