import { useState, useEffect, useRef } from "react";
import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";

const initialForm = { name: "", email: "", message: "" };
const defaultFeedback = "Please fill all required fields.";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(defaultFeedback);
  const feedbackTimer = useRef(null);

  const nameValid = form.name.trim().length >= 2;
  const emailValid = form.email.includes("@") && form.email.includes(".");
  const messageValid = form.message.trim().length >= 10;
  const valid = nameValid && emailValid && messageValid;
  const disabled = !valid || sending;

  useEffect(() => {
    return () => clearTimeout(feedbackTimer.current);
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    clearTimeout(feedbackTimer.current);
    setFeedback(defaultFeedback);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (disabled) return;

    clearTimeout(feedbackTimer.current);
    setSending(true);
    setFeedback("Sending message...");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setForm(initialForm);
    setSending(false);
    setFeedback("Your message has been sent successfully.");
    feedbackTimer.current = setTimeout(() => {
      setFeedback(defaultFeedback);
    }, 9000);
  }

  return (
    <section id="contact-section" className="scroll-mt-14 relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]" />
      <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
          <span aria-hidden="true" className="block text-[8px]">✦</span>
          Start your AI journey
          <span aria-hidden="true" className="block text-[8px]">✦</span>
        </p>
        <h2 className="max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none">
          Ready to Explore
          <span className="block text-violet-300">Agentic AI?</span>
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a className="px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/30" href="https://www.holbertonschool.fr/rejoindre-lhippocamp" target="_blank" rel="noopener noreferrer">Enroll at Holberton School →</a>
          <a className="px-4 py-2 font-semibold rounded-md border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40" href="https://www.holbertonschool.fr/admission" target="_blank" rel="noopener noreferrer">Need more information?</a>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
          <span className="flex justify-center items-center gap-2"><FolderCode className="w-4 h-4 text-violet-500" aria-hidden="true" /> Project-based learning</span>
          <span className="flex justify-center items-center gap-2"><Users className="w-4 h-4 text-violet-500" aria-hidden="true" /> Peer learning environment</span>
          <span className="flex justify-center items-center gap-2"><Sparkles className="w-4 h-4 text-violet-500" aria-hidden="true" /> AI-powered workflows</span>
        </div>
        <form id="contact-form" className="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40" onSubmit={handleSubmit} noValidate>
          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="name">
              <User className="w-4 h-4 text-violet-500" aria-hidden="true" />
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
              placeholder="Your full name..."
              autoComplete="off"
              required
              value={form.name}
              onChange={handleChange}
              disabled={sending}
              aria-invalid={form.name.length > 0 && !nameValid}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="email">
              <AtSign className="w-4 h-4 text-violet-500" aria-hidden="true" />
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${emailValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
              placeholder="you@example.com"
              autoComplete="off"
              required
              value={form.email}
              onChange={handleChange}
              disabled={sending}
              aria-invalid={form.email.length > 0 && !emailValid}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="message">
              <Mail className="w-4 h-4 text-violet-500" aria-hidden="true" />
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className={`min-h-32 resize-none px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${messageValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
              placeholder="Tell us about your project or learning goals!"
              autoComplete="off"
              required
              value={form.message}
              onChange={handleChange}
              disabled={sending}
              aria-invalid={form.message.length > 0 && !messageValid}
            />
          </div>
          <button id="contact-submit" className={`w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition ${disabled ? "opacity-60 cursor-not-allowed" : "hover:bg-violet-600 cursor-pointer"}`} type="submit" disabled={disabled}>
            {sending ? "Sending..." : "Send message"}
          </button>
          <p id="contact-feedback" role="status" className="min-h-5 text-sm text-slate-500 transition">{feedback}</p>
        </form>
      </div>
    </section>
  );
}
