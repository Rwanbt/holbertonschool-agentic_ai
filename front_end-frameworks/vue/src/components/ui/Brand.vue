<script setup>
import { computed } from "vue";
import { BrainCircuit } from "lucide-vue-next";

const props = defineProps({
  align: {
    type: String,
    default: "center",
  },
});

const alignment = computed(() => (props.align === "start" ? "justify-start" : "justify-center"));
</script>

<template>
  <a
    class="flex flex-row items-center gap-2"
    :class="alignment"
    href="#top"
  >
    <div class="w-7 h-7 flex flex-row justify-center items-center text-xs font-black rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
      <BrainCircuit
        class="w-4 h-4"
        aria-hidden="true"
      />
    </div>
    <span class="text-sm font-bold">Agentic AI</span>
  </a>
</template>
