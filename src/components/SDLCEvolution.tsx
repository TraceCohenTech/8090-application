"use client";

import { motion } from "framer-motion";

const levels = [
  {
    level: 1,
    name: "AI-assisted coding",
    description: "Developers use copilots to autocomplete code. Productivity improves, but the SDLC stays the same. No oversight, no audit trail. This is where 95% of the market is stuck today.",
    status: "now",
  },
  {
    level: 2,
    name: "AI-generated features",
    description: "AI generates entire features from specs. But business leaders still can't participate in defining requirements directly. The translation layer between business and engineering remains.",
    status: "now",
  },
  {
    level: 3,
    name: "Business-defined software",
    description: "Business leaders describe what they need in plain English. AI translates intent to architecture, code, and tests. The knowledge graph preserves institutional context. This is where 8090 operates today.",
    status: "8090",
  },
  {
    level: 4,
    name: "Autonomous development with oversight",
    description: "AI agents handle the full development lifecycle autonomously. Business leaders review and approve at checkpoints. Every decision is documented. Compliance is built into the workflow, not bolted on.",
    status: "emerging",
  },
  {
    level: 5,
    name: "Continuous enterprise evolution",
    description: "Software continuously adapts to changing business needs. The system knows your processes, your compliance requirements, your institutional knowledge. Software evolves as fast as your business does.",
    status: "future",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  now: { bg: "bg-brand-slate/10", text: "text-brand-slate", label: "Industry today" },
  "8090": { bg: "bg-brand-blue/10", text: "text-brand-blue", label: "8090 today" },
  emerging: { bg: "bg-brand-cyan/10", text: "text-brand-cyan", label: "Emerging" },
  future: { bg: "bg-brand-amber/10", text: "text-brand-amber", label: "Future" },
};

export default function SDLCEvolution() {
  return (
    <section id="evolution" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Vision
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Five levels of AI-native software development
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            Like self-driving levels for autonomous vehicles. Most companies are at Level 1.
            8090 is already operating at Level 3 and building for Level 5.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[23px] md:left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-brand-slate via-brand-blue to-brand-amber" />

          <div className="space-y-2">
            {levels.map((item, i) => {
              const status = statusColors[item.status];
              return (
                <motion.div
                  key={item.level}
                  initial="hidden" whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="group relative flex gap-4 md:gap-5"
                >
                  <div className={`relative z-10 shrink-0 w-[46px] md:w-[54px] h-[46px] md:h-[54px] rounded-xl bg-white border flex items-center justify-center transition-colors duration-300 ${item.status === "8090" ? "border-brand-blue/50 shadow-[0_0_12px_rgba(59,130,246,0.15)]" : "border-brand-border group-hover:border-brand-blue/30"}`}>
                    <span className="text-lg md:text-xl font-editorial font-semibold text-brand-black">
                      {item.level}
                    </span>
                  </div>

                  <div className={`flex-1 rounded-xl border bg-white p-4 md:p-5 transition-all duration-300 ${item.status === "8090" ? "border-brand-blue/30 shadow-[0_2px_12px_rgba(59,130,246,0.08)]" : "border-brand-border group-hover:border-brand-blue/20 group-hover:shadow-[0_2px_12px_rgba(59,130,246,0.05)]"}`}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-[15px] font-semibold text-brand-black">
                        {item.name}
                      </h3>
                      <span className={`text-[10px] font-semibold tracking-[0.06em] uppercase px-2 py-0.5 rounded-full ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 flex items-start gap-3"
        >
          <div className="w-0.5 h-10 bg-gradient-to-b from-brand-blue to-brand-cyan rounded-full shrink-0 mt-0.5" />
          <p className="text-sm text-brand-slate leading-relaxed max-w-lg">
            This framework could define the entire category. Right now it&rsquo;s implicit in the product.
            Making it explicit would give 8090 the narrative infrastructure to own the conversation for a decade.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
