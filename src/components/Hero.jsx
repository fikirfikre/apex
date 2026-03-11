import React from 'react';
import { Cpu } from 'lucide-react';

const Hero = () => (
  <section class="grid lg:grid-cols-2 gap-16 items-center mb-40 relative z-10">
    <div class="space-y-8 text-left">
      <h1 class="text-6xl md:text-7xl font-black leading-[0.9] tracking-tighter text-white">
        FUTURE-PROOF<br />
        <span class="text-cyan-400 underline decoration-cyan-400/20 underline-offset-8">YOUR BUSINESS</span>
      </h1>
      <p class="text-gray-400 text-xl max-w-lg leading-relaxed">
        We build high-performance websites and custom apps that turn small businesses into local legends.
      </p>
      <div class="flex flex-wrap gap-5">
        <button class="bg-cyan-400 text-black px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:scale-105 transition-all">
          Launch Project
        </button>
        <button class="border-2 border-gray-800 text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:border-cyan-400 transition-all">
          View Work
        </button>
      </div>
    </div>
    <div class="relative flex justify-center">
      <div class="absolute inset-0 bg-cyan-400/10 blur-[120px] rounded-full animate-pulse"></div>
      <Cpu size={380} strokeWidth={0.5} class="text-cyan-400/80 drop-shadow-[0_0_25px_rgba(34,211,238,0.4)]" />
    </div>
  </section>
);

export default Hero;
// import React from "react";

// const Hero = () => {
//   return (
//     <section className="flex flex-col md:flex-row justify-between items-center p-10 bg-gray-900 text-white">
//       <div className="md:w-1/2">
//         <h1 className="text-4xl font-bold mb-4">
//           FUTURE-PROOF YOUR BUSINESS WITH ELITE WEB SOLUTIONS
//         </h1>
//         <p className="mb-6">
//           We build high-performance websites and custom apps turn small businesses into local legends
//         </p>
//         <div className="space-x-4">
//           <button className="bg-cyan-400 text-black px-4 py-2 rounded">
//             Launch Your Project
//           </button>
//           <button className="border border-cyan-400 px-4 py-2 rounded">
//             View Our Work
//           </button>
//         </div>
//       </div>
//       <div className="md:w-1/2">
//         {/* Add brain illustration image or SVG here */}
//       </div>
//     </section>
//   );
// };

// export default Hero;
