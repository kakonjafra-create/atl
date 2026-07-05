"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

const phases = [
  {
    label: "Q1",
    title: "Foundation",
    status: "Complete",
    points: [
      "Core protocol audit — two independent firms",
      `${brand.token} genesis and treasury framework published`,
      "Institutional custody partnerships signed",
    ],
  },
  {
    label: "Q2",
    title: "Network",
    status: "Complete",
    points: [
      "Mainnet settlement layer live",
      "Validator program opened to institutions",
      "Real-time analytics platform, v1",
    ],
  },
  {
    label: "Q3",
    title: "Scale",
    status: "In progress",
    points: [
      "Cross-border settlement corridors",
      "Developer platform and typed SDKs",
      "Regulated venue integrations",
    ],
  },
  {
    label: "Q4",
    title: "Intelligence",
    status: "Planned",
    points: [
      "AI risk and flow intelligence suite",
      "Programmable treasury policies",
      "Governance module, phase one",
    ],
  },
];

export default function Roadmap() {
  const [active, setActive] = useState(2);
  const phase = phases[active];

  return (
    <section id="roadmap" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow font-mono">Roadmap</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
            Shipped in quarters. Measured in decades.
          </h2>
        </Reveal>

        {/* Timeline rail */}
        <Reveal delay={0.15}>
          <div className="mt-16">
            <div className="relative">
              <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-line" />
              <motion.div
                className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-electric to-cyanSoft"
                initial={{ width: 0 }}
                animate={{ width: `${(active / (phases.length - 1)) * 100}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="relative flex justify-between">
                {phases.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className="group flex flex-col items-center gap-3 pt-0"
                  >
                    <span
                      className={`block h-3.5 w-3.5 rounded-full border transition-all duration-300 ${
                        i <= active
                          ? "border-cyanSoft bg-electric shadow-glow"
                          : "border-line bg-graphite group-hover:border-mist"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] tracking-wide2 transition-colors ${
                        active === i ? "text-cyanSoft" : "text-mist"
                      }`}
                    >
                      {p.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detail panel */}
            <div className="mt-10 min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="glass rounded-2xl p-8 shadow-card md:p-10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {phase.title}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-wide2 ${
                        phase.status === "Complete"
                          ? "border-cyanSoft/40 text-cyanSoft"
                          : phase.status === "In progress"
                            ? "border-electric/50 text-white"
                            : "border-line text-mist"
                      }`}
                    >
                      {phase.status.toUpperCase()}
                    </span>
                  </div>
                  <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-6">
                    {phase.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm text-mist">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
