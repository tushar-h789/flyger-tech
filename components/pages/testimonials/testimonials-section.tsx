"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials, clientAvatars } from "./testimonials-data";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import teamMember1Image from "@/public/images/team-members/web-developer-02.jpg";

export default function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    duration: 20,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    // Use setTimeout to avoid synchronous setState
    const timeoutId = setTimeout(() => {
      onSelect();
    }, 0);

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      clearTimeout(timeoutId);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-play functionality
  useEffect(() => {
    if (!emblaApi) return;

    const autoplayInterval = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(autoplayInterval);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  return (
    <section className="relative w-full py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Image with Overlay */}
          <motion.div
            variants={sectionLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="relative"
          >
            <div className="relative w-full aspect-3/4 max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden">
              {/* Main Image */}
              <Image
                src={teamMember1Image}
                alt="Professional woman"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />

              {/* Overlay Box - Bottom Right */}
              <div className="absolute bottom-4 right-4 bg-gray-900/95 backdrop-blur-sm rounded-lg p-4 md:p-5 max-w-[200px] md:max-w-[240px]">
                <p className="text-white text-sm md:text-base font-bold mb-3">
                  5m+ Trusted Global Clients
                </p>
                <div className="flex items-center gap-2">
                  {clientAvatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="relative w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-white"
                    >
                      <Image
                        src={avatar}
                        alt={`Client ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                  ))}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs md:text-sm font-bold">
                      +
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Testimonials Slider */}
          <motion.div
            variants={sectionRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="flex flex-col"
          >
            {/* Label */}
            <motion.p
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-wider mb-2"
            >
              Our Testimonials
            </motion.p>

            {/* Heading */}
            <motion.h2
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            >
              1250+ People Say About Our Tech Services
            </motion.h2>

            {/* Divider */}
            <div className="w-20 h-0.5 bg-gray-300 mb-8" />

            {/* Embla Carousel */}
            <div className="relative">
              <div className="embla overflow-hidden" ref={emblaRef}>
                <div className="embla__container flex touch-pan-y">
                  {testimonials.map((testimonial) => (
                    <div
                      key={testimonial.id}
                      className="embla__slide flex-[0_0_100%] min-w-0 pr-4"
                    >
                      {/* Quote Icon */}
                      <div className="mb-4">
                        <Quote className="w-12 h-12 md:w-16 md:h-16 text-gray-300" />
                      </div>

                      {/* Testimonial Content */}
                      <div className="mb-6">
                        <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <p className="text-sm md:text-base font-semibold text-gray-900">
                          {testimonial.name} / {testimonial.designation}
                        </p>
                      </div>

                      {/* Trustpilot Rating */}
                      <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 md:w-6 md:h-6 fill-yellow-500 text-yellow-500" />
                          <Star className="w-5 h-5 md:w-6 md:h-6 fill-yellow-500 text-yellow-500" />
                          <Star className="w-5 h-5 md:w-6 md:h-6 fill-yellow-500 text-yellow-500" />
                          <Star className="w-5 h-5 md:w-6 md:h-6 fill-yellow-500 text-yellow-500" />
                        </div>
                        <span className="text-sm md:text-base font-medium text-gray-600">
                          Trustpilot
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={scrollPrev}
                  disabled={!canScrollPrev}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
                </button>
                <button
                  onClick={scrollNext}
                  disabled={!canScrollNext}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
                </button>
              </div>

              {/* Carousel Indicators */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === selectedIndex
                        ? "bg-gray-900 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
