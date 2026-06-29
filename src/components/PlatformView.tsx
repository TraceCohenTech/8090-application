"use client";

import { motion } from "framer-motion";

const layers = [
  {
    action: "Define",
    desc: "Business intent in plain language",
    products: ["Requirements", "Knowledge Graph", "Specs"],
    color: "#3B82F6",
  },
  {
    action: "Design",
    desc: "Architecture and system planning",
    products: ["System Design", "Data Models", "APIs"],
    color: "#06B6D4",
  },
  {
    action: "Build",
    desc: "AI-generated production code",
    products: ["Code Gen", "Agent Orchestration", "CI/CD"],
    color: "#10B981",
  },
  {
    action: "Verify",
    desc: "Test and validate against intent",
    products: ["Auto Testing", "Regression", "QA"],
    color: "#F59E0B",
  },
  {
    action: "Govern",
    desc: "Audit, comply, and document",
    products: ["Audit Trail", "Compliance", "Documentation"],
    color: "#0A0A0A",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function PlatformView() {
  return (
    <section id="platform" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp} transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-brand-blue">
            The Platform
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            What 8090 actually is
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-md">
            Not another AI coding assistant. A complete operating system for how enterprises will build software.
          </p>
        </motion.div>

        <div className="bg-brand-light rounded-xl border border-brand-border overflow-hidden">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.action}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group"
            >
              <div className={`grid grid-cols-[100px,1fr] md:grid-cols-[140px,200px,1fr] items-center px-5 md:px-6 py-4 ${i < layers.length - 1 ? "border-b border-brand-border" : ""} hover:bg-white transition-colors duration-200`}>
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-150"
                    style={{ backgroundColor: layer.color }}
                  />
                  <span className="text-sm font-semibold text-brand-black">
                    {layer.action}
                  </span>
                </div>
                <span className="hidden md:block text-xs text-brand-slate/80">
                  {layer.desc}
                </span>
                <div className="flex flex-wrap gap-1.5 justify-end md:justify-start">
                  {layer.products.map((product) => (
                    <span
                      key={product}
                      className="px-2.5 py-1 text-[11px] font-medium text-brand-slate bg-white rounded-md border border-brand-border group-hover:border-transparent transition-all duration-200"
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.backgroundColor = `${layer.color}0D`;
                        (e.target as HTMLElement).style.color = layer.color;
                        (e.target as HTMLElement).style.borderColor = `${layer.color}25`;
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.backgroundColor = "";
                        (e.target as HTMLElement).style.color = "";
                        (e.target as HTMLElement).style.borderColor = "";
                      }}
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 flex items-start gap-4 px-1"
        >
          <div className="w-0.5 h-14 bg-gradient-to-b from-brand-blue to-brand-cyan rounded-full shrink-0 mt-1" />
          <p className="font-editorial text-lg md:text-xl italic text-brand-black/80 leading-relaxed">
            Every layer exists. The architecture is already extraordinary.
            What&rsquo;s missing is making that architecture the story the market sees.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
