"use client";

import { motion, type Variants } from "framer-motion";
import SystemsDiagram from "./SystemsDiagram";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section id="thesis" className="relative hero-gradient-bg overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-50" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 lg:px-16 pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="grid lg:grid-cols-[1fr,420px] gap-10 lg:gap-12 items-center">
          <div>
            <motion.div
              custom={0} initial="hidden" animate="visible" variants={fadeUp}
              className="inline-flex items-center gap-2 mb-5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-slate">
                Application to Join 8090
              </span>
            </motion.div>

            <motion.h1
              custom={1} initial="hidden" animate="visible" variants={fadeUp}
              className="font-editorial text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] leading-[1.08] tracking-[-0.025em] text-brand-black mb-5"
            >
              <span className="whitespace-nowrap">I build with AI</span>{" "}
              <span className="italic bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent whitespace-nowrap">every single day.</span>
            </motion.h1>

            <motion.p
              custom={2} initial="hidden" animate="visible" variants={fadeUp}
              className="text-[17px] md:text-lg text-brand-slate leading-relaxed max-w-[28rem] mb-8"
            >
              I&rsquo;m an operator who uses Claude Code to ship production apps,
              build dashboards, run marketing, and grow audiences. 8090 is building
              the platform I wish existed for every enterprise. I want to help
              take it to market.
            </motion.p>

            <motion.div
              custom={3} initial="hidden" animate="visible" variants={fadeUp}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#what-i-do"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-black text-white text-sm font-medium rounded-full hover:bg-brand-black/90 transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
              >
                See what I build
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1v10m0 0l4-4m-4 4L2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#why-8090"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-brand-border text-brand-black text-sm font-medium rounded-full hover:border-brand-slate/30 hover:bg-white transition-all duration-200"
              >
                Why 8090
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <SystemsDiagram />
          </motion.div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />
    </section>
  );
}
