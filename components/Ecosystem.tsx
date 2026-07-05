"use client";

import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

/* Minimal line-art glyphs in the brand's circuit/hologram language */
function Glyph({ kind }: { kind: "settle" | "custody" | "data" | "dev" }) {
  const stroke = "url(#eg)";
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden>
      <defs>
        <linearGradient id="eg" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0" stopColor="#5FD4E8" />
          <stop offset="1" stopColor="#1E6FFF" />
        </linearGradient>
      </defs>
      {kind === "settle" && (
        <>
          <circle cx="32" cy="32" r="22" stroke={stroke} strokeWidth="1.6" />
          <path d="M14 32h36M32 14v36" stroke={stroke} strokeWidth="1.2" opacity="0.6" />
          <circle cx="32" cy="32" r="5" fill="#1E6FFF" />
        </>
      )}
      {kind === "custody" && (
        <>
          <path d="M32 8l20 8v14c0 12-8 20-20 26C20 50 12 42 12 30V16l20-8z" stroke={stroke} strokeWidth="1.6" />
          <path d="M24 31l6 6 11-12" stroke={stroke} strokeWidth="1.8" />
        </>
      )}
      {kind === "data" && (
        <>
          <rect x="10" y="34" width="9" height="18" rx="1.5" stroke={stroke} strokeWidth="1.6" />
          <rect x="27" y="22" width="9" height="30" rx="1.5" stroke={stroke} strokeWidth="1.6" />
          <rect x="44" y="12" width="9" height="40" rx="1.5" stroke={stroke} strokeWidth="1.6" />
        </>
      )}
      {kind === "dev" && (
        <>
          <path d="M24 20L12 32l12 12M40 20l12 12-12 12" stroke={stroke} strokeWidth="1.8" />
          <path d="M35 14l-6 36" stroke={stroke} strokeWidth="1.4" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

const items = [
  {
    kind: "settle" as const,
    title: "Settlement network",
    body: `Move value globally with sub-second finality. ${brand.token} is the native settlement and fee asset across the network.`,
  },
  {
    kind: "custody" as const,
    title: "Institutional custody",
    body: "Segregated, insured custody with hardware-isolated signing and role-based policy controls for teams.",
  },
  {
    kind: "data" as const,
    title: "Market intelligence",
    body: "Real-time analytics across flows, liquidity, and risk — the operating picture institutions actually need.",
  },
  {
    kind: "dev" as const,
    title: "Developer platform",
    body: "Typed SDKs, sandboxed environments, and audited primitives for building regulated financial products.",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 50% 0%, rgba(30,111,255,0.08), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow font-mono">Ecosystem</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
            One asset. An entire operating stack.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={0.08 + i * 0.08}>
              <div className="glass group h-full rounded-2xl p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                <Glyph kind={it.kind} />
                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {it.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{it.body}</p>
                <p className="mt-6 font-mono text-[11px] tracking-wide2 text-cyanSoft opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  LEARN MORE →
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
