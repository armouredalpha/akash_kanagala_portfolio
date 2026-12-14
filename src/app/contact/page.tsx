"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/RevealText";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/content";

const channels = [
  { label: "WHATSAPP", value: siteConfig.whatsappDisplay, href: `https://wa.me/${siteConfig.whatsapp}`, freq: "FASTEST REPLY" },
  { label: "EMAIL", value: siteConfig.email, href: `mailto:${siteConfig.email}`, freq: "PRIMARY UPLINK" },
  { label: "GITHUB", value: "github.com/armouredalpha", href: siteConfig.github, freq: "CODE TELEMETRY" },
  { label: "LINKEDIN", value: "in/akashkanagala11", href: siteConfig.linkedin, freq: "PROFESSIONAL BAND" },
  { label: "MEDIUM", value: "medium.com/@akashkanagala", href: siteConfig.medium, freq: "LONG-FORM LOG" },
];

/** Rotating-sweep radar with a few contact blips. Pure CSS animation. */
function Radar() {
  const blips = [
    { top: "28%", left: "62%", delay: "0s" },
    { top: "58%", left: "34%", delay: "1.4s" },
    { top: "42%", left: "48%", delay: "2.7s" },
  ];
  return (
    <div className="radar aspect-square w-full max-w-[340px] mx-auto">
      <div className="radar-sweep" />
      {blips.map((b, i) => (
        <span key={i} className="radar-blip" style={{ top: b.top, left: b.left, animationDelay: b.delay }} />
      ))}
      <span
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
        style={{ background: "var(--c-primary)" }}
      />
      <span
        className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[12px] tracking-[0.3em]"
        style={{ color: "var(--c-muted)" }}
      >
        SCANNING FOR MISSIONS
      </span>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", projectType: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Opens WhatsApp chat with the message already written; the visitor just presses send.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `Hi Akash, this is ${form.name}.\n` +
      `Topic: ${form.projectType}\n\n` +
      `${form.message}`;
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(var(--rgb-ink),0.03)",
    border: "1px solid var(--c-border)",
    color: "var(--c-text)",
    borderRadius: "2px",
    padding: "12px 16px",
    width: "100%",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <main className="pt-28">
      {/* ── Header ─────────────────────────────────────── */}
      <section className="px-6 pb-14">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="section-label">{"// COMMUNICATIONS"}</p>
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-none" style={{ color: "var(--c-text)" }}>
              Open a Channel
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-6 items-start">
          {/* ── Left console: radar + channels + status ── */}
          <div className="space-y-6">
            <Reveal>
              <div className="hud-corners panel rounded-sm p-8">
                <Radar />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="hud-corners panel rounded-sm p-6 space-y-4">
                {channels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                    rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-baseline justify-between gap-4 py-2"
                    style={{ borderBottom: "1px solid var(--c-border)" }}
                  >
                    <div>
                      <div className="font-mono text-[13px] tracking-[0.3em] mb-1" style={{ color: "var(--c-muted)" }}>
                        {ch.label} · {ch.freq}
                      </div>
                      <div
                        className="font-mono text-sm break-all transition-colors duration-200 group-hover:text-[color:var(--c-secondary)]"
                        style={{ color: "var(--c-text)" }}
                      >
                        {ch.value}
                      </div>
                    </div>
                    <span className="font-mono text-xs shrink-0" style={{ color: "var(--c-primary)" }}>
                      →
                    </span>
                  </a>
                ))}

                <div className="pt-2 font-mono text-[14px] space-y-2">
                  <div className="flex justify-between">
                    <span style={{ color: "var(--c-muted)" }}>STATUS</span>
                    <span className="flex items-center gap-2" style={{ color: "var(--c-accent)" }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--c-accent)", animation: "pulse-dot 1.8s ease-in-out infinite" }} />
                      ACCEPTING MISSIONS
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--c-muted)" }}>BASE</span>
                    <span style={{ color: "var(--c-text)" }}>HYDERABAD, IN · REMOTE GLOBAL</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--c-muted)" }}>RESPONSE WINDOW</span>
                    <span style={{ color: "var(--c-text)" }}>&lt; 24 HOURS</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── Right console: transmission composer ───── */}
          <Reveal delay={0.12}>
            <div className="hud-corners panel rounded-sm p-8">
              <p className="font-mono text-[13px] tracking-[0.3em] mb-6" style={{ color: "var(--c-primary)" }}>
                MESSAGE ME ON WHATSAPP
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-[13px] tracking-[0.25em] mb-2" style={{ color: "var(--c-muted)" }}>
                    YOUR NAME
                  </label>
                  <input id="name" name="name" required value={form.name} onChange={handleChange} style={inputStyle} placeholder="Jane Doe" />
                </div>

                <div>
                  <label htmlFor="projectType" className="block font-mono text-[13px] tracking-[0.25em] mb-2" style={{ color: "var(--c-muted)" }}>
                    WHAT DO YOU WANT TO TALK ABOUT?
                  </label>
                  <select id="projectType" name="projectType" required value={form.projectType} onChange={handleChange} style={{ ...inputStyle, appearance: "none" }}>
                    <option value="" disabled>
                      Select a topic…
                    </option>
                    <option value="Robotics system (ROS 2)">Robotics system (ROS 2)</option>
                    <option value="Manipulation / imitation learning">Manipulation / imitation learning</option>
                    <option value="Computer vision / perception">Computer vision / perception</option>
                    <option value="Agentic AI / LLM pipeline">Agentic AI / LLM pipeline</option>
                    <option value="Embedded / motor control">Embedded / motor control</option>
                    <option value="Job / collaboration">Job / collaboration</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-[13px] tracking-[0.25em] mb-2" style={{ color: "var(--c-muted)" }}>
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical" }}
                    placeholder="What are you working on? Goals, constraints, timeline…"
                  />
                </div>

                <button
                  type="submit"
                  className="hud-corners w-full py-4 font-mono text-xs tracking-[0.3em] font-semibold transition-opacity duration-200 hover:opacity-90"
                  style={{ background: "var(--c-primary)", border: "1px solid var(--c-primary)", color: "#ffffff", cursor: "pointer" }}
                >
                  CHAT ON WHATSAPP →
                </button>
                <p className="font-mono text-[13px] tracking-[0.08em]" style={{ color: "var(--c-muted)" }}>
                  Opens WhatsApp ({siteConfig.whatsappDisplay}) with your message ready to send.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
