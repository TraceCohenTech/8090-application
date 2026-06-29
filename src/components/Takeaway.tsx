"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Takeaway() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)"
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 md:px-10 lg:px-16 text-center">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <div className="w-10 h-0.5 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mb-8 rounded-full" />

          <h2 className="font-editorial text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] leading-[1.2] tracking-[-0.02em] text-brand-black">
            You&rsquo;re not just hiring a resume.{" "}
            <span className="text-brand-slate">
              You&rsquo;re hiring someone who already lives in the world you&rsquo;re building.
            </span>
          </h2>

          <p className="mt-6 text-[15px] md:text-base text-brand-slate max-w-xl mx-auto leading-relaxed">
            I build with AI every day. I understand your customers because I am one.
            I can do product, marketing, sales, biz dev, and comms — not because I&rsquo;ve
            read about them, but because I&rsquo;ve done them all, amplified by the same
            kind of tools 8090 is bringing to the enterprise.
          </p>

          <div className="w-10 h-0.5 bg-brand-border mx-auto mt-8 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
