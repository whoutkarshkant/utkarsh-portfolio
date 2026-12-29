"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { fadeIn, stagger } from "@/utils/animations";

const milestones = [
  {
    role: "Associate Consultant",
    company: "Tata Consumer Products Limited - Capgemini",
    period: "Oct 2025 - Present",
    highlights: [
      "Built AI-powered verification workflows with face detection and image comparison in React Native apps.",
      "Integrated modern AI services into enterprise mobile products to improve real-time operational decision making.",
      "Led feature development, mentored junior developers, and drove code quality through reviews and standards.",
    ],
  },
  {
    role: "Senior Analyst",
    company: "Tata Consumer Products Limited - Capgemini",
    period: "Aug 2022 - Sep 2025",
    highlights: [
      "Spearheaded React Native development for large-scale sales applications used by 8,000 field representatives across India.",
      "Increased daily active users by 50% and contributed to a $1.8M revenue uplift in the first post-launch quarter.",
      "Reduced onboarding time by 30% and improved retention from 60% to 85%.",
    ],
  },
  {
    role: "Software Intern",
    company: "Capgemini",
    period: "Feb 2022 - Jul 2022",
    highlights: [
      "Developed React Native asset tracking workflows that reduced processing time by 50%.",
      "Built a reusable npm package that reduced integration effort by 50% across projects.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="py-32" id="experience">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.h2 variants={fadeIn} className="text-4xl font-bold">
            Experience
          </motion.h2>

          <div className="mt-12 relative border-l border-white/20 pl-8">
            {milestones.map((milestone) => (
              <motion.div
                key={`${milestone.role}-${milestone.period}`}
                variants={fadeIn}
                className="relative mb-8 last:mb-0"
              >
                <div className="absolute -left-[43px] top-1 bg-blue-500 rounded-full p-2">
                  <BriefcaseBusiness size={18} />
                </div>

                <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
                  <div className="flex justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold">
                        {milestone.role}
                      </h3>
                      <p className="text-blue-400 mt-1">{milestone.company}</p>
                    </div>
                    <span className="text-gray-400">{milestone.period}</span>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {milestone.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-gray-300">
                        <CheckCircle2
                          size={18}
                          className="text-blue-400 mt-1 shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
