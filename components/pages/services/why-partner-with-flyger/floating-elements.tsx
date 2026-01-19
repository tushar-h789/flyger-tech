"use client";

import React from "react";

export default function FloatingElements() {
  return (
    <div className="pointer-events-none absolute bottom-0 right-0 hidden lg:block">
      {/* Floating shapes */}
      <div className="absolute -top-20 right-40 h-12 w-12 animate-float rounded-lg border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm" />
      <div className="absolute top-10 right-20 h-8 w-8 animate-float-delayed rounded-full border border-white/10 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm" />
      <div className="absolute top-40 right-60 h-10 w-10 animate-float-slow rotate-45 border border-white/10 bg-gradient-to-br from-amber-500/10 to-pink-500/10 backdrop-blur-sm" />
    </div>
  );
}
