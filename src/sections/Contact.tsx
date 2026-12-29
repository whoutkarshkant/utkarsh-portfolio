"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { fadeIn, stagger } from "@/utils/animations";

export default function Contact() {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="border border-white/10 rounded-3xl p-10 bg-white/5"
        >
          <motion.h2 variants={fadeIn} className="text-4xl font-bold">
            Let&apos;s Talk
          </motion.h2>

          <motion.p
            variants={fadeIn}
            className="mt-5 max-w-2xl text-gray-400 text-lg"
          >
            I&apos;m interested in senior React Native roles building scalable,
            AI-powered mobile products — remote-first, and open to Bengaluru,
            Hyderabad and Pune.
          </motion.p>

          <motion.p variants={fadeIn} className="mt-4 text-gray-300">
            <a
              href="mailto:utkarshkantkhare@gmail.com"
              className="hover:text-blue-400 transition"
            >
              utkarshkantkhare@gmail.com
            </a>
          </motion.p>

          <div className="flex flex-wrap gap-5 mt-10">
            <ContactLink
              href="mailto:utkarshkantkhare@gmail.com"
              icon={<Mail />}
              text="Email"
            />
            <ContactLink
              href="https://github.com/whoutkarshkant"
              icon={<FaGithub />}
              text="GitHub"
              external
            />
            <ContactLink
              href="https://www.linkedin.com/in/utkarsh-kant-khare/"
              icon={<FaLinkedin />}
              text="LinkedIn"
              external
            />
            <ContactLink
              href="/resume.pdf"
              icon={<Download />}
              text="Download Resume"
              download
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  icon,
  text,
  external,
  download,
}: {
  href: string;
  icon: React.ReactNode;
  text: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "Utkarsh-Kant-Khare-Resume.pdf" } : {})}
      className="flex items-center gap-3 px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 transition"
    >
      {icon}
      {text}
      <ArrowUpRight size={16} />
    </a>
  );
}
