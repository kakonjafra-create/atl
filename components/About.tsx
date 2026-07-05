"use client";

/* eslint-disable @next/next/no-img-element */
import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

const pillars = [
  {
    title: "Built like infrastructure",
    body: "Deterministic settlement, audited contracts, and uptime engineered to the standard of payment networks — not weekend experiments.",
  },
  {
    title: "Governed like an institution",
    body: "Transparent treasury reporting, independent oversight, and a published risk framework reviewed on a fixed cadence.",
  },
  {
    title: "Designed to endure",
    body: "No emissions games. No reflexive incentives. A fixed-supply reserve asset with utility that compounds as the network grows.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <img src={brand.logo} alt="" className="h-9 w-9" aria-hidden />
            <p className="eyebrow font-mono">About {brand.name}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
            The discipline of traditional finance.
            <span className="text-mist"> The velocity of open networks.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.1 + i * 0.1}>
              <div className="glass group h-full rounded-2xl p-8 shadow-card transition-transform duration-500 hover:-translate-y-1.5">
                <div className="mb-6 h-px w-10 bg-gradient-to-r from-electric to-cyanSoft transition-all duration-500 group-hover:w-16" />
                <h3 className="font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
