"use client";

import { motion } from "framer-motion";

const items = [
  {
    category: "AI-Native",
    headline: "I built this website with Claude Code in one session",
    detail: "This isn't a Figma mockup or a Canva template. It's a full Next.js application with framer-motion animations, Tailwind CSS, and 14 custom React components — built, deployed to Vercel, and pushed to GitHub entirely through AI-assisted development. That's not a party trick. That's how I work every day.",
  },
  {
    category: "Content",
    headline: "I run a 400+ post content engine on ValueAddVC.com",
    detail: "ValueAddVC.com has 400+ blog posts, 70+ routes, automated newsletter pipelines, SEO optimization systems, and viral data dashboards — all built and maintained with Claude Code. I've automated subject-line testing (5x CTR improvement), built real-time news feeds, and created content that ranks. I know how to build a content machine from scratch.",
  },
  {
    category: "Data",
    headline: "I build viral dashboards from raw data",
    detail: "Layoffs tracker. Tech IPO pipeline. VC performance analytics. Knicks franchise history. I scrape data, clean it, visualize it, and ship polished interactive dashboards — each one designed, built, and deployed in a single day. This is the kind of data storytelling that drives earned media and builds audience.",
  },
  {
    category: "Growth",
    headline: "I've grown audiences across every channel",
    detail: "Twitter/X content strategy, newsletter growth (Beehiiv), SEO-driven organic traffic, social asset creation with watermarking and brand consistency. I run the full loop: create content, distribute it, measure performance, optimize, repeat. All powered by AI-automated pipelines.",
  },
  {
    category: "Investing",
    headline: "16 years of startup pattern recognition",
    detail: "As an angel investor, I've advised dozens of companies on positioning, go-to-market, fundraising narratives, and category creation. I know what makes enterprise buyers say yes, what makes a Series A story compelling, and what separates products that win categories from products that get acquired.",
  },
  {
    category: "Comms",
    headline: "Strategic communications is literally in my DNA",
    detail: "My parents built one of the largest tech PR agencies in the country. I founded my own agency. I've led comms strategy for dozens of companies across fundraising, product launches, repositioning, and IPO narratives. I know how to find the gap between what a company is and what the world understands it to be, and close it.",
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
            The Evidence
          </span>
          <h2 className="font-editorial text-[1.75rem] md:text-[2rem] mt-2 tracking-[-0.01em] text-brand-black">
            Don&rsquo;t take my word for it. Look at the work.
          </h2>
          <p className="text-brand-slate text-[15px] mt-2 max-w-lg">
            Every one of these is real, live, and built with AI-native workflows.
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
          This is what happens when an operator goes all-in on AI tools.
          Now imagine that operator helping 8090&rsquo;s customers see the same potential.
        </motion.p>
      </div>
    </section>
  );
}
