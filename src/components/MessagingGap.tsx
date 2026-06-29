"use client";

import { motion } from "framer-motion";

const comparisons = [
  {
    label: "How most people apply",
    current: "Attach a resume. Write a cover letter. Hope the recruiter reads it.",
    label2: "How I apply",
    potential: "Build a production website analyzing the company, deploy it to Vercel, and send the link. This site was built entirely with Claude Code in one session.",
    note: "I don't describe what I can do. I demonstrate it.",
  },
  {
    label: "What most operators know about AI",
    current: "They've tried ChatGPT. Maybe Copilot. They read the newsletters and nod along at conferences.",
    label2: "What I know about AI",
    potential: "I ship production Next.js apps, automate newsletter pipelines, build SEO systems, create data dashboards, and manage deployments — all through Claude Code, every single day.",
    note: "The difference between 'AI-curious' and 'AI-native' is measured in commits.",
  },
  {
    label: "Typical GTM hire",
    current: "Strong in one lane — marketing OR sales OR comms OR product. Needs the rest of the team built around them.",
    label2: "What I offer",
    potential: "Product sense from building. Marketing chops from growing ValueAddVC. Sales instinct from 16 years of angel investing. Comms DNA from growing up in tech PR. All amplified by AI.",
    note: "8090 is hiring fast. A full-stack operator who can flex across functions is a force multiplier.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function MessagingGap() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Difference
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            I&rsquo;m not the typical candidate
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            Most people talk about AI transformation. I live it.
            Here&rsquo;s what that looks like in practice.
          </p>
        </motion.div>

        <div className="space-y-3">
          {comparisons.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-xl border border-brand-border overflow-hidden hover:border-brand-blue/20 transition-colors duration-300"
            >
              <div className="grid md:grid-cols-2">
                <div className="p-5 md:p-6 bg-white border-b md:border-b-0 md:border-r border-brand-border">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-slate/20" />
                    <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-brand-slate">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-sm text-brand-slate leading-relaxed font-medium">
                    {item.current}
                  </p>
                </div>

                <div className="p-5 md:p-6 bg-brand-light">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                    <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-brand-slate">
                      {item.label2}
                    </span>
                  </div>
                  <p className="text-sm text-brand-black leading-relaxed font-medium">
                    {item.potential}
                  </p>
                </div>
              </div>

              <div className="px-5 md:px-6 py-2.5 bg-brand-black/[0.03] border-t border-brand-border">
                <p className="text-[11px] text-brand-blue font-medium">
                  {item.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
