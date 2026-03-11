import React from 'react';

import { Cpu, Zap, Settings, BarChart3 } from "lucide-react";
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <div className="bg-[#0a0f16] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">

      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] glow-effect"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center relative">
            <div className="w-4 h-4 rounded-full border border-cyan-400 animate-ping absolute"></div>
            <div className="w-4 h-4 rounded-full border border-cyan-400"></div>
          </div>
          <span className="font-black tracking-tighter text-2xl uppercase italic">
            Apex Digital Systems
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
          <a href="#" className="hover:text-cyan-400 transition-colors">
            Services
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            Process
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            Portfolio
          </a>
          <button className="bg-cyan-400 text-[#0a0f16] px-6 py-2.5 rounded font-black hover:bg-white transition-all">
            Get a Free Quote
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 py-16">

        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center mb-40">
          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl font-black leading-[0.9] tracking-tighter">
              FUTURE-PROOF <br />
              <span className="text-cyan-400 underline decoration-cyan-400/20 underline-offset-8">
                YOUR BUSINESS
              </span>
            </h1>

            <p className="text-gray-400 text-xl max-w-lg leading-relaxed">
              We build high-performance websites and custom apps that turn
              small businesses into local legends.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-cyan-400 text-black px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:scale-105 transition-all">
                Launch Project
              </button>

              <button className="border-2 border-gray-800 px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:border-cyan-400 transition-all">
                View Work
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-cyan-400/20 blur-[100px] rounded-full"></div>
              <Cpu className="w-full h-full text-cyan-400/80" strokeWidth={0.5} />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="mb-40">
          <h2 className="text-xs font-bold tracking-[0.4em] text-cyan-500/60 uppercase mb-12 flex items-center gap-4">
            What we do <span className="h-[1px] w-20 bg-cyan-500/20"></span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="glass p-10 rounded-3xl">
              <Zap className="text-cyan-400 mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase">
                Custom Design
              </h3>
              <p className="text-gray-400 text-sm">
                Unique digital identities built to convert visitors into customers.
              </p>
            </div>

            <div className="glass p-10 rounded-3xl border-cyan-400/40">
              <Settings className="text-cyan-400 mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase text-cyan-400">
                Scalable Apps
              </h3>
              <p className="text-gray-400 text-sm">
                Internal tools or customer portals built to grow alongside your business.
              </p>
            </div>

            <div className="glass p-10 rounded-3xl">
              <BarChart3 className="text-cyan-400 mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase">
                SEO Power
              </h3>
              <p className="text-gray-400 text-sm">
                Lightning-fast load speeds and top-tier Google rankings.
              </p>
            </div>

          </div>
        </section>

        <section>
            <CTASection/>
        </section>

      </main>

      {/* Footer */}
      <footer className="text-center py-10 text-gray-600 text-[10px] tracking-widest uppercase border-t border-gray-900 mt-20">
        © 2026 Apex Digital Systems. All rights reserved.
      </footer>

    </div>
  );
}