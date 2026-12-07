<script setup>
import { reactive, ref, computed, onBeforeUnmount } from "vue";
import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-vue-next";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import Button from "../ui/Button.vue";

const initialForm = { name: "", email: "", message: "" };
const defaultFeedback = "Please fill all required fields.";

const form = reactive({ ...initialForm });
const sending = ref(false);
const feedback = ref(defaultFeedback);
const feedbackTimer = ref(null);

const nameValid = computed(() => form.name.trim().length >= 2);
const emailValid = computed(() => form.email.includes("@") && form.email.includes("."));
const messageValid = computed(() => form.message.trim().length >= 10);
const valid = computed(() => nameValid.value && emailValid.value && messageValid.value);
const disabled = computed(() => !valid.value || sending.value);

function handleInput() {
  clearTimeout(feedbackTimer.value);
  feedback.value = defaultFeedback;
}

async function handleSubmit() {
  if (disabled.value) return;

  clearTimeout(feedbackTimer.value);
  sending.value = true;
  feedback.value = "Sending message...";

  await new Promise((resolve) => setTimeout(resolve, 1500));

  Object.assign(form, initialForm);
  sending.value = false;
  feedback.value = "Your message has been sent successfully.";
  feedbackTimer.value = setTimeout(() => {
    feedback.value = defaultFeedback;
  }, 9000);
}

onBeforeUnmount(() => {
  clearTimeout(feedbackTimer.value);
});
</script>

<template>
  <section
    id="contact-section"
    class="scroll-mt-14 relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden"
  >
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"
    />
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"
    />
    <div
      aria-hidden="true"
      class="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"
    />
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"
    />
    <div class="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge>Start your AI journey</SectionBadge>
      <SectionTitle
        first="Ready to Explore"
        second="Agentic AI?"
        large
      />
      <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
          Enroll at Holberton School →
        </Button>
        <Button
          href="https://www.holbertonschool.fr/admission"
          variant="secondary"
        >
          Need more information?
        </Button>
      </div>
      <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
        <span class="flex justify-center items-center gap-2"><FolderCode
          class="w-4 h-4 text-violet-500"
          aria-hidden="true"
        /> Project-based learning</span>
        <span class="flex justify-center items-center gap-2"><Users
          class="w-4 h-4 text-violet-500"
          aria-hidden="true"
        /> Peer learning environment</span>
        <span class="flex justify-center items-center gap-2"><Sparkles
          class="w-4 h-4 text-violet-500"
          aria-hidden="true"
        /> AI-powered workflows</span>
      </div>
      <form
        id="contact-form"
        class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <div class="w-full flex flex-col gap-2">
          <label
            class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
            for="name"
          >
            <User
              class="w-4 h-4 text-violet-500"
              aria-hidden="true"
            />
            Full name
          </label>
          <input
            id="name"
            v-model="form.name"
            name="name"
            type="text"
            class="px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition"
            :class="nameValid ? 'focus:border-violet-500' : 'focus:border-red-500'"
            placeholder="Your full name..."
            autocomplete="off"
            required
            :disabled="sending"
            :aria-invalid="form.name.length > 0 && !nameValid"
            @input="handleInput"
          >
        </div>
        <div class="w-full flex flex-col gap-2">
          <label
            class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
            for="email"
          >
            <AtSign
              class="w-4 h-4 text-violet-500"
              aria-hidden="true"
            />
            Email
          </label>
          <input
            id="email"
            v-model="form.email"
            name="email"
            type="email"
            class="px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition"
            :class="emailValid ? 'focus:border-violet-500' : 'focus:border-red-500'"
            placeholder="you@example.com"
            autocomplete="off"
            required
            :disabled="sending"
            :aria-invalid="form.email.length > 0 && !emailValid"
            @input="handleInput"
          >
        </div>
        <div class="w-full flex flex-col gap-2">
          <label
            class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
            for="message"
          >
            <Mail
              class="w-4 h-4 text-violet-500"
              aria-hidden="true"
            />
            Message
          </label>
          <textarea
            id="message"
            v-model="form.message"
            name="message"
            class="min-h-32 resize-none px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition"
            :class="messageValid ? 'focus:border-violet-500' : 'focus:border-red-500'"
            placeholder="Tell us about your project or learning goals!"
            autocomplete="off"
            required
            :disabled="sending"
            :aria-invalid="form.message.length > 0 && !messageValid"
            @input="handleInput"
          />
        </div>
        <button
          id="contact-submit"
          type="submit"
          class="w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition"
          :class="disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-violet-600 cursor-pointer'"
          :disabled="disabled"
        >
          {{ sending ? "Sending..." : "Send message" }}
        </button>
        <p
          id="contact-feedback"
          role="status"
          class="min-h-5 text-sm text-slate-500 transition"
        >
          {{ feedback }}
        </p>
      </form>
    </div>
  </section>
</template>
