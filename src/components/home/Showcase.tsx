"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { Reveal } from "@/components/animations/RevealText";
import { MediaTile, useLoadedMedia } from "@/components/ui/Media";
import { heroSlides, projects, resumeLinkProps, siteConfig, toolLogos, type MediaItem } from "@/data/content";

const highlights = [
  { value: "2.5+", label: "YEARS IN ROBOTICS" },
  { value: "Top 10", label: "ROS 2 LYRICAL TESTERS" },
  { value: "Patent", label: "APPLICATION PUBLISHED" },
];

/** Three proof points straight from the resume, right under the hero. */
export function HighlightsStrip() {
  return (
    <section className="px-6 pb-4 pt-2">
      <div
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-px rounded-sm overflow-hidden"
        style={{ background: "var(--c-border)" }}
      >
        {highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="p-6 text-center"
            style={{ background: "var(--c-surface)" }}
          >
            <div className="text-3xl font-semibold mb-1 tabular-nums" style={{ color: "var(--c-primary)" }}>
              {h.value}
            </div>
            <div className="font-mono text-[13px] tracking-[0.25em]" style={{ color: "var(--c-muted)" }}>
              {h.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** "Tools I build with" — the logo strip. */
export function ToolsStrip() {
  return (
    <section className="py-24 px-6" style={{ borderTop: "1px solid var(--c-border)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12 text-center">
          <p className="section-label">{"// TOOLCHAIN"}</p>
          <h2 className="text-3xl md:text-4xl font-semibold" style={{ color: "var(--c-text)" }}>
            Tools I build with
          </h2>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          {toolLogos.map((tool, i) => (
            <motion.div
              key={tool.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
              className="panel rounded-sm px-4 py-3 flex items-center gap-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/${tool.file}`} alt="" width={26} height={26} className="h-6 w-6 object-contain" />
              <span className="font-mono text-[14px] tracking-[0.1em]" style={{ color: "var(--c-text)" }}>
                {tool.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// every project's media in one list: the F1TENTH car, the prosthetic, deployments, SO-101 task execution, …
const footage: MediaItem[] = projects.flatMap((p) =>
  (p.media ?? []).map((m) => ({ ...m, caption: `${p.title} — ${m.caption}` })),
);

/** A gallery of everything that has been added under /public/projects. Hidden until files exist. */
export function FieldFootage() {
  const items = useLoadedMedia(footage);
  if (items.length === 0) return null;
  return (
    <section className="py-24 px-6" style={{ borderTop: "1px solid var(--c-border)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12">
          <p className="section-label">{"// FIELD FOOTAGE"}</p>
          <h2 className="text-3xl md:text-4xl font-semibold" style={{ color: "var(--c-text)" }}>
            Robots in action
          </h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
            >
              <MediaTile item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Resume download button used in the hero and on the About page. */
export function ResumeButton({ className = "" }: { className?: string }) {
  return (
    <a
      {...resumeLinkProps}
      className={`inline-flex items-center gap-2 px-8 py-3.5 font-mono text-xs tracking-[0.25em] transition-colors duration-300 ${className}`}
      style={{ border: "1px solid var(--c-border)", color: "var(--c-text)" }}
    >
      <Download size={14} />
      RESUME (PDF)
    </a>
  );
}

const profileMedia: MediaItem[] = [{ type: "image", src: siteConfig.profilePhoto, caption: siteConfig.name }];

/** Your photo (public/profile.jpg) as a round portrait. Renders nothing until the file exists. */
export function ProfilePhoto({ size = 120, className = "" }: { size?: number; className?: string }) {
  const loaded = useLoadedMedia(profileMedia);
  if (loaded.length === 0) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={siteConfig.profilePhoto}
      alt={siteConfig.name}
      width={size}
      height={size}
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size, objectPosition: "center 22%", border: "2px solid var(--c-primary)", boxShadow: "0 0 0 6px rgba(225,6,0,0.08)" }}
    />
  );
}

const heroSlideMedia: MediaItem[] = heroSlides.map((x) => ({ type: "image", src: x.src, caption: x.badge }));

/** Hero photo card: your pictures (and robots) fade in one by one. Pauses on hover; dots jump to a picture. */
export function HeroSlideshow() {
  const loaded = useLoadedMedia(heroSlideMedia);
  const slides = heroSlides.filter((x) => loaded.some((m) => m.src === x.src));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % slides.length), 3500);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;
  const slide = slides[index % slides.length];

  return (
    <div
      className="relative mx-auto w-full max-w-[300px] md:max-w-[380px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[2rem]"
        style={{ background: "linear-gradient(135deg, rgba(var(--rgb-primary),0.16), rgba(var(--rgb-primary),0) 60%)" }}
      />
      <div
        className="relative overflow-hidden rounded-[1.75rem] bg-[var(--c-surface)] p-2"
        style={{ border: "1px solid var(--c-border)", boxShadow: "0 24px 60px rgba(0,0,0,0.25)" }}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem]">
          <AnimatePresence initial={false}>
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.badge}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: slide.pos }}
            />
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.span
          key={slide.badge}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute -left-3 bottom-14 rounded-lg px-4 py-2 font-mono text-[12px] font-semibold tracking-[0.2em] text-white"
          style={{ background: "var(--c-primary)", boxShadow: "0 10px 28px rgba(var(--rgb-primary),0.35)" }}
        >
          {slide.badge}
        </motion.span>
      </AnimatePresence>
      {slides.length > 1 && (
        <div className="mt-5 flex justify-center gap-2">
          {slides.map((x, i) => (
            <button
              key={x.src}
              type="button"
              aria-label={`Show picture ${i + 1}`}
              onClick={() => setIndex(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === index % slides.length ? 22 : 8,
                background: i === index % slides.length ? "var(--c-primary)" : "var(--c-border)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Square profile photo with an offset red frame, for the Driver profile card (public/profile.jpg). */
export function ProfileSquare() {
  const loaded = useLoadedMedia(profileMedia);
  if (loaded.length === 0) return null;
  return (
    <div className="relative mb-4 w-full max-w-[320px]">
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl"
        style={{ background: "rgba(var(--rgb-primary),0.22)" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.profilePhoto}
        alt={siteConfig.name}
        className="relative aspect-square w-full rounded-2xl object-cover"
        style={{ objectPosition: "center 15%", border: "1px solid var(--c-border)" }}
      />
    </div>
  );
}
