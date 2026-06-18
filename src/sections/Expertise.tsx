"use client";

const expertise = [
  "React Native New Architecture",
  "Fabric & TurboModules",
  "Native Modules",
  "Push Notifications",
  "Deep Linking",
  "Offline-First Applications",
  "Firebase",
  "Performance Optimization",
  "Memory Management",
  "GraphQL",
  "WebSockets",
  "Fastlane",
  "Bitrise",
  "GitHub Actions",
];

export default function Expertise() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold">
          React Native Expertise
        </h2>

        <div className="flex flex-wrap gap-3 mt-10">

          {expertise.map((item) => (
            <span
              key={item}
              className="
              px-4
              py-2
              rounded-full
              bg-white/10
            "
            >
              {item}
            </span>
          ))}

        </div>
      </div>
    </section>
  );
}