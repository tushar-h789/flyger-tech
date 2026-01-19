"use client";

import React from "react";

interface Stat {
  value: string;
  label: string;
}

interface StatsCounterProps {
  stats: Stat[];
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-4"
        >
          <div className="text-2xl font-bold text-white">{stat.value}</div>
          <div className="mt-1 text-xs text-white/50">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
