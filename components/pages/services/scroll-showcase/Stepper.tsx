"use client";

import React from "react";

interface StepperProps {
  count: number;
  activeIndex: number;
  progress: number;
  onStepClick: (i: number) => void;
}

export default function Stepper({
  count,
  activeIndex,
  progress,
  onStepClick,
}: StepperProps) {
  return (
    <div className="relative h-[72%] w-16">
      {/* base line */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-700/80" />

      {/* progress fill */}
      <div
        className="absolute left-8 top-0 bottom-0 w-px origin-top bg-gradient-primary"
        style={{ transform: `scaleY(${progress})` }}
      />

      {/* steps */}
      <div className="relative h-full flex flex-col justify-between">
        {Array.from({ length: count }).map((_, i) => {
          const isActive = i === activeIndex;
          const isDone = i < activeIndex;

          return (
            <button
              type="button"
              key={i}
              onClick={() => onStepClick(i)}
              className="relative flex items-center text-left"
              aria-label={`Go to step ${i + 1}`}
            >
              <div
                className={`absolute left-8 -translate-x-1/2 rounded-full transition-all ${
                  isActive || isDone ? "bg-gradient-primary" : "bg-gray-700"
                }`}
                style={{
                  width: isActive ? 10 : 6,
                  height: isActive ? 10 : 6,
                }}
              />
              <span
                className={`-ml-0.5 pr-6 text-sm font-bold tabular-nums transition-colors ${
                  isActive
                    ? "text-white"
                    : isDone
                    ? "text-gray-300"
                    : "text-gray-600"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
