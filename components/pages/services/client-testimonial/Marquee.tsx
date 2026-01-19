"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import TestimonialCard from "./TestimonialCard";
import type { TestimonialItem } from "@/components/pages/services/data";

interface MarqueeProps {
  items: TestimonialItem[];
  speed?: number; // Speed of the marquee (higher = slower)
}

export default function TestimonialMarquee({
  items,
  speed = 50,
}: MarqueeProps) {
  return (
    <div className="relative w-full py-2 sm:py-3 md:py-4">
      {/* Gradient Fades - Custom gradients to match design */}
      <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-16 sm:w-20 md:w-24 lg:w-32 bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-16 sm:w-20 md:w-24 lg:w-32 bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none" />

      {/* React Fast Marquee */}
      <Marquee
        speed={speed}
        gradient={false} // We're using custom gradients above
        direction="left" // Scrolls from right to left (items appear from right)
        pauseOnHover={true}
        className="py-2"
      >
        {items.map((item, index) => (
          <div key={index} className="mr-4 sm:mr-5 md:mr-6">
            <TestimonialCard testimonial={item} />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
