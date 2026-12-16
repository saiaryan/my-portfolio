"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolioData";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState("");
  const [senderName, setSenderName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Interview / Opportunity${company ? ` at ${company}` : ""} — ${senderName || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `${message || "Hi Sai Kumar,\n\nI reviewed your profile and would like to connect regarding a Senior Full Stack role."}\n\nBest,\n${senderName}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Get In Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s build reliable systems together
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Looking for a Senior Full Stack Engineer experienced with high-throughput Node.js
              microservices, React.js, React Native, RabbitMQ, and production MongoDB systems?
              Reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-white hover:text-sky-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
                >
                  {copiedField === "email" ? "Copied!" : "Copy"}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
                <div>
                  <p className="text-xs text-slate-400">Phone / WhatsApp</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-medium text-white hover:text-sky-400"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
                >
                  {copiedField === "phone" ? "Copied!" : "Copy"}
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <form
            onSubmit={handleSendEmail}
            className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-5 sm:p-6"
          >
            <h3 className="text-lg font-semibold text-white">Quick Message</h3>
            <div>
              <label className="block text-xs font-medium text-slate-400">Your Name</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400">Company</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Tech Corp"
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400">Message</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Sai, we'd love to discuss a Senior Full Stack role..."
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Compose Email →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
