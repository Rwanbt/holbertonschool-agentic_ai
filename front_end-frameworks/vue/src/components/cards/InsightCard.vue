<script setup>
import { computed } from "vue";

const props = defineProps({
  category: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
});

const layout = computed(() => (props.index === 0 ? "sm:col-span-2" : ""));
</script>

<template>
  <article
    class="group relative min-h-80 rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40 overflow-hidden"
    :class="layout"
  >
    <img
      class="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
      :src="image"
      :alt="title"
      loading="lazy"
      decoding="async"
    >
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"
    />
    <div class="relative min-h-80 p-6 flex flex-col justify-end items-start text-start z-10">
      <span class="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
        {{ category }}
      </span>
      <h3 class="mt-2 text-2xl font-bold">
        {{ title }}
      </h3>
      <p class="max-w-sm mt-1 text-sm text-slate-500">
        {{ description }}
      </p>
    </div>
  </article>
</template>
