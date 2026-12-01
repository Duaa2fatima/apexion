
import React from "react";
import { motion } from "framer-motion";

const CaseStudiesCards = ({ study, index, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col justify-between"
    >
      <div>
        {/* Image Area */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={study.image}
            alt={study.title}
            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-black/45 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {study.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs font-medium text-[var(--blue)] mb-1">
            {study.timeline}
          </p>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[var(--blue)] transition-colors duration-300">
            {study.title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
            {study.description}
          </p>

          {study.results?.length > 0 && (
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 mb-5">
              <p className="text-xs font-semibold text-gray-800 mb-1">
                Impact Highlight
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {study.results[0]}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Button */}
      <div className="px-6 pb-6">
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-gradient-to-r from-[var(--blue)] to-[var(--black)] text-white text-sm font-semibold py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[var(--blue)]/30"
          onClick={() => onSelect?.(study)}
        >
          View Case Study →
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CaseStudiesCards;
