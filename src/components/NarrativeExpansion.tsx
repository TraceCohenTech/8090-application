"use client";

import { motion } from "framer-motion";

const critiques = [
  {
    number: "01",
    label: "Expand beyond the developer audience",
    description:
      "8090's product serves CTOs, COOs, and business leaders who define what gets built in plain English. But the current messaging still leads with technical concepts. There's an enormous opportunity to speak directly to the executives who sign enterprise contracts.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M6 7l3 3-3 3M11 13h3" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="3" width="16" height="14" rx="2" stroke="#3B82F6" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    number: "02",
    label: "Own the 'AI-native SDLC' category",
    description:
      "No one else is building a complete control plane for AI-assisted software development in regulated industries. 8090 has the chance to name and define this category before incumbents like ServiceNow, Atlassian, or GitHub try to claim it with bolt-on features.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1" stroke="#3B82F6" strokeWidth="1.5"/>
        <rect x="12" y="2" width="6" height="6" rx="1" stroke="#3B82F6" strokeWidth="1.5"/>
        <rect x="2" y="12" width="6" height="6" rx="1" stroke="#3B82F6" strokeWidth="1.5"/>
        <rect x="12" y="12" width="6" height="6" rx="1" stroke="#3B82F6" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    number: "03",
    label: "Lead with the compliance advantage",
    description:
      "Regulated industries can't use most AI coding tools because they lack audit trails, documentation, and oversight. 8090 solves this. That's not a feature — it's an entire moat. The narrative should make compliance the hero, not a footnote.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 17V10M7 17V7M11 17V4M15 17V8M19 17V2" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function NarrativeExpansion() {
  return (
    <section id="narrative" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Opportunity
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Three ways to expand the narrative
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {critiques.map((item, i) => (
            <motion.div
              key={item.number}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-white rounded-xl p-6 border border-brand-border hover:border-brand-blue/30 hover:shadow-[0_4px_16px_rgba(59,130,246,0.08)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold text-brand-blue/70">
                  {item.number}
                </span>
                <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-[15px] font-semibold text-brand-black mb-2 group-hover:text-brand-blue transition-colors duration-300">
                {item.label}
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                {item.description}
              </p>
              <div className="mt-4 h-0.5 w-6 bg-brand-border group-hover:w-10 group-hover:bg-gradient-to-r group-hover:from-brand-blue group-hover:to-brand-cyan rounded-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
