import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Ribbon, Target, Lightbulb, TrendingUp, ArrowRight } from "lucide-react";
import { caseStudies } from "../data/caseStudies";
import CaseStudyModal from "./CaseStudyModal";

const CaseStudySection = () => {
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <section
      id="case-studies"
      className="bg-gradient-to-b from-[#0b0d13] via-[#111827] to-[#0b0d13] text-white py-20 px-6 sm:px-10 md:px-16 lg:px-24 font-[Poppins]"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 20, 80, 0.25), rgba(0, 0, 0, 0.9)), url('/line-vector.svg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center text-[12px] mb-8 gap-2">
          <Ribbon className="text-blue-800" />
          <p className="text-white/80">Proven Delivery & Impact</p>
        </div>

        {/* Heading Row */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-[2px] bg-[var(--blue)]" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4f7cff] to-[var(--light)]">
                Featured Case Studies
              </h2>
            </div>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              See how Apexion solves complex operational and commerce challenges with scalable engineering, clear architecture, and measurable business results.
            </p>
          </div>

          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 self-start md:self-auto border border-white/20 hover:border-[var(--blue)] bg-white/5 hover:bg-[var(--blue)]/30 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shrink-0"
          >
            <span>All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 hover:border-[var(--blue)]/60 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Preview Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d13] via-black/30 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-[var(--blue)]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full">
                      {study.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="text-xs text-[#8da8ff] font-medium mb-1">
                      {study.client} · {study.timeline}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#7b96ff] transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {study.description}
                    </p>
                  </div>

                  {/* Challenge / Solution / Results Summary */}
                  <div className="space-y-3 pt-2 border-t border-white/10 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Target className="w-4 h-4 text-[#4f7cff] shrink-0 mt-1" />
                      <p className="text-gray-300">
                        <span className="text-white font-semibold">Challenge: </span>
                        {study.challenge}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-[#4f7cff] shrink-0 mt-1" />
                      <p className="text-gray-300">
                        <span className="text-white font-semibold">Solution: </span>
                        {study.solution}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <TrendingUp className="w-4 h-4 text-[#4f7cff] shrink-0 mt-1" />
                      <p className="text-gray-300">
                        <span className="text-white font-semibold">Key Result: </span>
                        {study.results[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="w-full bg-gradient-to-r from-[var(--blue)] to-[var(--black)] border border-white/15 hover:border-[#4f7cff] text-white text-sm font-semibold py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[var(--blue)]/30"
                >
                  View Full Case Study →
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
};

export default CaseStudySection;
