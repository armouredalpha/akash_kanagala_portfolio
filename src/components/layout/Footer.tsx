"use client";

import { resumeLinkProps, siteConfig } from "@/data/content";

export function Footer() {
  return (
    <footer className="mt-auto py-10 px-6" style={{ borderTop: "1px solid var(--c-border)" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[14px] tracking-[0.2em]" style={{ color: "var(--c-muted)" }}>
          © 2026 {siteConfig.name.toUpperCase()}
        </span>
        <div className="flex items-center gap-6">
          {[
            { href: siteConfig.github, label: "GITHUB" },
            { href: siteConfig.linkedin, label: "LINKEDIN" },
            { href: siteConfig.medium, label: "MEDIUM" },
            { label: "RESUME", ...resumeLinkProps },
            { href: `mailto:${siteConfig.email}`, label: "EMAIL" },
          ].map(({ label, ...anchor }) => {
            const external = "href" in anchor && anchor.href.startsWith("http");
            return (
              <a
                key={label}
                {...anchor}
                {...(external && !("target" in anchor) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-mono text-[14px] tracking-[0.2em] transition-colors duration-200 hover:text-[color:var(--c-text)]"
                style={{ color: "var(--c-muted)" }}
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
