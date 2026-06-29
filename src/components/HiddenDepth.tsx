"use client";

import { motion } from "framer-motion";

const items = [
  {
    category: "Knowledge",
    headline: "They built a living institutional knowledge graph",
    detail: "Upload institutional knowledge once and it becomes a living knowledge graph that survives employee turnover. This solves the biggest hidden cost in enterprise software: tribal knowledge that walks out the door. Most enterprises lose millions annually to undocumented processes.",
  },
  {
    category: "Governance",
    headline: "Every AI decision has a paper trail",
    detail: "8090 doesn't just generate code — it documents why every decision was made, creating a full audit trail from business intent to production deployment. For regulated industries (healthcare, financial services, government), this isn't nice-to-have. It's the only way AI coding tools become usable.",
  },
  {
    category: "Enterprise",
    headline: "EY is already building with them",
    detail: "EY Americas Technology Consulting chose 8090 to 'deliver complete, commercially deployable solutions.' Not prototypes. Not demos. Production software for real enterprise clients. That validation from a Big Four firm is extraordinary signal for a Series A company.",
  },
  {
    category: "Leadership",
    headline: "Chamath built this for a reason",
    detail: "Chamath Palihapitiya didn't just invest — he co-founded. The former Facebook VP of Growth sees AI-native software development as the next platform shift. His thesis: business leaders should define software in plain English, not be hostage to development timelines and translation layers.",
  },
  {
    category: "Moat",
    headline: "They're not competing with GitHub Copilot",
    detail: "Copilot helps developers write code faster. 8090 reimagines the entire SDLC so that business leaders define what gets built, AI agents build it, and every step is documented and auditable. It's not a code completion tool. It's a control plane for a new era of software development.",
  },
  {
    category: "Timing",
    headline: "The regulated market is locked out of the AI revolution",
    detail: "Healthcare, financial services, government, manufacturing — these industries can't use most AI tools because of compliance requirements. 8090 is the first platform that lets them participate safely. That's not a niche. That's the majority of enterprise software spending.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function HiddenDepth() {
  return (
    <section id="depth" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Depth
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            What most people don&rsquo;t know about 8090
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            Ask a CTO what 8090 does. Most can&rsquo;t answer yet.
            That&rsquo;s 100% opportunity.
          </p>
        </motion.div>

        <div className="space-y-2">
          {items.map((item, i) => (
            <motion.details
              key={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group rounded-xl border border-brand-border bg-brand-light hover:bg-white hover:border-brand-blue/20 transition-all duration-300 overflow-hidden"
            >
              <summary className="flex items-center gap-4 px-5 md:px-6 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-brand-blue bg-brand-blue/[0.07] px-2 py-0.5 rounded-full shrink-0 w-[90px] text-center">
                  {item.category}
                </span>
                <span className="text-[15px] font-semibold text-brand-black flex-1">
                  {item.headline}
                </span>
                <svg
                  width="16" height="16" viewBox="0 0 16 16" fill="none"
                  className="text-brand-slate/50 shrink-0 transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 pt-0">
                <div className="pl-[106px] md:pl-[106px]">
                  <p className="text-sm text-brand-slate leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </motion.details>
          ))}
        </div>

        <motion.p
          initial="hidden" whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-6 text-sm text-brand-slate max-w-lg"
        >
          Each of these would be a defining story at any other startup.
          Together, they&rsquo;re an extraordinary narrative waiting to be told more loudly.
        </motion.p>
      </div>
    </section>
  );
}
