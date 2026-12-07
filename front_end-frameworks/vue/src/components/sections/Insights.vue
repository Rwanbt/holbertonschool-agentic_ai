<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import InsightCard from "../cards/InsightCard.vue";
import { getinsights } from "../../services/insightsService.js";

const items = ref([]);
const error = ref("");
let active = true;

onMounted(async () => {
  try {
    const data = await getinsights();
    if (active) items.value = data;
  } catch (loadError) {
    if (active) error.value = "Unable to load insights at the moment...";
    console.error(loadError);
  }
});

onBeforeUnmount(() => {
  active = false;
});
</script>

<template>
  <section
    id="insights-section"
    class="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden"
  >
    <div class="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge>Insights</SectionBadge>
      <SectionTitle
        first="Explore Agentic AI"
        second="Through real-world scenes"
      />
      <div
        id="insights-grid"
        class="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <p
          v-if="error"
          role="alert"
          class="text-sm text-slate-500 sm:col-span-2"
        >
          {{ error }}
        </p>
        <InsightCard
          v-for="(item, index) in items"
          :key="item.title"
          :category="item.category"
          :title="item.title"
          :description="item.description"
          :image="item.image"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>
