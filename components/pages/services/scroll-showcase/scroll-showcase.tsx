"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { ServiceCaseItem } from "@/components/pages/services/data";
import Stepper from "./Stepper";
import CaseSlide from "./CaseSlide";
import CarouselControls from "./CarouselControls";
import SectionTitle from "./SectionTitle";
import GradientFades from "./GradientFades";

export interface ScrollShowcaseProps {
  title?: string;
  items: ServiceCaseItem[];
}

const SECTION_HEIGHT = 700;

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export default function ScrollShowcase({ title, items }: ScrollShowcaseProps) {
  const itemCount = items?.length ?? 0;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    containScroll: "trimSnaps",
    skipSnaps: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const updateStates = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    setScrollProgress(clamp01(emblaApi.scrollProgress()));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    // Use setTimeout to avoid calling setState synchronously in effect
    const timeoutId = setTimeout(() => {
      updateStates();
    }, 0);

    emblaApi.on("select", updateStates);
    emblaApi.on("scroll", updateStates);
    emblaApi.on("reInit", updateStates);

    return () => {
      clearTimeout(timeoutId);
      emblaApi.off("select", updateStates);
      emblaApi.off("scroll", updateStates);
      emblaApi.off("reInit", updateStates);
    };
  }, [emblaApi, updateStates]);

  // Auto-play functionality
  useEffect(() => {
    if (!emblaApi || isPaused || itemCount <= 1) return;

    const autoplayInterval = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        // If at the end, restart from beginning (since loop is true)
        emblaApi.scrollTo(0);
      }
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(autoplayInterval);
  }, [emblaApi, isPaused, itemCount]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );

  // Optional: Keyboard arrows
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") scrollPrev();
      if (e.key === "ArrowRight") scrollNext();
    },
    [scrollPrev, scrollNext]
  );

  if (!itemCount) return null;

  return (
    <section
      className="relative w-full bg-gray-900 overflow-hidden"
      style={{ height: `${SECTION_HEIGHT}px` }}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      tabIndex={0}
    >
      {/* Gradient Fades */}
      <GradientFades />

      {/* Layout */}
      <div className="relative h-full">
        {/* Left Stepper (Desktop) */}
        <div className="hidden lg:flex absolute left-6 top-0 h-full items-center z-30">
          <Stepper
            count={itemCount}
            activeIndex={activeIndex}
            progress={scrollProgress}
            onStepClick={scrollTo}
          />
        </div>

        {/* Title (optional) */}
        {title && <SectionTitle title={title} />}

        {/* Embla */}
        <div className="container mx-auto h-full px-4 sm:px-6 lg:px-8">
          <div
            className="h-full flex items-center"
            style={{ paddingTop: title ? 64 : 0 }}
          >
            <div className="w-full">
              {/* viewport */}
              <div
                ref={emblaRef}
                className="overflow-hidden touch-pan-y"
                aria-label="Case studies carousel"
              >
                {/* container */}
                <div className="flex">
                  {items.map((item, index) => (
                    <div
                      key={item.key}
                      className="min-w-0 flex-[0_0_100%]"
                      aria-hidden={index !== activeIndex}
                    >
                      <CaseSlide item={item} isActive={index === activeIndex} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Carousel Controls */}
              <CarouselControls
                itemCount={itemCount}
                activeIndex={activeIndex}
                canPrev={canPrev}
                canNext={canNext}
                scrollProgress={scrollProgress}
                onPrev={scrollPrev}
                onNext={scrollNext}
                onScrollTo={scrollTo}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
