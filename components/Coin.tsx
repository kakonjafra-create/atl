"use client";

/* eslint-disable @next/next/no-img-element */
import { brand } from "@/lib/brand";

/**
 * Renders the official coin asset (lib/brand.ts → brand.coin) untouched.
 * Motion and lighting are applied around the image — the artwork itself
 * is never redrawn or altered.
 */
export default function Coin({
  size = 460,
  spin = true,
  className = "",
}: {
  size?: number;
  spin?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`coin-stage relative ${className}`}
      style={{ width: size, height: size, maxWidth: "100%" }}
    >
      {/* Soft blue product lighting */}
      <div
        aria-hidden
        className="absolute inset-[-18%] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(30,111,255,0.35), rgba(95,212,232,0.12) 45%, transparent 70%)",
        }}
      />
      <div className="coin-float h-full w-full">
        <div className={`${spin ? "coin-spin" : ""} h-full w-full`}>
          <img
            src={brand.coin}
            alt={`${brand.token} coin`}
            width={size}
            height={size}
            className="coin-glow h-full w-full select-none"
            draggable={false}
          />
        </div>
      </div>
      {/* Floor reflection */}
      <div
        aria-hidden
        className="absolute -bottom-10 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-[100%] bg-electric/25 blur-2xl"
      />
    </div>
  );
}
