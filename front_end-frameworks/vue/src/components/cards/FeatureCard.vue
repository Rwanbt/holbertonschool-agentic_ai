<script setup>
defineProps({
  icon: {
    type: [Object, Function],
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
});
</script>

<template>
  <article class="p-8 flex flex-col justify-start items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
    <div class="w-8 h-8 flex flex-row justify-center items-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
      <component
        :is="icon"
        class="w-5 h-5"
        aria-hidden="true"
      />
    </div>
    <h3 class="text-sm font-bold">
      {{ title }}
    </h3>
    <p class="-mt-3 text-sm text-slate-500">
      {{ description }}
    </p>
  </article>
</template>
