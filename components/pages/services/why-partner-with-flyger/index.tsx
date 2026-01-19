"use client";

import Image from "next/image";
import AnimatedGradientBackground from "./animated-gradient-background";
import FloatingElements from "./floating-elements";
import SectionHeader from "./section-header";
import StatsCounter from "./stats-counter";
import FeatureCard from "./feature-card";
import { AnimationStyles, MouseTrackingScript } from "./animations";
import { features, stats } from "./data";

interface WhyPartnerWithFlygerProps {
  decorativeImageSrc?: string;
}

export default function WhyPartnerWithFlyger({
  decorativeImageSrc,
}: WhyPartnerWithFlygerProps) {
  // Split features into two columns for desktop
  const leftColumn = features.slice(0, 3);
  const rightColumn = features.slice(3);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#050607] to-[#0A0B0E] py-16 md:py-20 lg:py-24">
      <AnimationStyles />
      <MouseTrackingScript />

      <AnimatedGradientBackground />
      <FloatingElements />

      {/* Optional decorative image */}
      {decorativeImageSrc && (
        <div className="pointer-events-none absolute bottom-0 left-0 w-1/3 opacity-20">
          <div className="relative h-96 w-96">
            <Image
              src={decorativeImageSrc}
              alt=""
              fill
              className="object-contain object-left-bottom"
              priority={false}
            />
          </div>
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column - Header */}
          <div className="lg:col-span-4">
            <SectionHeader />
            <StatsCounter stats={stats} />
          </div>

          {/* Right column - Features grid */}
          <div className="lg:col-span-8">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Left column features */}
              <div className="space-y-6">
                {leftColumn.map((feature, index) => (
                  <FeatureCard
                    key={feature.title}
                    feature={feature}
                    index={index}
                  />
                ))}
              </div>

              {/* Right column features with staggered animation */}
              <div className="space-y-6 md:mt-8">
                {rightColumn.map((feature, index) => (
                  <FeatureCard
                    key={feature.title}
                    feature={feature}
                    index={index + 3}
                  />
                ))}
              </div>
            </div>

            {/* CTA section */}
            {/* <CTASection /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
