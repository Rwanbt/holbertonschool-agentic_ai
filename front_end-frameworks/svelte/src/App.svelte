<script>
  import { ArrowRight, Bot, Rocket, Sparkles } from "@lucide/svelte";
</script>

<main class="min-h-screen bg-slate-950 text-slate-50">
  <section
    class="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-8 px-6 py-24 text-center"
  >
    <span
      class="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300"
    >
      <Sparkles size={16} aria-hidden="true" />
      Svelte + Vite
    </span>

    <div class="space-y-4">
      <h1 class="text-4xl font-bold tracking-tight sm:text-6xl">
        Agentic <span class="text-emerald-400">AI</span>
      </h1>
      <h2 class="mx-auto max-w-2xl text-lg text-slate-300 sm:text-xl">
        Explore the future of development with intelligent autonomous agents.
      </h2>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        class="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
        href="#features"
      >
        <Rocket size={18} aria-hidden="true" />
        Get started
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      <a
        class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
        href="https://svelte.dev"
        target="_blank"
        rel="noreferrer"
      >
        <Bot size={18} aria-hidden="true" />
        Discover Svelte
      </a>
    </div>

    <div class="flex items-center gap-8 text-sm text-slate-400">
      <span class="inline-flex items-center gap-2">
        <i class="bi bi-github text-lg" aria-hidden="true"></i>
        GitHub
      </span>
      <span class="inline-flex items-center gap-2">
        <i class="bi bi-twitter-x text-lg" aria-hidden="true"></i>
        Twitter
      </span>
    </div>
  </section>

  <section id="features" class="mx-auto max-w-4xl px-6 pb-24 text-center">
    <p class="text-sm text-slate-400">
      Svelte, Tailwind CSS, Lucide Svelte and Bootstrap Icons are ready to use.
    </p>
  </section>
</main>
