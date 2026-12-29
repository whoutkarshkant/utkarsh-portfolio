"use client";

import { motion } from "framer-motion";

const metrics = [
  {
    value: "8,000",
    label: "Field Sales Representatives Supported",
  },
  {
    value: "50%",
    label: "Increase in Daily Active Users",
  },
  {
    value: "30%",
    label: "Reduction in Onboarding Time",
  },
  {
    value: "$1.8M",
    label: "Revenue Uplift in First Post-Launch Quarter",
  },
];

export default function Impact() {
  return (
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-6">
          {metrics.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -5 }}
              className="border border-white/10 rounded-2xl p-6 bg-white/5"
            >
              <h3 className="text-3xl font-bold text-blue-400">{item.value}</h3>
              <p className="text-gray-400 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
