<script>
  import { BrainCircuit } from "@lucide/svelte";

  let { align = "center" } = $props();

  let alignment = $derived(align === "start" ? "justify-start" : "justify-center");
</script>

<a class={`flex flex-row ${alignment} items-center gap-2`} href="#top">
  <div
    class="w-7 h-7 flex flex-row justify-center items-center text-xs font-black rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40"
  >
    <BrainCircuit class="w-4 h-4" aria-hidden="true" />
  </div>
  <span class="text-sm font-bold">Agentic AI</span>
</a>
