"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { CoverImage, TechChip } from "@/components/ui/Media";

const FEATURED = 6;

/** Home-page project showcase: a plain, responsive card grid (no scroll-driven motion). */
export function ProjectGrid() {
  const shown = projects.slice(0, FEATURED);

  return (
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-label">{"// DEPLOYED PROJECTS"}</p>
            <h2 className="text-3xl md:text-4xl font-semibold" style={{ color: "var(--c-text)" }}>
              Deployed Systems
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.25em] transition-colors"
            style={{ color: "var(--c-primary)" }}
          >
            ALL {String(projects.length).padStart(2, "0")} PROJECTS <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/projects/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(var(--rgb-ink),0.12)]"
                style={{ background: "rgba(var(--rgb-card),0.75)", border: "1px solid var(--c-border)" }}
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(rgba(var(--rgb-ink),0.05) 1px, transparent 1px) 0 0 / 100% 20px, linear-gradient(90deg, rgba(var(--rgb-ink),0.05) 1px, transparent 1px) 0 0 / 20px 100%, rgba(var(--rgb-ink),0.02)",
                  }}
                >
                  <span
                    className="absolute inset-0 flex items-center justify-center font-mono text-3xl font-semibold tracking-[0.3em]"
                    style={{ color: "rgba(225,6,0,0.28)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <CoverImage src={p.cover} alt={p.title} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[12px] tracking-[0.2em]">
                    <span style={{ color: "var(--c-primary)" }}>{p.category.toUpperCase()}</span>
                    <span style={{ color: "var(--c-muted)" }}>· {p.year}</span>
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold leading-snug" style={{ color: "var(--c-text)" }}>
                    {p.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--c-muted)" }}>
                    {p.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 3).map((t) => (
                      <TechChip
                        key={t}
                        label={t}
                        className="rounded-full px-2.5 py-0.5 font-mono text-[12px]"
                        style={{ color: "var(--c-muted)", border: "1px solid var(--c-border)", background: "rgba(var(--rgb-card),0.7)" }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
