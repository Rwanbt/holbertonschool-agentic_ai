import {useState, useEffect} from "react";
import InsightCard from "../components/InsightCard.jsx";
import { getinsights } from "../services/insightsService.js"; 

export default function Insights() {
  const [items, setitems] = useState([]);
  const [error, seterror] = useState("");

  useEffect(() => {
    let active = true;

    async function loadInsights() {
      try {
        const data = await getinsights();
        if (active) setitems(data);
      } catch (loadError) {
        if (active) seterror("Unable to load insight at this moment...");
        console.error(loadError);
      }
    }

    loadInsights();
    return () => {active = false; };
  },[]);

  return (
    <section id="insights-section" className="relative pt-24 pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
          <span aria-hidden="true" className="block text-[8px]">✦</span>
          Insights
          <span aria-hidden="true" className="block text-[8px]">✦</span>
        </p>
        <h2 className="max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none">
          Explore Agentic AI
          <span className="block text-violet-300">Through real-world scenes</span>
        </h2>
        <div className="w-full mx-auto mt-12 grid md:grid-cols-3 gap-8">
          {error && <p role="alert" className="text-sm text-slate-500 sm:col-span-2">{error}</p>}
          {items.map((item, index) => 
          <InsightCard
            key={item.title}
            category={item.category}
            title={item.title}
            description={item.description}
            image={item.image}
            index={index}
          />  
          )}
        </div>
      </div>
    </section>
  );
}
