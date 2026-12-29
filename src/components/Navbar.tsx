"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let mostVisibleId = "";
        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleId = entry.target.id;
          }
        });
        if (maxRatio > 0 && mostVisibleId) {
          setActiveSection(mostVisibleId);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -50% 0px",
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      }
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const getNavItemClassName = (id: string) =>
    activeSection === id
      ? "text-white"
      : "text-gray-300 hover:text-white transition";

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur bg-black/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#hero"
          aria-label="Utkarsh Kant Khare — home"
          className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center font-bold text-sm hover:text-blue-400"
        >
          UK
        </a>

        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={getNavItemClassName(item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/whoutkarshkant"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-blue-400 transition"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/utkarsh-kant-khare/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="/resume.pdf"
            download="Utkarsh-Kant-Khare-Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition text-sm"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        <button
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 bg-black">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`block ${getNavItemClassName(item.id)}`}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="flex items-center gap-2 text-gray-300"
            href="/resume.pdf"
            download="Utkarsh-Kant-Khare-Resume.pdf"
            onClick={() => setOpen(false)}
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}
