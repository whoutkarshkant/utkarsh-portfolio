"use client";

import { Trophy } from "lucide-react";

const achievements = [
  "Increased Daily Active Users by 40%",
  "Reduced onboarding time by 50%",
  "Supported 20,000+ field representatives",
  "Implemented AI-powered image verification",
  "Built reusable plug-and-play npm package",
  "Led React Native feature development initiatives",
];

export default function Achievements() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold">
          Featured Achievements
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {achievements.map((item) => (
            <div
              key={item}
              className="
              flex
              gap-4
              items-start
              border
              border-white/10
              rounded-xl
              p-5
              bg-white/5
            "
            >
              <Trophy className="text-blue-400 mt-1" />

              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}