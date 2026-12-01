import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { GiWeightLiftingUp } from 'react-icons/gi';
import { MdOutlineSelfImprovement, MdWatch } from 'react-icons/md';
import { FaHeartbeat, FaRunning } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Heroo = () => {
  return (
    <section className="relative min-h-screen text-white overflow-hidden">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="hero.mp4" 
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,60,0,0.1)] to-[rgba(0,0,0,0.9)] mix-blend-multiply"></div>
      </div>




      <div className="relative z-10 flex items-center min-h-screen px-5 sm:px-8 md:px-12 lg:px-20 py-10 md:py-0">
        <div className="max-w-7xl">
          <div className="text-left space-y-5 sm:space-y-6">
            <motion.div
              className="text-2xl sm:text-2xl md:text-4xl text-[#E6F0FA]/90 font-bold font-inter"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <TypeAnimation
                sequence={[
                  'Innovation Meets Design.', 1000,
                  'Shaping Future-Ready Spaces.', 1000,
                  'Technology with Purpose.', 1000,
                  'Smart, Sustainable Solutions.', 1000
                ]}
                wrapper="span"
                repeat={Infinity}
                speed={45}
              />

            </motion.div>

            <motion.p
              className="text-lg sm:text-base md:text-lg text-gray-100/90 max-w-2xl mx-auto md:mx-0 leading-relaxed tracking-wide font-inter"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Innovating the digital landscape with intelligence and creativity. Transform your business, unlock new opportunities, and design the web of tomorrow.
            </motion.p>

            <motion.div
              className="inline-block bg-gradient-to-l from-[var(--blue)] to-[var(--black)] text-white px-5 py-2 rounded-full text-sm sm:text-sm md:text-base font-semibold font-inter shadow-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Worldwide Reliability
            </motion.div>

            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4 sm:pt-6">
              <Link
                to="/contact"
                className="bg-gradient-to-l text-center from-[var(--blue)] to-[var(--black)] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base font-poppins shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                Reach Out
              </Link>
              <Link
                to="/about"
                className="border text-center border-[var(--light)] text-[var(--light)] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base font-poppins hover:border-[var(--blue)] hover:shadow-[var(--blue)] transition-all duration-200"
              >
                Explore Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heroo;
