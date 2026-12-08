<script>
  import { onDestroy } from "svelte";
  import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "@lucide/svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
  import Button from "../ui/Button.svelte";

  const initialForm = { name: "", email: "", message: "" };
  const defaultFeedback = "Please fill all required fields.";

  let form = $state({ ...initialForm });
  let sending = $state(false);
  let feedback = $state(defaultFeedback);
  let feedbackTimer = null;

  let nameValid = $derived(form.name.trim().length >= 2);
  let emailValid = $derived(form.email.includes("@") && form.email.includes("."));
  let messageValid = $derived(form.message.trim().length >= 10);
  let valid = $derived(nameValid && emailValid && messageValid);
  let disabled = $derived(!valid || sending);

  function handleInput() {
    clearTimeout(feedbackTimer);
    feedback = defaultFeedback;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (disabled) return;

    clearTimeout(feedbackTimer);
    sending = true;
    feedback = "Sending message...";

    await new Promise((resolve) => setTimeout(resolve, 1500));

    form = { ...initialForm };
    sending = false;
    feedback = "Your message has been sent successfully.";
    feedbackTimer = setTimeout(() => {
      feedback = defaultFeedback;
    }, 9000);
  }

  onDestroy(() => clearTimeout(feedbackTimer));
</script>

<section
  id="contact-section"
  class="scroll-mt-14 relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden"
>
  <div
    aria-hidden="true"
    class="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"
  ></div>
  <div
    aria-hidden="true"
    class="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"
  ></div>
  <div
    aria-hidden="true"
    class="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"
  ></div>
  <div
    aria-hidden="true"
    class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"
  ></div>
  <div
    class="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center"
  >
    <SectionBadge>Start your AI journey</SectionBadge>
    <SectionTitle first="Ready to Explore" second="Agentic AI?" large />
    <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
      <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
        Enroll at Holberton School →
      </Button>
      <Button href="https://www.holbertonschool.fr/admission" variant="secondary">
        Need more information?
      </Button>
    </div>
    <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
      <span class="flex justify-center items-center gap-2">
        <FolderCode class="w-4 h-4 text-violet-500" aria-hidden="true" />
        Project-based learning
      </span>
      <span class="flex justify-center items-center gap-2">
        <Users class="w-4 h-4 text-violet-500" aria-hidden="true" />
        Peer learning environment
      </span>
      <span class="flex justify-center items-center gap-2">
        <Sparkles class="w-4 h-4 text-violet-500" aria-hidden="true" />
        AI-powered workflows
      </span>
    </div>
    <form
      id="contact-form"
      class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40"
      novalidate
      onsubmit={handleSubmit}
    >
      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="name"
        >
          <User class="w-4 h-4 text-violet-500" aria-hidden="true" />
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          class={`px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
          placeholder="Your full name..."
          autocomplete="off"
          required
          bind:value={form.name}
          oninput={handleInput}
          disabled={sending}
          aria-invalid={form.name.length > 0 && !nameValid}
        />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="email"
        >
          <AtSign class="w-4 h-4 text-violet-500" aria-hidden="true" />
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          class={`px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${emailValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
          placeholder="you@example.com"
          autocomplete="off"
          required
          bind:value={form.email}
          oninput={handleInput}
          disabled={sending}
          aria-invalid={form.email.length > 0 && !emailValid}
        />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="message"
        >
          <Mail class="w-4 h-4 text-violet-500" aria-hidden="true" />
          Message
        </label>
        <textarea
          id="message"
          name="message"
          class={`min-h-32 resize-none px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${messageValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
          placeholder="Tell us about your project or learning goals!"
          autocomplete="off"
          required
          bind:value={form.message}
          oninput={handleInput}
          disabled={sending}
          aria-invalid={form.message.length > 0 && !messageValid}
        ></textarea>
      </div>
      <button
        id="contact-submit"
        class={`w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition ${disabled ? "opacity-60 cursor-not-allowed" : "hover:bg-violet-600 cursor-pointer"}`}
        type="submit"
        disabled={disabled}
      >
        {sending ? "Sending..." : "Send message"}
      </button>
      <p id="contact-feedback" role="status" class="min-h-5 text-sm text-slate-500 transition">
        {feedback}
      </p>
    </form>
  </div>
</section>
