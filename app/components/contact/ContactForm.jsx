"use client";

import { useState } from "react";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(formData.name.trim() || "there");
    setFormData(initialForm);
  };

  if (submittedName) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-400/30 bg-[#111827]/95 p-8 shadow-xl">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
          <FaCheckCircle className="text-2xl" />
        </div>
        <h3 className="text-2xl font-bold text-white">
          Thanks, {submittedName}!
        </h3>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Your message has been recorded in this preview form. For the fastest
          direct reply, feel free to also reach out via LinkedIn or GitHub on
          the right.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName("")}
          className="mt-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#111827]/95 p-7 shadow-xl sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-name"
          className="text-sm font-semibold text-slate-200"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="rounded-xl border border-white/10 bg-[#090d16] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 sm:text-base"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="text-sm font-semibold text-slate-200"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="rounded-xl border border-white/10 bg-[#090d16] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 sm:text-base"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-subject"
          className="text-sm font-semibold text-slate-200"
        >
          Subject <span className="font-normal text-slate-400">(Optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g., Full-Stack Developer Role or Project"
          className="rounded-xl border border-white/10 bg-[#090d16] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 sm:text-base"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-slate-200"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project or opportunity..."
          required
          className="resize-none rounded-xl border border-white/10 bg-[#090d16] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 sm:text-base"
        />
      </div>

      <button
        type="submit"
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:bg-cyan-300 sm:text-base"
      >
        <FaPaperPlane className="text-xs" />
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
