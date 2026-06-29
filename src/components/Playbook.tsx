"use client";

import { motion } from "framer-motion";

const opportunities = [
  {
    number: "01",
    title: "Name and own the category before incumbents do",
    description:
      "ServiceNow, Atlassian, and GitHub will all bolt on AI features and claim the 'AI-native SDLC' space. 8090 has the product depth to define the category first — but only if the narrative moves faster than the competition.",
    tag: "Positioning",
  },
  {
    number: "02",
    title: "Build the executive content engine",
    description:
      "CTOs and CIOs at regulated enterprises need education on what AI-native development looks like in their industry. 8090 can become the authoritative voice through thought leadership, case studies, and a framework that executives adopt as their own.",
    tag: "Content",
  },
  {
    number: "03",
    title: "Turn the EY partnership into a narrative weapon",
    description:
      "A Big Four consulting firm choosing a Series A startup over established platforms is extraordinary signal. That story — told through joint case studies, co-branded content, and speaking engagements — could accelerate enterprise trust faster than any ad campaign.",
    tag: "Credibility",
  },
  {
    number: "04",
    title: "Make Chamath's vision the brand voice",
    description:
      "Business leaders in the driver's seat. Software that adapts to you, not the other way around. Institutional knowledge that never walks out the door. These aren't product features — they're a worldview. That worldview should be the brand.",
    tag: "Vision",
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
            The Playbook
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Four moves to own the narrative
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
