"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { brand } from "@/lib/brand";

const links = [
  ["About", "#about"],
  ["Ecosystem", "#ecosystem"],
  ["Token", "#token"],
  ["Roadmap", "#roadmap"],
  ["Security", "#security"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-line bg-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <img src={brand.logo} alt={`${brand.name} logo`} className="h-8 w-8" />
          <span className="font-display text-sm font-semibold tracking-[0.18em] text-white">
            {brand.name.toUpperCase()}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[13px] text-mist transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href="#cta"
            className="rounded-full border border-electric/50 bg-electric/10 px-5 py-2 text-[13px] font-medium text-white transition-all hover:bg-electric hover:shadow-glow"
          >
            Get {brand.token}
          </a>
        </div>

        <button
          className="md:hidden text-silver"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
            {open ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-ink/95 px-6 py-4 backdrop-blur-xl md:hidden">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-silver hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full border border-electric/50 bg-electric/10 px-5 py-2.5 text-center text-sm text-white"
          >
            Get {brand.token}
          </a>
        </div>
      )}
    </motion.header>
  );
}
