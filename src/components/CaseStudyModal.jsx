import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleX, ArrowUpRight, CheckCircle2, Layers, Target, Lightbulb, TrendingUp } from "lucide-react";

const CaseStudyModal = ({ study, onClose }) => {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="case-study-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b0d13] border border-white/15 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto text-white font-[Poppins]"
          >
            {/* Header Image */}
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={study.image}
                alt={study.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d13] via-black/40 to-transparent" />

              <span className="absolute top-4 left-4 bg-[var(--blue)]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full">
                {study.category}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="absolute top-4 right-4 bg-black/60 hover:bg-[var(--blue)] text-white p-1.5 rounded-full transition"
              >
                <CircleX className="w-6 h-6" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-2">
                  <span>{study.client}</span>
                  <span>•</span>
                  <span>{study.timeline}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {study.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {study.description}
                </p>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#7b96ff] mb-2">
                    <Target className="w-4 h-4" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {study.challenge}
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#7b96ff] mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span>Our Solution</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Results */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#7b96ff] mb-3">
                  <TrendingUp className="w-4 h-4" />
                  <span>Key Results & Impact</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {study.results.map((result) => (
                    <li
                      key={result}
                      className="flex items-start gap-2 text-sm text-gray-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4f7cff] shrink-0 mt-0.5" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack + Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <Layers className="w-4 h-4 text-gray-400 mr-1" />
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-white/10 text-gray-200 px-3 py-1 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-gradient-to-l from-[var(--blue)] to-[var(--black)] border border-[var(--blue)] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition shrink-0"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;
