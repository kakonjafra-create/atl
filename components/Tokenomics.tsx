"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

const slices = [
  { label: "Ecosystem & network", pct: 35, color: "#1E6FFF" },
  { label: "Treasury reserve", pct: 25, color: "#5FD4E8" },
  { label: "Team (4-yr vest)", pct: 15, color: "#8A93A0" },
  { label: "Institutional partners", pct: 15, color: "#3B4BD8" },
  { label: "Liquidity", pct: 10, color: "#C7CDD6" },
];

const R = 84;
const C = 2 * Math.PI * R;

export default function Tokenomics() {
  const reduce = useReducedMotion();
  let offset = 0;

  return (
    <section id="tokenomics" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow font-mono">Tokenomics</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
                Fixed supply.
                <br />
                <span className="text-mist">Full transparency.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md leading-relaxed text-mist">
                One billion {brand.token}, allocated at genesis and disclosed in
                full. Team allocations vest over four years with a one-year
                cliff. Treasury movements are published quarterly.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-10 space-y-4">
                {slices.map((s) => (
                  <li key={s.label} className="flex items-center justify-between gap-6 border-b border-line pb-3">
                    <span className="flex items-center gap-3 text-sm text-silver">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: s.color }}
                      />
                      {s.label}
                    </span>
                    <span className="font-mono text-sm text-white">{s.pct}%</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex justify-center">
            <div className="relative">
              <svg width="320" height="320" viewBox="0 0 220 220" role="img" aria-label={`${brand.token} allocation chart`}>
                <g transform="rotate(-90 110 110)">
                  {slices.map((s, i) => {
                    const len = (s.pct / 100) * C;
                    const el = (
                      <motion.circle
                        key={s.label}
                        cx="110"
                        cy="110"
                        r={R}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="22"
                        strokeDasharray={`${len} ${C - len}`}
                        strokeDashoffset={-offset}
                        initial={reduce ? false : { opacity: 0, scale: 0.86 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={{ transformOrigin: "110px 110px" }}
                        transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: "easeOut" }}
                      />
                    );
                    offset += len;
                    return el;
                  })}
                </g>
                <circle cx="110" cy="110" r="60" fill="#0C0E11" stroke="rgba(255,255,255,0.08)" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-display text-3xl font-semibold text-white">1B</p>
                <p className="font-mono text-[10px] tracking-wide2 text-mist">
                  {brand.token} · FIXED
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
