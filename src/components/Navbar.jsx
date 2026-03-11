import React from 'react';
import { Cpu } from 'lucide-react';

const Navbar = () => (
  <nav class="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
    <div class="flex items-center gap-3 group cursor-pointer">
      <div class="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center relative">
        <div class="w-4 h-4 rounded-full border border-cyan-400"></div>
      </div>
      <span class="font-black tracking-tighter text-2xl uppercase italic text-white">Apex Digital Systems</span>
    </div>
    <div class="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
      <a href="#" class="hover:text-cyan-400 transition-colors">Services</a>
      <a href="#" class="hover:text-cyan-400 transition-colors">Process</a>
      <button class="bg-cyan-400 text-[#0a0f16] px-6 py-2.5 rounded font-black hover:bg-white transition-all">
        Get a Free Quote
      </button>
    </div>
  </nav>
);

export default Navbar;