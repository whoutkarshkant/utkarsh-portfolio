import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Cursor from "@/components/Cursor";
import CopyEmail from "@/components/CopyEmail";

const metrics = [
  { value: "8,000", label: "field sales reps on MAVIC" },
  { value: "+50%", label: "daily active users" },
  { value: "$1.8M", label: "revenue uplift, first quarter" },
  { value: "60→85%", label: "user retention" },
  { value: "-30%", label: "onboarding time" },
];

const marquee = [
  "React Native",
  "TypeScript",
  "New Architecture",
  "Fabric",
  "TurboModules",
  "Offline-First",
  "AI / LLM Integration",
  "Face Detection",
  "Redux Toolkit",
  "GraphQL",
  "Firebase",
  "CI/CD",
];

const work = [
  {
    index: "01",
    title: "MAVIC — Enterprise Field Sales Platform",
    period: "Feb 2024 — Present",
    role: "React Native Lead · Tata Consumer Products",
    summary:
      "The daily operating system for 8,000 field sales representatives across India: real-time location tracking, attendance, workflow management and actionable push notifications that let managers approve or reject straight from the notification tray. Offline-first sync keeps reps working with zero connectivity.",
    outcomes: ["+50% daily active users", "$1.8M revenue uplift in Q1", "Retention 60% → 85%"],
    tech: ["React Native", "TypeScript", "Redux Toolkit", "Firebase", "Offline-First"],
    links: [
      {
        label: "Read the case study",
        href: "/work/mavic",
      },
      {
        label: "Mavic on Play Store",
        href: "https://play.google.com/store/apps/details?id=com.tataconsumer.products.mavic",
      },
      {
        label: "Mavic TSE on App Store",
        href: "https://apps.apple.com/in/app/mavic-tse/id6590631978",
      },
      {
        label: "Mavic TSE on Play Store",
        href: "https://play.google.com/store/apps/details?id=com.tataconsumer.products.corporate",
      },
    ],
  },
  {
    index: "02",
    title: "AI Verification Workflows",
    period: "2025 — Present",
    role: "Associate Consultant · Capgemini",
    summary:
      "Face detection and image-comparison modules inside enterprise React Native apps, plus LLM API integration for intelligent, real-time decision-making — replacing manual verification with automated, auditable workflows.",
    outcomes: ["Automated user verification", "Less manual intervention", "Real-time AI decisions"],
    tech: ["React Native", "LLM APIs", "Computer Vision", "OCR"],
    links: [],
  },
  {
    index: "03",
    title: "Augmented Workplace — Unity AR",
    period: "May 2023 — Jan 2024",
    role: "AR Developer · Unity",
    summary:
      "An augmented-reality remote-assistance tool that lets field technicians resolve incidents with AR-guided support. Optimised 3D assets and app size so it runs smoothly on everyday devices.",
    outcomes: ["Faster incident resolution", "AR-guided field support", "Optimised app footprint"],
    tech: ["Unity", "Augmented Reality", "3D Optimisation"],
    links: [],
  },
  {
    index: "04",
    title: "Reusable Survey Platform",
    period: "Aug 2022 — Apr 2023",
    role: "React Native Developer · Capgemini",
    summary:
      "A plug-and-play npm survey package — multiple answer formats, one reusable architecture — dropped into multiple applications instead of rebuilding surveys every time.",
    outcomes: ["-50% integration effort", "Reusable across projects", "Asset tracking built in"],
    tech: ["React Native", "TypeScript", "npm Package"],
    links: [],
  },
];

const experience = [
  {
    role: "Associate Consultant",
    org: "Capgemini · Tata Consumer Products, Bengaluru",
    period: "Oct 2025 — Present",
    points:
      "AI-powered features (face detection, image comparison, LLM integration) in enterprise mobile apps. Leading feature development, mentoring developers and setting mobile engineering standards.",
  },
  {
    role: "Senior Analyst",
    org: "Capgemini · Tata Consumer Products, Bengaluru",
    period: "Aug 2022 — Sep 2025",
    points:
      "Spearheaded MAVIC development for 8,000 field representatives: +50% daily active users, $1.8M revenue uplift in the first quarter, onboarding time down 30%, retention up from 60% to 85%.",
  },
  {
    role: "Software Intern",
    org: "Capgemini, Bengaluru",
    period: "Feb 2022 — Jul 2022",
    points:
      "React Native asset-tracking workflows that cut processing time by 50%, and a reusable plug-and-play npm package that halved integration effort.",
  },
];

const expertise = [
  {
    title: "Mobile Engineering",
    items:
      "React Native New Architecture (Fabric, TurboModules), TypeScript, Expo, native modules in Kotlin/Java and Swift/Objective-C, performance profiling, offline-first architecture",
  },
  {
    title: "State, Data & APIs",
    items:
      "Redux Toolkit, React Query, GraphQL, REST, WebSockets, real-time sync, Firebase (FCM, Analytics, Crashlytics, Auth)",
  },
  {
    title: "AI in Mobile",
    items:
      "LLM integration, OpenAI API, face detection, image comparison, OCR, computer-vision workflows",
  },
  {
    title: "Quality & Release",
    items:
      "Jest, React Testing Library, Detox, CI/CD with Fastlane, Bitrise and GitHub Actions, App Store & Play Store release management",
  },
];

function ProjectVisual({ index }: { index: string }) {
  if (index === "01") {
    return (
      <div aria-hidden className="rounded-3xl border border-line bg-panel p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          MAVIC · Live on stores
        </p>
        <div className="mt-4 space-y-2.5">
          {["Route sync", "Attendance", "Approvals"].map((row, i) => (
            <div key={row} className="flex items-center justify-between rounded-xl bg-ink px-3.5 py-2.5">
              <span className="text-sm text-cream">{row}</span>
              <span className="font-display text-sm font-bold text-lime">
                {["8,000 reps", "Daily", "1-tap"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (index === "02") {
    return (
      <div aria-hidden className="rounded-3xl border border-line bg-panel p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          Face match · Verified
        </p>
        <div className="relative mx-auto mt-4 h-28 w-28 rounded-full border-2 border-dashed border-lime/60">
          <span className="absolute inset-3 rounded-full border border-line" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-lg font-bold text-lime">
            98%
          </span>
        </div>
        <p className="mt-3 text-center text-xs text-muted">Illustrative confidence score</p>
      </div>
    );
  }
  if (index === "03") {
    return (
      <div aria-hidden className="relative overflow-hidden rounded-3xl border border-line bg-panel p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          AR viewfinder
        </p>
        <div className="relative mt-4 h-28 rounded-2xl border border-lime/40">
          <span className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-lime" />
          <span className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-lime" />
          <span className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-lime" />
          <span className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-lime" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
            Step 3 of 5
          </span>
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className="rounded-3xl border border-line bg-panel p-5 font-mono text-[13px] leading-relaxed">
      <p className="text-muted">$ npm install survey-module</p>
      <p className="mt-2 text-cream">
        <span className="text-lime">import</span> Survey{" "}
        <span className="text-lime">from</span>{" "}
        <span className="text-muted">&quot;survey-module&quot;</span>;
      </p>
      <p className="text-cream">
        &lt;<span className="text-lime">Survey</span> config=&#123;answers&#125; /&gt;
      </p>
      <p className="mt-2 text-muted">{"// -50% integration effort"}</p>
    </div>
  );
}

function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-12 flex items-baseline gap-4">
      <span className="font-display text-sm font-bold text-lime">{index}</span>
      <h2 className="font-display text-4xl font-bold tracking-tight text-cream sm:text-5xl">
        {title}
      </h2>
      <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />
    </div>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Cursor />
      <Navbar />
      <Hero />

      {/* metrics strip */}
      <section aria-label="Impact metrics" className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-5 sm:px-8 lg:grid-cols-5 lg:divide-x">
          {metrics.map((m) => (
            <div key={m.label} className="px-2 py-7 text-center lg:py-9">
              <p className="font-display text-3xl font-bold text-lime sm:text-4xl">
                <CountUp value={m.value} />
              </p>
              <p className="mt-1.5 text-xs leading-snug text-muted sm:text-sm">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* marquee */}
      <div aria-hidden className="marquee-wrap overflow-hidden border-b border-line py-4">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
          ))}
        </div>
      </div>

      {/* work */}
      <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading index="01" title="Selected work" />
        <div>
          {work.map((project) => (
            <Reveal key={project.index}>
            <article
              className="group grid gap-6 border-t border-line py-12 transition-colors last:border-b hover:bg-panel/60 lg:grid-cols-[90px_1.4fr_1fr] lg:gap-10 lg:px-6"
            >
              <span className="text-stroke font-display text-6xl font-bold leading-none">
                {project.index}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                  {project.period}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-cream">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.role}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  {project.summary}
                </p>
                {project.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                      >
                        {link.label}
                        <ArrowUpRight size={15} aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <ProjectVisual index={project.index} />
                <ul className="mt-7 space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 font-medium text-cream"
                    >
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-panel px-3 py-1 text-xs font-medium text-muted ring-1 ring-line"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* experience */}
      <section id="experience" className="border-y border-line bg-panel/50">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <SectionHeading index="02" title="Experience" />
          <ol className="relative space-y-0">
            {experience.map((job) => (
              <li
                key={job.role}
                className="relative grid gap-3 border-l border-line pb-12 pl-8 last:pb-0 lg:grid-cols-[280px_1fr] lg:gap-10"
              >
                <span
                  aria-hidden
                  className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink bg-lime"
                />
                <div>
                  <p className="font-display font-bold text-cream">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.org}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream">
                    {job.role}
                  </h3>
                  <p className="mt-2.5 max-w-3xl leading-relaxed text-muted">
                    {job.points}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-14 text-sm text-muted">
            B.Tech, Electronics &amp; Communication Engineering — Vellore Institute
            of Technology (VIT), 2022.
          </p>
        </div>
      </section>

      {/* expertise */}
      <section id="expertise" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading index="03" title="Expertise" />
        <div className="grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2">
          {expertise.map((area) => (
            <div key={area.title} className="bg-ink p-8 transition-colors hover:bg-panel">
              <h3 className="font-display text-xl font-bold text-lime">{area.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{area.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* venture */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <Reveal>
          <div className="grid gap-10 rounded-3xl border border-line bg-panel p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime">
                Founder · Beyond the day job
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-cream sm:text-5xl">
                Building Ritz Hospitality.
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">
                A premium short-stay brand in Lucknow, starting with Ritz Villa —
                a 5BHK whole-villa property in Gomti Nagar. I own the full stack
                of the business: brand and product strategy, pricing and revenue
                management, guest experience, operations and vendors — and the
                technology layer, from the booking website to Instagram growth
                systems and automation. Product thinking, applied to a real P&amp;L.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/ritzhospitality.lucknow"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  @ritzhospitality.lucknow
                  <ArrowUpRight size={17} aria-hidden />
                </a>
                <a
                  href="https://ritzhospitality.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-cream transition-colors hover:border-lime hover:text-lime"
                >
                  ritzhospitality.vercel.app
                  <ArrowUpRight size={17} aria-hidden />
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line">
              {[
                ["Brand & product", "Strategy, positioning, UX"],
                ["Revenue", "Pricing, occupancy, channels"],
                ["Operations", "Guests, vendors, quality"],
                ["Technology", "Website, automation, analytics"],
              ].map(([title, sub]) => (
                <li key={title} className="bg-ink p-5">
                  <p className="font-display font-bold text-cream">{title}</p>
                  <p className="mt-1 text-sm text-muted">{sub}</p>
                </li>
              ))}
            </ul>
          </div>
          </Reveal>
        </div>
      </section>

      {/* about */}
      <section id="about" className="border-y border-line bg-panel/50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[380px_1fr]">
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] border border-lime/40"
            />
            <Image
              src="/profile.png"
              alt="Portrait of Utkarsh Kant Khare"
              width={760}
              height={760}
              sizes="(max-width: 640px) 90vw, 380px"
              className="relative aspect-square w-full rounded-[2rem] object-cover"
            />
          </div>
          <div>
            <SectionHeading index="04" title="About" />
            <p className="text-xl leading-relaxed text-cream">
              UX and presentation are my utmost priority — and I hold my own work
              to that standard. For four and a half years I&apos;ve shipped mobile
              products where design quality and engineering rigour have to coexist:
              enterprise scale, offline-first constraints, real users in the field.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              As React Native Lead for Tata Consumer Products, I work directly with
              business teams on roadmap and adoption, mentor developers, and run
              code reviews. My current edge: pairing senior mobile engineering with
              applied AI — face detection, image comparison and LLM workflows built
              into production apps, not demos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/whoutkarshkant"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                GitHub <ArrowUpRight size={15} aria-hidden />
              </a>
              <a
                href="https://www.linkedin.com/in/utkarsh-kant-khare/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                LinkedIn <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="grid-bg relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-lime/15 blur-[130px]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-28 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime">
            05 · Contact
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-cream sm:text-6xl">
            Let&apos;s build the next
            <span className="text-lime"> mobile product.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">
            I&apos;m interested in senior React Native roles — remote-first, open to
            Bengaluru, Hyderabad and Pune. The fastest way to reach me is email.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:utkarshkantkhare@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <Mail size={18} aria-hidden />
              utkarshkantkhare@gmail.com
            </a>
            <CopyEmail />
            <a
              href="/resume.pdf"
              download="Utkarsh-Kant-Khare-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-semibold text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Download resume
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
          <p className="font-display font-bold text-cream">
            UKK<span className="text-lime">.</span>
          </p>
          <p>Utkarsh Kant Khare · Senior React Native Engineer</p>
          <p>Built with Next.js &amp; TypeScript</p>
        </div>
      </footer>
    </main>
  );
}
