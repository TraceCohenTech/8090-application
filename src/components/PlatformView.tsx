"use client";

import { motion } from "framer-motion";

const layers = [
  {
    action: "Production Apps",
    desc: "Full-stack Next.js + Vercel",
    products: ["Dashboards", "Data Tools", "Landing Pages"],
    color: "#3B82F6",
  },
  {
    action: "Content Engine",
    desc: "Automated publishing pipeline",
    products: ["Blog Posts", "Newsletters", "SEO Pipelines"],
    color: "#06B6D4",
  },
  {
    action: "Data & Research",
    desc: "Scraping, analysis, visualization",
    products: ["Market Data", "Trend Analysis", "Viral Charts"],
    color: "#10B981",
  },
  {
    action: "Go-to-Market",
    desc: "Positioning, outreach, growth",
    products: ["Audience Building", "Social Content", "Outreach"],
    color: "#F59E0B",
  },
  {
    action: "Ops & Infra",
    desc: "CI/CD, monitoring, automation",
    products: ["Vercel Deploy", "GitHub Actions", "Cron Jobs"],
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
            My Stack
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            What I build with Claude Code every week
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-md">
            Not experiments. Not side projects. Production systems that serve real users, generate real traffic, and create real value.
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
              <div className={`grid grid-cols-[120px,1fr] md:grid-cols-[160px,200px,1fr] items-center px-5 md:px-6 py-4 ${i < layers.length - 1 ? "border-b border-brand-border" : ""} hover:bg-white transition-colors duration-200`}>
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
            This is what one person can do when AI is the co-pilot.
            Imagine what 8090&rsquo;s Software Factory does for an enterprise team of hundreds.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
