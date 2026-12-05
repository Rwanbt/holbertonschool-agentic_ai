import { BrainCircuit } from "lucide-react";

export default function Brand({ align = "center" }) {
  const alignment = align === "start" ? "justify-start" : "justify-center";
  return (
    <a className={`flex flex-row ${alignment} items-center gap-2`} href="#top">
      <div className="w-7 h-7 flex flex-row justify-center items-center text-xs font-black rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
        <BrainCircuit className="w-4 h-4" aria-hidden="true" />
      </div>
      <span className="text-sm font-bold">Agentic AI</span>
    </a>
  );
}
