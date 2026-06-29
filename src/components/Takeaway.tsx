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
            The product is already revolutionary.{" "}
            <span className="text-brand-slate">
              The story can be just as big.
            </span>
          </h2>

          <p className="mt-6 text-[15px] md:text-base text-brand-slate max-w-xl mx-auto leading-relaxed">
            8090 has the vision, the product, and the partnerships to define how
            regulated enterprises build software in the AI era. The opportunity is
            to communicate less like a dev tool and more like the platform that
            transforms how business gets done. Because that&rsquo;s what it already is.
          </p>

          <div className="w-10 h-0.5 bg-brand-border mx-auto mt-8 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
