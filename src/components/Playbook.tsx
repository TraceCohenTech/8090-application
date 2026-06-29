"use client";

import { motion } from "framer-motion";

const opportunities = [
  {
    number: "01",
    title: "Be your first customer evangelist",
    description:
      "I already live the AI-native SDLC daily. I can demo Software Factory from a user's perspective, create content around it, and show regulated enterprises what's possible — because I've already experienced the transformation myself.",
    tag: "Product",
  },
  {
    number: "02",
    title: "Build the content engine that drives inbound",
    description:
      "I've built a 400+ post content operation from scratch with AI. I can do the same for 8090 — thought leadership, case studies, data-driven content, SEO, newsletters. Not by hiring an agency. By building the machine myself, with AI, the way 8090's customers should be building software.",
    tag: "Marketing",
  },
  {
    number: "03",
    title: "Open doors at the C-suite level",
    description:
      "After 16 years of angel investing and advising companies through fundraises, pivots, and enterprise sales, I know how to speak CFO, CTO, and COO. I can help 8090 expand beyond dev-tool positioning into the executive conversation where $1M+ deals close.",
    tag: "Sales",
  },
  {
    number: "04",
    title: "Tell the $135M story at the scale it deserves",
    description:
      "Chamath's vision of AI as 'the grand equalizer' is extraordinary. The Series A narrative, the EY partnership, the regulated-industry moat — this is a generational company story. I know how to find the gap between what a company is and what the world understands it to be, then close it.",
    tag: "Comms",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Playbook() {
  return (
    <section id="playbook" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            Day One
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Four things I&rsquo;d do in the first 90 days
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3">
          {opportunities.map((item, i) => (
            <motion.div
              key={item.number}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group relative p-6 rounded-xl border border-brand-border bg-brand-light hover:bg-white hover:border-brand-blue/25 hover:shadow-[0_4px_20px_rgba(59,130,246,0.06)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-brand-blue/70">
                    {item.number}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                  className="text-brand-blue opacity-0 group-hover:opacity-60 translate-x-0 group-hover:translate-x-0.5 transition-all duration-300">
                  <path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-brand-black mb-2 group-hover:text-brand-blue transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
