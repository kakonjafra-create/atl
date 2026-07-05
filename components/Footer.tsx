"use client";

/* eslint-disable @next/next/no-img-element */
import { brand } from "@/lib/brand";

const cols = [
  {
    h: "Product",
    links: ["Token", "Ecosystem", "Roadmap", "Security"],
  },
  {
    h: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    h: "Resources",
    links: ["Documentation", "Whitepaper", "Brand", "Status"],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="#" className="flex items-center gap-3">
              <img src={brand.logo} alt={`${brand.name} logo`} className="h-9 w-9" />
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-white">
                {brand.name.toUpperCase()}
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {brand.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="font-mono text-[11px] tracking-wide2 text-mist">
                  {c.h.toUpperCase()}
                </p>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href={`#${l.toLowerCase()}`}
                        className="text-sm text-silver transition-colors hover:text-white"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-14" />
        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-mist">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p className="max-w-xl text-[11px] leading-relaxed text-mist/70">
            {brand.token} is a digital asset. Digital assets involve risk,
            including possible loss of principal. Nothing on this site is
            investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
