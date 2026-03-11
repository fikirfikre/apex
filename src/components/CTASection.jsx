// src/components/CTASection.jsx
import React from "react";

const CTASection = () => {
  return (
    <section className="p-10 bg-gray-900 text-white flex flex-col md:flex-row gap-10">
      {/* Form */}
      <div className="md:w-1/2 bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">Book a Discovery Call</h3>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="p-3 rounded bg-gray-700 text-white"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-gray-700 text-white"
          />
          <button
            type="submit"
            className="bg-cyan-400 text-black p-3 rounded font-bold"
          >
            Book a 15-minute Discovery Call
          </button>
        </form>
      </div>

      {/* Quote / Side Text */}
      <div className="md:w-1/2 flex flex-col justify-center gap-4">
        <blockquote className="bg-gray-800 p-6 rounded-lg shadow-md italic">
          “We believe small businesses deserve the best tech solutions without
          the corporate price tag. Our mission is to give you access to the
          latest digital tools and AI-powered apps.”
        </blockquote>
        <div className="text-cyan-400 font-bold text-xl">
          STOP LOSING LEADS TO OUTDATED TECH. LET'S TALK
        </div>
      </div>
    </section>
  );
};

export default CTASection;
