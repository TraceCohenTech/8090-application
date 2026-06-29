"use client";

import { motion } from "framer-motion";

const credentials = [
  {
    label: "AI-native operator",
    detail: "I use Claude Code daily to build and ship production applications — dashboards, content tools, data visualizations, marketing sites. This application site is proof. I don't talk about AI transformation. I do it.",
  },
  {
    label: "Full-stack GTM",
    detail: "Product sense from building. Marketing from growing ValueAddVC to 400+ posts. Sales instinct from 16 years of angel investing. Comms DNA from growing up in tech PR. I flex across every function because AI lets me.",
  },
  {
    label: "Enterprise pattern recognition",
    detail: "As an angel investor and advisor, I've helped dozens of companies with positioning, fundraising, go-to-market, and category creation. I know what makes regulated enterprise buyers say yes.",
  },
  {
    label: "Strategic comms in my DNA",
    detail: "Parents built one of the largest tech PR agencies in the country. I founded my own agency. Led comms strategy across fundraising, launches, repositioning, and category creation. I find the gap between what a company is and what the world understands, then close it.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutTrace() {
  return (
    <section id="about" className="py-16 md:py-20 bg-brand-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-10 lg:gap-16 items-start">
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp} transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-cyan">
              Let&rsquo;s Talk
            </span>
            <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-white">
              Trace Cohen
            </h2>
            <p className="text-white/90 text-[15px] mt-4 leading-relaxed">
              I&rsquo;m an AI-native operator, angel investor, and content builder.
              I use Claude Code every day to ship production applications,
              grow audiences, and automate workflows.
            </p>
            <p className="text-white/90 text-[15px] mt-3 leading-relaxed">
              8090 is building the platform I wish existed for every enterprise.
              I want to help take it to market — across product, marketing, sales,
              biz dev, and comms. Not because I can do one of those things well,
              but because AI lets me do all of them at once.
            </p>
            <p className="text-white/90 text-[15px] mt-3 leading-relaxed">
              Chamath said he was &ldquo;waiting for a moment like this.&rdquo;
              So was I. Let&rsquo;s build.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://x.com/Trace_Cohen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                @Trace_Cohen
              </a>
              <a
                href="mailto:t@nyvp.com"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan hover:text-white transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                t@nyvp.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="space-y-3"
          >
            {credentials.map((item, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: "-20px" }}
                variants={fadeUp}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                className="group p-5 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300"
              >
                <h3 className="text-[15px] font-semibold text-white mb-1.5">
                  {item.label}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
