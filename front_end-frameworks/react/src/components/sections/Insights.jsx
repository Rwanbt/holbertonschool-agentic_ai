import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import { useState, useEffect } from "react";
import InsightCard from "../cards/InsightCard.jsx";
import { getinsights } from "../../services/insightsService.js";

export default function Insights() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadInsights() {
      try {
        const data = await getinsights();
        if (active) setItems(data);
      } catch (loadError) {
        if (active) setError("Unable to load insights at the moment...");
        console.error(loadError);
      }
    }

    loadInsights();
    return () => { active = false; };
  }, []);

  return (
    <section id="insights-section" className="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>Insights</SectionBadge>
        <SectionTitle first="Explore Agentic AI" second="Through real-world scenes" />
        <div id="insights-grid" className="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {error && <p role="alert" className="text-sm text-slate-500 sm:col-span-2">{error}</p>}
          {items.map((item, index) => (
            <InsightCard
              key={item.title}
              category={item.category}
              title={item.title}
              description={item.description}
              image={item.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
