"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, type LucideIcon } from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
}

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export default function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <div className="group relative">
      {/* Glow effect on hover */}
      <div
        className="absolute -inset-4 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${feature.color}20, transparent 40%)`,
        }}
      />

      {/* Animated border */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <Card className="relative overflow-hidden border-white/10 bg-gradient-to-br from-white/[0.03] to-black/50 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:border-white/20 hover:shadow-2xl">
        <div className="absolute top-0 right-0 h-px w-80 bg-gradient-to-l from-transparent via-white/20 to-transparent" />

        <CardContent className="relative p-6">
          {/* Animated icon background */}
          <div className="relative mb-4">
            <div
              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} blur-xl transition-transform duration-700 group-hover:scale-110`}
            />
            <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-sm">
              <Icon className="h-6 w-6" style={{ color: feature.color }} />
            </div>
          </div>

          <h3 className="mb-3 text-base font-semibold text-white">
            {feature.title}
            <ChevronRight className="ml-2 inline-block h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </h3>

          <p className="mb-4 text-sm leading-6 text-white/55 transition-colors duration-300 group-hover:text-white/70">
            {feature.description}
          </p>

          {/* Animated bottom border */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Hover indicator */}
          <div
            className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-transparent via-current to-transparent transition-all duration-500 group-hover:w-full"
            style={{ color: feature.color }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
