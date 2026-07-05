"use client";

import Reveal from "./Reveal";

const items = [
  {
    title: "Defense in depth",
    body: "Hardware-isolated signing, multi-party approval, and geographically distributed key ceremonies.",
  },
  {
    title: "Continuously audited",
    body: "Two independent audit firms on retainer, a public bug-bounty program, and formal verification of core contracts.",
  },
  {
    title: "Compliance by design",
    body: "Travel-rule support, sanctions screening, and reporting pipelines built for regulated counterparties.",
  },
  {
    title: "Operational resilience",
    body: "Multi-region failover, signed releases, and disaster-recovery drills executed quarterly.",
  },
];

export default function Security() {
  return (
    <section id="security" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow font-mono">Security</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
            Engineered for the moment
            <span className="text-mist"> everything depends on it.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={0.06 * i} className="h-full">
              <div className="group h-full bg-graphite p-9 transition-colors duration-500 hover:bg-slate2">
                <p className="font-mono text-[11px] tracking-wide2 text-cyanSoft">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {it.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
