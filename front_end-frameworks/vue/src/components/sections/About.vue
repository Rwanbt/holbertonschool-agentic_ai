<script setup>
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import steps from "../../data/steps.js";
</script>

<template>
  <section
    id="about-section"
    class="scroll-mt-14 relative py-24 flex flex-col justify-center items-center bg-black overflow-hidden"
  >
    <div class="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge>What is Agentic AI?</SectionBadge>
      <SectionTitle
        first="AI that does more than answer"
        second="It acts with purpose"
      />
      <p class="max-w-2xl text-sm md:text-base text-slate-300 text-start">
        Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached.
      </p>
      <div class="mt-8 grid md:grid-cols-[1fr_1.2fr] justify-center items-center gap-8">
        <div class="p-8 flex flex-col justify-center items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
          <div>
            <h3 class="text-lg font-bold">
              Traditional AI
            </h3>
            <p class="mt-2 text-sm text-slate-500">
              Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.
            </p>
          </div>
          <div
            aria-hidden="true"
            class="w-full h-px bg-slate-800"
          />
          <div>
            <h3 class="text-lg font-bold text-violet-300">
              Agentic AI
            </h3>
            <p class="mt-2 text-sm text-slate-500">
              Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.
            </p>
          </div>
        </div>
        <div class="relative mt-4">
          <div
            aria-hidden="true"
            class="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-violet-500 to-transparent"
          />
          <ol class="flex flex-col justify-center items-start gap-6">
            <li
              v-for="step in steps"
              :key="step.number"
              class="relative pl-12 flex flex-col justify-center items-start text-start"
            >
              <div
                aria-hidden="true"
                class="absolute left-0 w-8 h-8 flex flex-row justify-center items-center text-xs font-black rounded-full bg-violet-500 shadow-lg shadow-violet-500/40"
                :class="step.number === 1 ? 'top-1' : 'top-0'"
              >
                {{ step.number }}
              </div>
              <h3
                class="font-bold"
                :class="step.number === 1 ? 'mt-2' : 'mt-1'"
              >
                {{ step.title }}
              </h3>
              <p class="mt-1 text-sm text-slate-300">
                {{ step.description }}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>
