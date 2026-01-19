"use client";

import React from "react";
import TestimonialMarquee from "./Marquee";
import SectionHeader from "./SectionHeader";
import type { TestimonialItem } from "@/components/pages/services/data";

export interface ClientTestimonialProps {
  title: string;
  subTitle?: string;
  items: TestimonialItem[];
}

export default function ClientTestimonial({
  title,
  subTitle,
  items,
}: ClientTestimonialProps) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 overflow-hidden bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <SectionHeader title={title} subTitle={subTitle} />

        {/* Marquee Section */}
        <div className="relative">
          <TestimonialMarquee items={items} speed={50} />
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full opacity-30 blur-3xl -z-10" />
    </section>
  );
}
