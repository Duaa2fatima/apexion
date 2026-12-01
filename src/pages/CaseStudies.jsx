import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import ProgressBar from "../components/ProgressBar";
import CaseStudiesCards from "../components/CaseStudiesCards";
import CaseStudiesHero from "../components/CaseStudiesHero";
import CaseStudyModal from "../components/CaseStudyModal";
import { caseStudies } from "../data/caseStudies";

const CaseStudies = () => {
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedStudy, setSelectedStudy] = useState(null);

  const categories = ["All", ...new Set(caseStudies.map((s) => s.category))];

  const filteredStudies =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((s) => s.category === activeFilter);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="font-[Poppins] text-gray-100 bg-gradient-to-b from-[#0b0d13] via-[#111827] to-[#0b0d13] overflow-hidden">
      <ProgressBar />
      <CaseStudiesHero />


      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-8 pb-2">
        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-full border transition-all duration-300 ${activeFilter === cat
                ? "bg-[var(--blue)] text-white border-[var(--blue)] shadow-lg shadow-[var(--blue)]/30"
                : "bg-white/5 text-gray-300 border-white/10 hover:border-[var(--blue)]/50 hover:text-white"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-10 sm:py-12">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredStudies.map((study, index) => (
            <CaseStudiesCards
              key={study.id}
              study={study}
              index={index}
              onSelect={setSelectedStudy}
            />
          ))}
        </motion.div>

        {filteredStudies.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No case studies found for this category.
          </div>
        )}
      </section>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />

      {/* CTA Section */}
      <section
        className="py-16 sm:py-20 px-6 sm:px-12 md:px-20 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 20, 80, 0.5), rgba(0, 0, 0, 0.8)), url('/line-vector.svg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">
            Let's collaborate to turn your vision into a transformative digital solution.
            Reach out and let's start something remarkable together.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gradient-to-l from-[var(--blue)] to-[var(--black)] text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-md hover:scale-105 hover:shadow-lg hover:shadow-[var(--blue)]/30 text-sm sm:text-base"
          >
            Get in Touch →
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default CaseStudies;
