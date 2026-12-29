"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, MapPin, Bell, Check, X } from "lucide-react";

function PhoneMockup() {
  return (
    <div
      aria-hidden
      className="animate-floaty relative mx-auto w-[270px] shrink-0 rounded-[2.6rem] border border-line bg-panel p-2.5 shadow-[0_40px_90px_-30px_rgba(200,241,105,0.35)] sm:w-[300px]"
    >
      <div className="overflow-hidden rounded-[2.1rem] bg-ink">
        {/* status bar */}
        <div className="flex items-center justify-between px-5 pt-4 text-[10px] text-muted">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-panel" />
          <span>5G</span>
        </div>

        <div className="space-y-3 px-4 pb-6 pt-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              MAVIC · Field Sales
            </p>
            <p className="font-display text-lg font-bold leading-tight text-cream">
              Good morning,
              <br />
              Territory North
            </p>
          </div>

          <div className="rounded-2xl bg-lime p-3.5 text-ink">
            <p className="text-[10px] font-semibold uppercase tracking-widest">
              Today&apos;s route
            </p>
            <p className="font-display text-2xl font-bold">24 outlets</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/20">
              <div className="h-full w-2/3 rounded-full bg-ink" />
            </div>
            <p className="mt-1.5 text-[10px] font-medium">16 visited · offline sync on</p>
          </div>

          <div className="animate-notify rounded-2xl border border-line bg-panel p-3.5">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-lime/15 text-lime">
                <Bell size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-cream">Approval requested</p>
                <p className="text-[11px] leading-snug text-muted">
                  Discount approval from outlet #4821
                </p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <span className="flex items-center justify-center gap-1 rounded-full bg-lime py-1.5 text-[11px] font-bold text-ink">
                <Check size={12} /> Approve
              </span>
              <span className="flex items-center justify-center gap-1 rounded-full border border-line py-1.5 text-[11px] font-semibold text-cream">
                <X size={12} /> Reject
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-line bg-panel p-3">
              <p className="font-display text-base font-bold text-cream">8,000</p>
              <p className="text-[10px] text-muted">reps on platform</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-3">
              <p className="font-display text-base font-bold text-lime">+50%</p>
              <p className="text-[10px] text-muted">daily active users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const onMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg)`
    );
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform("")}
      style={{ transform, transition: "transform 0.25s ease-out" }}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="grid-bg relative overflow-hidden pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-lime/15 blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-24">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-lime" />
            Senior React Native Engineer · 4.5+ years
          </p>

          <h1 className="animate-rise rise-1 mt-6 font-display text-[13vw] font-bold leading-[0.95] tracking-tight text-cream sm:text-7xl lg:text-[5.4rem]">
            I build mobile
            <br />
            products that
            <br />
            <span className="text-lime">move numbers.</span>
          </h1>

          <p className="animate-rise rise-2 mt-7 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m Utkarsh Kant Khare — lead developer of{" "}
            <span className="font-semibold text-cream">MAVIC</span>, Tata Consumer
            Products&apos; field-sales platform used by{" "}
            <span className="font-semibold text-cream">8,000 representatives</span>{" "}
            across India. React Native New Architecture, offline-first systems and
            AI features — face detection, image comparison, LLM workflows.
          </p>

          <div className="animate-rise rise-3 mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              See the work
              <ArrowDown size={18} aria-hidden />
            </a>
            <a
              href="/resume.pdf"
              download="Utkarsh-Kant-Khare-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Download resume
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>

          <p className="animate-rise rise-4 mt-8 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={15} aria-hidden className="text-lime" />
            India · Remote-first, open to Bengaluru / Hyderabad / Pune
          </p>
        </div>

        <div className="animate-rise rise-2 relative">
          <Tilt>
            <PhoneMockup />
          </Tilt>
          <p className="mt-5 text-center text-xs text-muted">
            MAVIC field-sales app — illustrative UI
          </p>
        </div>
      </div>
    </section>
  );
}
