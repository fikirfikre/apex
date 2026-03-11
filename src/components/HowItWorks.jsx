// src/components/HowItWorks.jsx
import React from "react";
import { FaLaptopCode, FaMobileAlt, FaRobot } from "react-icons/fa";

const steps = [
  {
    title: "Development",
    desc: "We jump on a call and build your digital solution using the latest tech stack.",
    icon: <FaLaptopCode size={30} />,
  },
  {
    title: "Mobile-First",
    desc: "SSL, encryption, and data protection as standard for mobile and desktop.",
    icon: <FaMobileAlt size={30} />,
  },
  {
    title: "AI-Integrated",
    desc: "Options for chatbots or automated workflows to streamline processes.",
    icon: <FaRobot size={30} />,
  },
];

const HowItWorks = () => {
  return (
    <section id="process" className="p-10 bg-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6">HOW IT WORKS</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="bg-gray-900 p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          >
            <div className="mb-4 text-cyan-400">{step.icon}</div>
            <h3 className="font-bold mb-2">{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
