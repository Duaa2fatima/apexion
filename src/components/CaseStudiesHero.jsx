import React from "react";
import { motion } from "framer-motion";

const CaseStudiesHero = () => {
  return (
    <section
      className="relative py-20 sm:py-24 md:py-36 px-6 sm:px-12 md:px-20 lg:px-20 text-left border-b border-[#1b2e1b]"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 20, 80, 0.4), rgba(0, 0, 0, 0.9)), url('line-vector.svg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-[var(--blue)]/20 border border-[var(--blue)]/40 text-[#a0b4ff] text-xs font-semibold px-4 py-1.5 rounded-full mb-5"
      >
        <span className="w-1.5 h-1.5 bg-[#4f7cff] rounded-full animate-pulse" />
        Insights & Impact
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4f7cff] to-[#f8faf9] mb-4 sm:mb-5 leading-tight"
      >
        Case Studies
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="max-w-2xl text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed"
      >
        Explore how Apexion transforms complex challenges into scalable, innovative solutions
        — across enterprise software, e-commerce, AI, and digital infrastructure.
      </motion.p>
    </section>
  );
};

export default CaseStudiesHero;
