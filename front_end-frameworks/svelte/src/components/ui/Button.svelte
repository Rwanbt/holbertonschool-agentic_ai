<script>
  let { href, variant = "primary", children } = $props();

  const styles = {
    primary: "px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/30",
    secondary: "px-4 py-2 font-semibold rounded-md border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40",
    header: "px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40"
  };

  let external = $derived(href.startsWith("https://") || href.startsWith("http://"));
</script>

<a
  class={styles[variant]}
  href={href}
  target={external ? "_blank" : undefined}
  rel={external ? "noopener noreferrer" : undefined}
>
  {@render children()}
</a>
