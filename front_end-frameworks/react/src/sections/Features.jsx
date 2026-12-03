import { features } from "../data/features.js";
import FeatureCard from "../components/FeaturesCard.jsx"

export default function Features() {
  return (
    <section id="features-section" className="relative pt-24 pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
          <span aria-hidden="true" className="block text-[8px]">✦</span>
          Features
          <span aria-hidden="true" className="block text-[8px]">✦</span>
        </p>
        <h2 className="max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none">
          Everything You Need to Build
          <span className="block text-violet-300">With powerful AI agents</span>
        </h2>
        <div className="w-full mx-auto mt-12 grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
