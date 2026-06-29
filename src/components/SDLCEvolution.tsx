"use client";

import { motion } from "framer-motion";

const levels = [
  {
    level: 1,
    name: "Chamath returns to operator mode",
    description: "After years as an allocator, Chamath chose this moment to go all-in as CEO. His words: 'The decisions made in the next few years will set the stage for the next twenty.' That conviction from the top is rare and powerful.",
    status: "signal",
  },
  {
    level: 2,
    name: "AI as 'the grand equalizer'",
    description: "8090's mission isn't to help big companies stay big. It's to 'give everybody a shot' — putting the custom-software edge of the best-run companies in reach of everyone. That's a vision that sells itself if told at the right scale.",
    status: "signal",
  },
  {
    level: 3,
    name: "Regulated industries can't use anything else",
    description: "Healthcare, insurance, life sciences, aerospace, energy, manufacturing, financial services, US government. These industries need audit trails, documentation, and oversight that no other AI tool provides. 8090 isn't competing for developer mindshare. It's the only option for the industries with the most money to spend.",
    status: "moat",
  },
  {
    level: 4,
    name: "EY chose a Series A startup over incumbents",
    description: "EY Americas Technology Consulting didn't partner with Microsoft or Salesforce for this. They chose 8090. That signal — a Big Four firm betting on a startup for production enterprise software — is the kind of validation that closes seven-figure deals.",
    status: "moat",
  },
  {
    level: 5,
    name: "$135M to hire and scale compute",
    description: "The capital is going to two places: people and infrastructure. 8090 is accelerating hiring because demand is outpacing capacity. That's the best problem a startup can have, and it's exactly why I want to be part of it.",
    status: "now",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  signal: { bg: "bg-brand-blue/10", text: "text-brand-blue", label: "Signal" },
  moat: { bg: "bg-brand-green/10", text: "text-brand-green", label: "Moat" },
  now: { bg: "bg-brand-amber/10", text: "text-brand-amber", label: "Right now" },
};

export default function SDLCEvolution() {
  return (
    <section id="why-8090" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            Why 8090
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Five reasons this is the company to join right now
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            I&rsquo;ve been angel investing for 16 years. I know what product-market fit
            looks like. 8090 has it.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[23px] md:left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-brand-blue via-brand-green to-brand-amber" />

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
                  <div className="relative z-10 shrink-0 w-[46px] md:w-[54px] h-[46px] md:h-[54px] rounded-xl bg-white border border-brand-border flex items-center justify-center group-hover:border-brand-blue/30 transition-colors duration-300">
                    <span className="text-lg md:text-xl font-editorial font-semibold text-brand-black">
                      {item.level}
                    </span>
                  </div>

                  <div className="flex-1 rounded-xl border border-brand-border bg-white p-4 md:p-5 group-hover:border-brand-blue/20 group-hover:shadow-[0_2px_12px_rgba(59,130,246,0.05)] transition-all duration-300">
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
            Chamath said it: &ldquo;I was waiting for a moment like this to return to a full-time
            operating role.&rdquo; I feel the same way. This is the moment. This is the company.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
