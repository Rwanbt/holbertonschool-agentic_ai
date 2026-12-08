<script>
  import { onMount } from "svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
  import InsightCard from "../cards/InsightCard.svelte";
  import { getinsights } from "../../services/insightsService.js";

  let items = $state([]);
  let error = $state("");
  let active = true;

  onMount(() => {
    async function loadInsights() {
      try {
        const data = await getinsights();
        if (active) items = data;
      } catch (loadError) {
        if (active) error = "Unable to load insights at the moment...";
        console.error(loadError);
      }
    }

    loadInsights();

    return () => {
      active = false;
    };
  });
</script>

<section
  id="insights-section"
  class="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-black overflow-hidden"
>
  <div
    class="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center"
  >
    <SectionBadge>Insights</SectionBadge>
    <SectionTitle first="Explore Agentic AI" second="Through real-world scenes" />
    <div id="insights-grid" class="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {#if error}
        <p role="alert" class="text-sm text-slate-500 sm:col-span-2">{error}</p>
      {/if}
      {#each items as item, index (item.title)}
        <InsightCard
          category={item.category}
          title={item.title}
          description={item.description}
          image={item.image}
          {index}
        />
      {/each}
    </div>
  </div>
</section>
