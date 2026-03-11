import React from "react";

const Header = () => {
  return (
    <header className="flex justify-between items-center p-6 bg-gray-900 text-white">
      <div className="logo font-bold text-xl">APEX DIGITAL SYSTEMS</div>
      <nav className="space-x-6">
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#testimonials">Testimonials</a>
      </nav>
      <button className="bg-cyan-400 text-black px-4 py-2 rounded">
        Get a Free Quote
      </button>
    </header>
  );
};

export default Header;
