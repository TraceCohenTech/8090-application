"use client";

import { motion } from "framer-motion";

const currentItems = [
  { text: "PR & comms background", sub: "Strategic narrative, category creation" },
  { text: "Angel investor network", sub: "16 years, dozens of companies" },
  { text: "Content & audience builder", sub: "400+ posts, newsletters, SEO" },
  { text: "Enterprise sales instinct", sub: "C-suite positioning & procurement" },
];

const nextItems = [
  { text: "AI-native builder", sub: "Ships production code daily with Claude Code" },
  { text: "Full-stack GTM operator", sub: "Product, marketing, sales, biz dev" },
  { text: "Data storytelling", sub: "Viral dashboards & market intelligence" },
  { text: "8090 power user in waiting", sub: "Already lives in the AI-native SDLC" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function CurrentVsNext() {
  return (
    <section id="gaps" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Full Picture
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Traditional strengths, amplified by AI
          </h2>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid md:grid-cols-2 overflow-hidden rounded-xl border border-brand-border"
        >
          <div className="p-6 md:p-8 bg-white">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
              <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-brand-slate">
                Foundation
              </span>
            </div>
            <div className="space-y-3.5">
              {currentItems.map((item, i) => (
                <div key={i} className="group flex items-start gap-3 py-1">
                  <span className="text-brand-cyan mt-0.5 text-xs leading-none">&#10003;</span>
                  <div>
                    <span className="text-sm font-medium text-brand-black group-hover:text-brand-blue transition-colors duration-200 block">
                      {item.text}
                    </span>
                    <span className="text-xs text-brand-slate">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8 bg-brand-black text-white">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-white/80">
                AI Multiplier
              </span>
            </div>
            <div className="space-y-3.5">
              {nextItems.map((item, i) => (
                <div key={i} className="group flex items-start gap-3 py-1">
                  <span className="text-brand-blue mt-0.5 text-xs leading-none">&#10230;</span>
                  <div>
                    <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200 block">
                      {item.text}
                    </span>
                    <span className="text-xs text-white/70">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
