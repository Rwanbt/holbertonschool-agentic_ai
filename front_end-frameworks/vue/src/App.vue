<script setup>
import { Sparkles, ArrowRight, Rocket } from "lucide-vue-next";
</script>

<template>
  <main class="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-slate-50">
    <div class="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
    <div class="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

    <section class="relative mx-auto max-w-3xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1 text-sm font-medium text-indigo-300">
        <Sparkles
          class="h-4 w-4"
          aria-hidden="true"
        />
        Vue.js + Vite
      </span>

      <h1 class="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Agentic AI
      </h1>

      <h2 class="mt-4 text-lg font-medium text-slate-300 sm:text-xl">
        Explore the future of development with intelligent agents.
      </h2>

      <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
        Temporary homepage used to verify that Vue.js, Tailwind CSS, Lucide Vue,
        Bootstrap Icons and the Vite configuration are working correctly.
      </p>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#stack"
          class="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400"
        >
          <Rocket
            class="h-4 w-4"
            aria-hidden="true"
          />
          Get started
          <ArrowRight
            class="h-4 w-4"
            aria-hidden="true"
          />
        </a>
        <a
          href="https://vuejs.org/"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          Documentation
        </a>
      </div>

      <ul
        id="stack"
        class="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300"
      >
        <li class="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5">
          <i
            class="bi bi-check-circle-fill text-emerald-400"
            aria-hidden="true"
          />
          Tailwind CSS
        </li>
        <li class="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5">
          <i
            class="bi bi-check-circle-fill text-emerald-400"
            aria-hidden="true"
          />
          Lucide Vue
        </li>
        <li class="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5">
          <i
            class="bi bi-check-circle-fill text-emerald-400"
            aria-hidden="true"
          />
          Bootstrap Icons
        </li>
      </ul>
    </section>
  </main>
</template>
