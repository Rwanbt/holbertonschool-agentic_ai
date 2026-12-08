<script>
  let { first, second, level = "h2", large = false } = $props();

  let classes = $derived(
    level === "h1"
      ? "text-5xl md:text-7xl font-black tracking-tight leading-none"
      : large
        ? "max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none"
        : "max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none"
  );
</script>

<svelte:element this={level} class={classes}>
  {first}
  <span class="block text-violet-300">{second}</span>
</svelte:element>
