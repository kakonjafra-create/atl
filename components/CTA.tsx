"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Coin from "./Coin";
import Particles from "./Particles";
import { brand } from "@/lib/brand";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section id="cta" className="relative overflow-hidden py-28 lg:py-36">
      <Particles density={0.00004} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="glass relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-card md:px-16 md:py-20">
          {/* Coin as background artwork */}
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 opacity-[0.12]">
            <Coin size={380} spin={false} />
          </div>
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 opacity-[0.1]">
            <Coin size={340} spin={false} />
          </div>

          <Reveal>
            <p className="eyebrow font-mono">Stay informed</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest text-white sm:text-5xl">
              The network is being built. Watch it happen.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-mist">
              A monthly letter on {brand.token}, the network, and the state of
              institutional digital assets. No noise. Unsubscribe anytime.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            {sent ? (
              <p className="mx-auto mt-10 max-w-md rounded-full border border-cyanSoft/40 px-6 py-3.5 text-sm text-cyanSoft">
                Subscribed. The next letter is on its way.
              </p>
            ) : (
              <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="w-full rounded-full border border-line bg-ink/60 px-6 py-3.5 text-sm text-white placeholder:text-mist focus:border-cyanSoft/50 focus:outline-none"
                />
                <button
                  onClick={() => email.includes("@") && setSent(true)}
                  className="shrink-0 rounded-full bg-electric px-7 py-3.5 text-sm font-medium text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  Subscribe
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
