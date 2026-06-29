"use client";

import { motion } from "framer-motion";

const comparisons = [
  {
    current: "The AI-native software factory for regulated enterprises.",
    potential: "Every enterprise will rebuild its software in the next two years. 8090 is the system they'll use to do it safely.",
    note: "The ambition is massive. The tagline could reflect that scale.",
  },
  {
    current: "From business intent to production code, with full audit trail.",
    potential: "Business leaders describe what they want. AI builds it. Every decision is documented. That's not a feature — it's a new paradigm.",
    note: "The audit trail isn't a compliance checkbox. It's the entire competitive moat.",
  },
  {
    current: "Purpose-built applications designed around your workflows.",
    potential: "The era of adapting your business to off-the-shelf software is over. 8090 builds software that adapts to you.",
    note: "Chamath's vision of business leaders 'in the driver's seat' could become the brand voice.",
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
            The Gap
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            The product is bigger than the messaging
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            8090&rsquo;s current copy is clear and accurate. But the vision behind the product
            could speak at a much larger scale.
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
                      8090.ai today
                    </span>
                  </div>
                  <p className="text-sm text-brand-slate leading-relaxed font-medium">
                    &ldquo;{item.current}&rdquo;
                  </p>
                </div>

                <div className="p-5 md:p-6 bg-brand-light">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                    <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-brand-slate">
                      What it could say
                    </span>
                  </div>
                  <p className="text-sm text-brand-black leading-relaxed font-medium">
                    &ldquo;{item.potential}&rdquo;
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
