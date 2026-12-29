"use client";

import { Trophy } from "lucide-react";

const achievements = [
  "Increased Daily Active Users by 50%",
  "Reduced onboarding time by 30%, improving retention from 60% to 85%",
  "Supported 8,000 field sales representatives across India",
  "Contributed to a $1.8M revenue uplift in the first post-launch quarter",
  "Implemented AI-powered image verification with face detection",
  "Built a reusable plug-and-play npm package, cutting integration effort by 50%",
];

export default function Achievements() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold">Featured Achievements</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {achievements.map((item) => (
            <div
              key={item}
              className="flex gap-4 items-start border border-white/10 rounded-xl p-5 bg-white/5"
            >
              <Trophy className="text-blue-400 mt-1 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
