import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import { features } from "../../data/features.js";
import FeatureCard from "../cards/FeatureCard.jsx";

export default function Features() {
  return (
    <section id="features-section" className="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center bg-black overflow-hidden">
      <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>Features</SectionBadge>
        <SectionTitle first="Everything You Need to Build" second="With powerful AI agents" />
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
