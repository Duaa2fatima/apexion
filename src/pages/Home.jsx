import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Heroo from "../components/Heroo";
import OurVision from "../components/OurVision";
import FutureVision from "../components/FutureVision";
import Testimonials from "../components/Testinomials";

import ProgressBar from "../components/ProgressBar";
import FAQSection from "../components/FAQSection";
import WhyApexion from "../components/WhyApexion";
import ProductsShowcase from "../components/ProductsShowcase";
import CaseStudySection from "../components/CaseStudySection";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [hash]);

  return (
    <>
      <ProgressBar />
      <Heroo />

      <div style={{ position: "relative", minHeight: "100vh" }}>
        <div style={{ position: "sticky", top: 0, zIndex: 10 }}>
          <WhyApexion />
        </div>

        <div style={{ position: "relative", marginTop: "-1vh", zIndex: 20 }}>
          <OurVision />
        </div>
      </div>

      <ProductsShowcase />
      <FAQSection />
      <FutureVision />
      <CaseStudySection />
      <Testimonials />
    </>
  );
};

export default Home;
