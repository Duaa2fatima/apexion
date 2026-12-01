import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { products } from "../data/products";

const ProductsShowcase = () => {
  return (
    <section
      id="products"
      className="bg-gradient-to-b from-white to-gray-50 py-16 sm:py-20 md:py-24 px-6 sm:px-10 md:px-16 lg:px-20 font-[Poppins]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="mb-12 sm:mb-16 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 mb-3">
            <div className="w-10 md:w-12 h-[2px] bg-[var(--blue)]" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--blue)] to-[var(--black)]">
              Our Flagship Products
            </h2>
            <div className="hidden md:block w-12 h-[2px] bg-[var(--blue)]" />
          </div>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Purpose-built digital platforms engineered by Apexion to power enterprise operations and modern direct-to-consumer commerce.
          </p>
        </motion.div>

        {/* Two Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Product Visual Header */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={`${product.name} preview`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[var(--blue)] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
                    {product.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div className="bg-white/95 backdrop-blur-md rounded-xl px-3.5 py-2 shadow-md h-10 flex items-center">
                      <img
                        src={product.logo}
                        alt={`${product.name} logo`}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Product Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[var(--blue)] text-sm sm:text-base font-medium mb-4">
                    {product.tagline}
                  </p>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-3 gap-3 mb-6 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    {product.highlights.map((item) => (
                      <div key={item.label} className="text-center">
                        <div className="text-sm sm:text-base font-bold text-[var(--blue)]">
                          {item.value}
                        </div>
                        <div className="text-[11px] sm:text-xs text-gray-500">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Features */}
                  <ul className="space-y-2 mb-6">
                    {product.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--blue)] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Actions */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-gradient-to-l from-[var(--blue)] to-[var(--black)] text-white font-semibold px-6 py-2.5 text-sm rounded-full transition-all duration-300 shadow-md hover:scale-105 hover:shadow-lg"
                >
                  <span>{product.btnText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <Link
                  to="/apps"
                  className="inline-flex items-center gap-1.5 border border-[var(--blue)] text-[var(--blue)] hover:bg-[var(--blue)] hover:text-white font-semibold px-5 py-2.5 text-sm rounded-full transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
