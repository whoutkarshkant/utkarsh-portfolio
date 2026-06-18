"use client";

const leadershipPoints = [
  "Mentored junior developers",
  "Conducted code reviews",
  "Established engineering best practices",
  "Collaborated with business stakeholders",
  "Led React Native feature initiatives",
  "Guided architecture decisions",
];

export default function Leadership() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold">
          Leadership
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {leadershipPoints.map((point) => (
            <div
              key={point}
              className="
              border
              border-white/10
              rounded-xl
              p-5
              bg-white/5
            "
            >
              {point}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}