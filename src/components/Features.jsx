import React from 'react';
import { Zap, Settings, BarChart3 } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <div class="bg-gray-900/40 border border-gray-800 p-10 rounded-3xl hover:border-cyan-400/50 transition-all group">
    <Icon class="text-cyan-400 mb-6 group-hover:scale-110 transition-transform" size={32} />
    <h3 class="text-2xl font-black mb-4 uppercase text-white">{title}</h3>
    <p class="text-gray-400 leading-relaxed text-sm">{desc}</p>
  </div>
);

const Features = () => (
  <section class="mb-40 relative z-10">
    <div class="grid md:grid-cols-3 gap-8">
      <FeatureCard icon={Zap} title="Custom Design" desc="Unique digital identities built to convert visitors into customers." />
      <FeatureCard icon={Settings} title="Scalable Apps" desc="Internal tools or customer portals built to grow alongside your success." />
      <FeatureCard icon={BarChart3} title="SEO Power" desc="Lightning-fast load speeds and top-tier Google rankings." />
    </div>
  </section>
);

export default Features;