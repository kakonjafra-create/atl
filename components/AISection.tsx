"use client";

/* eslint-disable @next/next/no-img-element */
import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

const rows = [
  ["Flow intelligence", "Anomaly detection across settlement corridors, in real time."],
  ["Risk engine", "Continuous counterparty and liquidity scoring with explainable signals."],
  ["Treasury copilot", "Policy-aware automation for rebalancing, reporting, and audit trails."],
];

export default function AISection() {
  return (
    <section id="ai" className="relative overflow-hidden py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 80% 30%, rgba(95,212,232,0.08), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="glass overflow-hidden rounded-3xl shadow-card">
          <div className="grid gap-0 lg:grid-cols-[1fr_0.9fr]">
            <div className="p-10 md:p-14">
              <Reveal>
                <p className="eyebrow font-mono">Intelligence layer</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.08] tracking-tightest text-white sm:text-4xl">
                  AI that reads the network
                  <span className="text-mist"> so your team doesn&apos;t have to.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">
                  Every {brand.token} transaction feeds a live model of the
                  network. The result: institutional-grade foresight, delivered
                  as calm, auditable signals.
                </p>
              </Reveal>
              <div className="mt-10 space-y-6">
                {rows.map(([t, b], i) => (
                  <Reveal key={t} delay={0.18 + i * 0.08}>
                    <div className="flex gap-5 border-l border-electric/40 pl-5">
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">{t}</h3>
                        <p className="mt-1 text-sm text-mist">{b}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Holographic panel illustration */}
            <Reveal delay={0.15} className="relative min-h-[320px] border-t border-line lg:border-l lg:border-t-0">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(500px 320px at 50% 45%, rgba(30,111,255,0.18), transparent 70%)",
                }}
              />
              <div className="relative flex h-full items-center justify-center p-10">
                <div className="relative">
                  <div className="absolute -inset-10 rounded-full border border-cyanSoft/20" />
                  <div className="absolute -inset-20 rounded-full border border-cyanSoft/10" />
                  <img
                    src={brand.logo}
                    alt=""
                    aria-hidden
                    className="h-28 w-28 opacity-90 drop-shadow-[0_0_40px_rgba(30,111,255,0.5)]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
