"use client";

import React from "react";

export default function AnimatedGradientBackground() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute -top-40 -left-40 h-80 w-80 animate-float rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 animate-float-delayed rounded-full bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/4 h-60 w-60 animate-pulse-slow rounded-full bg-gradient-to-r from-violet-500/10 to-pink-500/10 blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />
    </>
  );
}
