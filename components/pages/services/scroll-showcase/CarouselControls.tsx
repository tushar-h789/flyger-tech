"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CarouselControlsProps {
  itemCount: number;
  activeIndex: number;
  canPrev: boolean;
  canNext: boolean;
  scrollProgress: number;
  onPrev: () => void;
  onNext: () => void;
  onScrollTo: (index: number) => void;
}

export default function CarouselControls({
  itemCount,
  activeIndex,
  canPrev,
  canNext,
  scrollProgress,
  onPrev,
  onNext,
  onScrollTo,
}: CarouselControlsProps) {
  return (
    <>
      {/* Controls */}
      <div className="mt-6 flex items-center justify-between">
        {/* Mobile dots */}
        <div className="flex gap-2 lg:hidden">
          {Array.from({ length: itemCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => onScrollTo(i)}
              className={`h-2 w-2 rounded-full transition-opacity ${
                i === activeIndex
                  ? "bg-white opacity-100"
                  : "bg-white opacity-30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={onPrev}
            disabled={!canPrev}
            className={`inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white transition ${
              !canPrev ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10"
            }`}
            aria-label="Previous"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            onClick={onNext}
            disabled={!canNext}
            className={`inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white transition ${
              !canNext ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10"
            }`}
            aria-label="Next"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-primary origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </>
  );
}
