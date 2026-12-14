"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { resumeLinkProps } from "@/data/content";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const links = [
  { href: "/", label: "HOME", sub: "", index: "01" },
  { href: "/projects", label: "GARAGE", sub: "PROJECTS", index: "02" },
  { href: "/about", label: "DRIVER", sub: "PROFILE", index: "03" },
  { href: "/contact", label: "REACH OUT", sub: "", index: "04" },
];

/** Indian Standard Time clock — rendered only after mount to avoid hydration drift. */
function MissionClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()) + " IST");
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="hidden 2xl:block font-mono text-[13px] tracking-[0.2em] tabular-nums whitespace-nowrap" style={{ color: "var(--c-muted)" }}>
      {time ?? "--:--:-- IST"}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1]);

  // A link is highlighted only for the page you are on (changes when you click it, never while scrolling).
  const isActive = (link: (typeof links)[number]) => pathname === link.href;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-16">
        <motion.div
          className="absolute inset-0 border-b"
          style={{
            opacity: bgOpacity,
            backgroundColor: "rgba(var(--rgb-bg),0.88)",
            backdropFilter: "blur(18px)",
            borderColor: "var(--c-border)",
          }}
        />

        <nav className="relative h-full max-w-6xl mx-auto px-6 flex items-center justify-between gap-3 sm:gap-6">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 font-mono text-[12px] sm:text-sm font-semibold tracking-[0.08em] sm:tracking-[0.12em]" style={{ color: "var(--c-text)" }}>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--c-primary)", animation: "pulse-dot 2s ease-in-out infinite" }}
            />
            <span className="whitespace-nowrap">Akash Kanagala</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-5 lg:gap-7">
            {links.map((link) => {
              const active = isActive(link);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    className="group font-mono text-[13px] tracking-[0.16em] whitespace-nowrap transition-colors duration-200 flex items-baseline gap-1.5"
                    style={{ color: active ? "var(--c-text)" : "var(--c-muted)" }}
                  >
                    <span style={{ color: active ? "var(--c-primary)" : "rgba(161,143,141,0.55)" }}>
                      {link.index}
                    </span>
                    <span className="group-hover:text-[color:var(--c-text)] transition-colors duration-200">
                      {link.label}
                      {link.sub && (
                        <span className="ml-1.5 hidden text-[11px] tracking-[0.14em] opacity-70 xl:inline">({link.sub})</span>
                      )}
                    </span>
                  </Link>
                  {active && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-px"
                      style={{ backgroundColor: "var(--c-primary)" }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <MissionClock />

          <ThemeToggle className="hidden lg:inline-flex" />

          <a
            {...resumeLinkProps}
            className="hidden lg:inline-block whitespace-nowrap font-mono text-[13px] tracking-[0.2em] px-3 py-1.5 transition-colors duration-200 hover:text-[color:var(--c-primary)]"
            style={{ border: "1px solid var(--c-border)", color: "var(--c-text)" }}
          >
            RESUME ↓
          </a>

          {/* Mobile controls */}
          <ThemeToggle className="inline-flex lg:hidden" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden font-mono text-[13px] tracking-[0.2em] px-3 py-2"
            style={{ color: "var(--c-text)", border: "1px solid var(--c-border)" }}
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col justify-center px-10"
            style={{ background: "rgba(var(--rgb-bg),0.97)", backdropFilter: "blur(12px)" }}
          >
            <ul className="space-y-6">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-mono text-lg tracking-[0.25em] flex items-baseline gap-3"
                    style={{ color: isActive(link) ? "var(--c-primary)" : "var(--c-text)" }}
                  >
                    <span className="text-xs" style={{ color: "var(--c-muted)" }}>
                      {link.index}
                    </span>
                    {link.label}
                    {link.sub && <span className="text-xs opacity-70">({link.sub})</span>}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a
              {...resumeLinkProps}
              onClick={() => setOpen(false)}
              className="mt-10 inline-block self-start font-mono text-sm tracking-[0.25em] px-4 py-2"
              style={{ border: "1px solid var(--c-border)", color: "var(--c-text)" }}
            >
              RESUME ↓
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
