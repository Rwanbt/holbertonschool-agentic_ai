import steps from "../data/steps";

export default function About() {
  return (
    <section id="about-section" className="relative pt-24 pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
          <span aria-hidden="true" className="block text-[8px]">✦</span>
          What is Agentic AI?
          <span aria-hidden="true" className="block text-[8px]">✦</span>
        </p>
        <h1 className="text-5xl md:text-5xl font-black tracking-tight leading-none">
          AI that does more than answer
          <span className="block text-violet-300">It acts with purpose</span>
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-left text-slate-300">
          Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached.
        </p>
        <div className="mt-8 grid md:grid-cols-[1fr_1.2fr] justify-center items-center gap-8">
            <div className="p-8 flex flex-col justify-center items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
                <div>
                    <h3 className="text-lg font-bold">traditional</h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.
                    </p>
                </div>
                <div aria-hidden="true" className="w-full h-px bg-slate-800" />
                    <div>
                        <h3 className="text-lg font-bold text-violet-300">Agentic AI</h3>
                        <p className="mt-2 text-sm text-slate-500">
                            Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.
                        </p>
                </div>
            </div>
            <div className="relative mt-4">
            <div aria-hidden="true" className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-violet-500 to-transparent" />
            <ol className="flex flex-col justify-center items-start gap-6">
              {steps.map((step) => (
                <li key={step.number} className="relative pl-12 flex flex-col justify-center items-start text-start">
                  <div aria-hidden="true" className={`absolute left-0 ${step.number === 1 ? "top-1" : "top-0"} w-8 h-8 flex flex-row justify-center items-center text-xs font-black rounded-full bg-violet-500 shadow-lg shadow-violet-500/40`}>
                    {step.number}
                  </div>
                  <h3 className={`${step.number === 1 ? "mt-2" : "mt-1"} font-bold`}>{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
