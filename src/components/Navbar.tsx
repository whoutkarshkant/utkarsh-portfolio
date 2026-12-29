"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowDownToLine, Sun, Moon } from "lucide-react";

const links = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Expertise", href: "/#expertise", id: "expertise" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
  { label: "Notes", href: "/notes", id: "notes" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setLight(!light);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div
        ref={progressRef}
        aria-hidden
        className="absolute left-0 top-0 h-0.5 w-full origin-left bg-lime will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="/"
          className="font-display text-lg font-bold tracking-tight text-cream"
        >
          UKK<span className="text-lime">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.id ? "true" : undefined}
                className={`relative text-sm transition-colors focus-visible:outline-none ${
                  active === link.id
                    ? "font-semibold text-lime"
                    : "text-muted hover:text-lime focus-visible:text-lime"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-1.5 left-0 h-0.5 bg-lime transition-all duration-300 ${
                    active === link.id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            {light ? <Moon size={17} aria-hidden /> : <Sun size={17} aria-hidden />}
          </button>
          <a
            href="/resume.pdf"
            download="Utkarsh-Kant-Khare-Resume.pdf"
            className="hidden items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:inline-flex"
          >
            <ArrowDownToLine size={16} aria-hidden />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream md:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-ink/95 backdrop-blur-md md:hidden">
          <ul className="space-y-1 px-5 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 font-display text-lg hover:bg-panel hover:text-lime ${
                    active === link.id ? "text-lime" : "text-cream"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/resume.pdf"
                download="Utkarsh-Kant-Khare-Resume.pdf"
                className="mt-2 flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 font-semibold text-ink"
              >
                <ArrowDownToLine size={16} aria-hidden />
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
