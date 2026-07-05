"use client";

import Coin from "./Coin";
import Reveal from "./Reveal";
import { brand } from "@/lib/brand";

const specs = [
  ["Ticker", brand.token],
  ["Supply", "1,000,000,000 · fixed"],
  ["Standard", "Native L1 asset"],
  ["Utility", "Settlement · fees · governance"],
  ["Audits", "Two independent firms, ongoing"],
];

export default function TokenSection() {
  return (
    <section id="token" className="relative overflow-hidden py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1000px 600px at 28% 55%, rgba(30,111,255,0.16), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <Coin size={480} />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow font-mono">The {brand.token} token</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
              A reserve asset,
              <br />
              minted for machines
              <span className="text-mist"> and trusted by people.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-lg leading-relaxed text-mist">
              {brand.token} secures the network, settles every transaction, and
              anchors governance. Supply is fixed at genesis — value accrues
              through use, not dilution.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-4">
                  <dt className="font-mono text-[11px] tracking-wide2 text-mist">
                    {k.toUpperCase()}
                  </dt>
                  <dd className="text-sm text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
