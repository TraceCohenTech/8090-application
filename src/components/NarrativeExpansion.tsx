"use client";

import { motion } from "framer-motion";

const roles = [
  {
    number: "01",
    label: "Product: I build what I pitch",
    description:
      "I don't mock up wireframes and hand them off. I use Claude Code to build full production apps — dashboards, automation pipelines, content tools, data visualizations. I've shipped 45+ projects this way. I understand 8090's product because I live in the AI-native SDLC every day.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M6 7l3 3-3 3M11 13h3" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="3" width="16" height="14" rx="2" stroke="#3B82F6" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    number: "02",
    label: "Marketing & Content: audience-first growth",
    description:
      "I run ValueAddVC.com with 400+ blog posts, automated newsletters, SEO pipelines, and viral data dashboards — all built and maintained with AI. I know how to turn technical depth into content that drives traffic, trust, and inbound leads at scale.",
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
    label: "Sales & Biz Dev: I speak both languages",
    description:
      "16 years as an angel investor means I've sat across the table from founders, CTOs, CFOs, and enterprise buyers. I understand how regulated enterprises buy software, how to navigate procurement, and how to position a product for the C-suite — not just the dev team.",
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
            What I Bring
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Not just one function. The full operator stack.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {roles.map((item, i) => (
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
