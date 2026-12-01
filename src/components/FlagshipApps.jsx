import React from "react";
import { motion } from "framer-motion";
import { products } from "../data/products";

const FlagshipApps = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 md:py-24 font-[Poppins]">
      {/* Section Heading */}
      <motion.div
        className="mb-8 sm:mb-10 md:mb-14 flex justify-center items-center flex-col text-center px-4 sm:px-6 md:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3">
          <div className="w-8 sm:w-10 md:w-12 h-[2px] bg-[var(--blue)]" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--blue)] to-[var(--black)]">
            Our Flagship Products
          </h2>
          <div className="hidden md:block w-12 h-[2px] bg-[var(--blue)]" />
        </div>
        <p className="text-black text-sm sm:text-base md:text-xl max-w-2xl leading-relaxed px-2 sm:px-0">
          Innovating enterprise operations and digital commerce through intelligence, design, and purpose.
        </p>
      </motion.div>

      {/* App Cards */}
      <div className="flex flex-col gap-14 sm:gap-20 md:gap-32 items-center justify-center">
        {products.map((app, index) => (
          <motion.div
            key={app.id}
            id={app.id}
            className={`flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-8 sm:gap-10 md:gap-16 px-4 sm:px-6 md:px-10 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* Visual Showcase + Logo Display */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="w-full md:w-[48%] flex justify-center"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden w-full max-w-[440px]">
                <div className="relative h-52 sm:h-60 bg-gray-100 overflow-hidden">
                  <img
                    src={app.image}
                    alt={`${app.name} interface preview`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-100">
                  <img
                    src={app.logo}
                    alt={`${app.name} logo`}
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-xs font-semibold text-[var(--blue)] bg-blue-50 px-3 py-1 rounded-full">
                    {app.category}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Text Content */}
            <div
              className={`w-full md:w-[45%] text-center md:text-left ${
                index % 2 === 0 ? "md:ml-8" : "md:mr-8"
              }`}
            >
              <h3 className="text-xl sm:text-2xl md:text-4xl font-bold mb-1 sm:mb-2 text-gray-900">
                {app.name}
              </h3>

              <div className="flex items-center justify-center md:justify-start mb-6 sm:mb-8 gap-2">
                <img src="/movingIcon.gif" alt="" width={20} className="min-w-[20px]" />
                <p className="text-[var(--blue)] text-sm sm:text-base font-medium">
                  {app.tagline}
                </p>
              </div>

              <p className="text-gray-600 leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
                {app.description}
              </p>

              <ul className="space-y-1 sm:space-y-2 text-gray-700 mb-6 sm:mb-8 text-sm sm:text-base">
                {app.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex justify-center md:justify-start items-start"
                  >
                    <span className="text-[var(--blue)] font-bold mr-2">•</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Visit Website Button */}
              <motion.div transition={{ duration: 0.2, ease: "easeOut" }}>
                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-gradient-to-l from-[var(--blue)] to-[var(--black)] text-white font-semibold px-6 sm:px-7 py-2.5 text-sm sm:text-md rounded-full transition-all duration-300 shadow-md hover:scale-105 hover:shadow-lg"
                >
                  {app.btnText} ↗
                </a>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FlagshipApps;
