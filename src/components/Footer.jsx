
import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[var(--black)] text-[var(--light)] pt-16 pb-8 px-6 md:px-16 lg:px-28 font-[Poppins]">

      {/* Logo */}
      <div className="max-w-7xl mx-auto mb-10">
        <Link to="/">
          <img
            src="/logo.png"
            alt="Apexion Logo"
            className="h-12 md:h-16"
          />
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Our Products */}
        <div>
          <h3 className="font-semibold mb-4 text-lg border-l-4 pl-3"
            style={{ borderColor: "var(--blue)" }}>
            Our Products
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="https://eliv-store.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--blue)] transition"
              >
                eLiv Store
              </a>
            </li>
            <li>
              <a
                href="https://strativa-solutions.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--blue)] transition"
              >
                Strativa ERP
              </a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-4 text-lg border-l-4 pl-3"
            style={{ borderColor: "var(--blue)" }}>
            Company
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/about"
                className="hover:text-[var(--blue)] transition">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/case-studies"
                className="hover:text-[var(--blue)] transition">
                Case Studies
              </Link>
            </li>

            <li>
              <Link to="/contact"
                className="hover:text-[var(--blue)] transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-semibold mb-4 text-lg border-l-4 pl-3"
            style={{ borderColor: "var(--blue)" }}>
            Explore
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link
                to="/apps"
                className="hover:text-[var(--blue)] transition"
              >
                Our Solutions
              </Link>
            </li>
            <li>
              <Link
                to="/#products"
                className="hover:text-[var(--blue)] transition"
              >
                Product Overview
              </Link>
            </li>
            <li>
              <Link
                to="/#case-studies"
                className="hover:text-[var(--blue)] transition"
              >
                Latest Updates
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold mb-4 text-lg border-l-4 pl-3"
            style={{ borderColor: "var(--blue)" }}>
            Connect With Us
          </h3>

          <p className="text-sm text-gray-400 mb-5">
            Follow us on social media.
          </p>

          <div className="flex space-x-4">
            <a href="https://www.facebook.com/apexionltd"
              target="_blank" rel="noopener noreferrer"
              aria-label="Apexion on Facebook"
              className="bg-[#111] hover:bg-[var(--blue)] text-white p-3 rounded-full transition">
              <FaFacebookF />
            </a>

            <a href="https://www.instagram.com/apexionagency"
              target="_blank" rel="noopener noreferrer"
              aria-label="Apexion on Instagram"
              className="bg-[#111] hover:bg-[var(--blue)] text-white p-3 rounded-full transition">
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/company/apexionltd"
              target="_blank" rel="noopener noreferrer"
              aria-label="Apexion on LinkedIn"
              className="bg-[#111] hover:bg-[var(--blue)] text-white p-3 rounded-full transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div
        className="max-w-7xl mx-auto mt-12 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 gap-4"
        style={{ borderColor: "var(--blue)" }}
      >
        <p>© 2026 Apexion Ltd. All Rights Reserved.</p>
        <p>Powered by Apexion</p>
      </div>

    </footer>
  );
};

export default Footer;
