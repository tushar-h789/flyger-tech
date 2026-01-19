"use client";

import React from "react";

export default function SectionHeader() {
  return (
    <div className="relative">
      <div className="mb-4 inline-block rounded-full border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] px-4 py-1.5">
        <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-sm font-medium tracking-wider text-transparent">
          OUR ADVANTAGES
        </span>
      </div>

      <h2 className="relative text-4xl font-bold tracking-tight text-white md:text-6xl">
        <span className="block bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
          Why Partner
        </span>
        <span className="block bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
          With Flyger
        </span>
      </h2>

      <p className="mt-6 max-w-lg text-base text-white/60">
        We transform digital products through strategic design, innovative
        thinking, and user-centered solutions that drive measurable results.
      </p>

      {/* Animated underline */}
      <div className="mt-6 h-px w-24 bg-gradient-to-r from-blue-500/0 via-blue-500 to-blue-500/0" />
    </div>
  );
}
