"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Smartphone, Rocket, Download } from "lucide-react";
import { fadeIn, stagger } from "@/utils/animations";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={fadeIn} className="text-blue-400 mb-4">
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Utkarsh Kant Khare
          </motion.h1>

          <motion.h2 variants={fadeIn} className="mt-5 text-2xl text-gray-400">
            Senior React Native Engineer
          </motion.h2>

          <motion.p
            variants={fadeIn}
            className="mt-6 text-gray-400 max-w-xl text-lg leading-relaxed"
          >
            Building scalable mobile applications, AI-powered workflows and
            enterprise solutions using React Native, TypeScript and native
            technologies.
          </motion.p>

          <motion.div variants={fadeIn} className="mt-10 flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition flex gap-2 items-center"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download="Utkarsh-Kant-Khare-Resume.pdf"
              className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition flex gap-2 items-center"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="border border-white/10 rounded-3xl p-8 bg-white/5 backdrop-blur"
        >
          <div className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.png"
              alt="Utkarsh Kant Khare"
              className="w-40 h-40 rounded-3xl object-cover border border-white/20"
            />
          </div>

          <h3 className="text-center mt-6 text-xl font-semibold">
            React Native Engineer
          </h3>
          <p className="text-center text-gray-400 mt-2">
            Building scalable mobile experiences
          </p>

          <div className="mt-8 space-y-5">
            <Stat icon={<Code2 />} title="4.5+ Years" text="Mobile Development" />
            <Stat
              icon={<Smartphone />}
              title="React Native"
              text="Production Apps"
            />
            <Stat icon={<Rocket />} title="Enterprise" text="Solutions" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 items-center">
      <div className="text-blue-400">{icon}</div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-gray-400 text-sm">{text}</p>
      </div>
    </div>
  );
}
