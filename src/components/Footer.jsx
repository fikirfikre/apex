// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="p-6 bg-gray-900 text-gray-400 text-center">
      <div className="mb-4">
        &copy; {new Date().getFullYear()} Apex Digital Systems. All rights
        reserved.
      </div>
      <div className="space-x-4">
        <a href="#services" className="hover:text-white">
          Services
        </a>
        <a href="#process" className="hover:text-white">
          Process
        </a>
        <a href="#portfolio" className="hover:text-white">
          Portfolio
        </a>
        <a href="#testimonials" className="hover:text-white">
          Testimonials
        </a>
      </div>
    </footer>
  );
};

export default Footer;
