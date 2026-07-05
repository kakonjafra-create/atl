"use client";

import { motion, useReducedMotion } from "framer-motion";
import Coin from "./Coin";
import Particles from "./Particles";
import { brand } from "@/lib/brand";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const stagger = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease },
        };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Backdrop */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 700px at 78% 40%, rgba(30,111,255,0.14), transparent 60%), radial-gradient(800px 500px at 15% 85%, rgba(95,212,232,0.06), transparent 60%)",
        }}
      />
      <Particles />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <div>
          <motion.p {...stagger(0)} className="eyebrow mb-6 font-mono">
            {brand.token} · Institutional digital asset
          </motion.p>

          <motion.h1
            {...stagger(1)}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tightest text-white sm:text-6xl lg:text-7xl"
          >
            Capital,
            <br />
            re-engineered
            <br />
            <span className="bg-gradient-to-r from-electric to-cyanSoft bg-clip-text text-transparent">
              for the network age.
            </span>
          </motion.h1>

          <motion.p {...stagger(2)} className="mt-7 max-w-lg text-lg leading-relaxed text-mist">
            {brand.name} builds settlement, custody, and intelligence
            infrastructure for institutions — anchored by {brand.token}, a
            digital reserve asset designed to last decades, not cycles.
          </motion.p>

          <motion.div {...stagger(3)} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#token"
              className="rounded-full bg-electric px-7 py-3.5 text-sm font-medium text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Explore {brand.token}
            </a>
            <a
              href="#about"
              className="rounded-full border border-line px-7 py-3.5 text-sm text-silver transition-colors hover:border-cyanSoft/40 hover:text-white"
            >
              Read the thesis
            </a>
          </motion.div>

          <motion.div {...stagger(4)} className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            {[
              ["24 / 7", "Global settlement"],
              ["< 2s", "Finality"],
              ["Tier-1", "Custody standard"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-xl font-semibold text-white">{v}</p>
                <p className="mt-1 text-xs text-mist">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="flex justify-center lg:justify-end"
        >
          <Coin size={520} />
        </motion.div>
      </div>

      <div className="hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}
