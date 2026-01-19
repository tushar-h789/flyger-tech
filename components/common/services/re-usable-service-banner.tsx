"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Default background image - you can replace this with your service banner image
import defaultBannerImage from "@/public/images/home/banner/banner-1.webp";
import AnimatedButton from "@/components/common/AnimatedButton";

export interface ServiceBannerProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  backgroundImage?: StaticImageData | string;
  className?: string;
  height?: string;
  shadowOpacity?: number;
  showButton?: boolean;
  onButtonClick?: () => void;
}

export default function ServiceBanner({
  title,
  description,
  buttonText = "Design My Product Now",
  buttonHref,
  backgroundImage = defaultBannerImage,
  className,
  height = "h-[400px] md:h-[500px] lg:h-[600px]",
  shadowOpacity = 50,
  showButton = true,
  onButtonClick,
}: ServiceBannerProps) {
  return (
    <section
      className={cn("relative w-full overflow-hidden", height, className)}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Shadow Overlay - Dark overlay for better contrast */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: shadowOpacity / 100 }}
      />

      {/* Gradient Overlay for better text readability - Left to right gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Heading */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
              {title}
            </h1>

            {/* Description */}
            <p className="text-sm md:text-base lg:text-lg text-gray-200 leading-relaxed mb-8 max-w-xl">
              {description}
            </p>

            {/* CTA Button */}
            {showButton && (
              <div>
                {buttonHref ? (
                  <Link href={buttonHref}>
                    {/* <Button
                      variant="default"
                      size="lg"
                      className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-base md:text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      {buttonText}
                    </Button> */}
                    <AnimatedButton
                      variant="primary"
                      size="lg"
                      className="mt-6 md:mt-8 bg-gradient-primary"
                    >
                      {buttonText}
                    </AnimatedButton>
                  </Link>
                ) : onButtonClick ? (
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="mt-6 md:mt-8 bg-gradient-primary"
                  >
                    {buttonText}
                  </AnimatedButton>
                ) : (
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="mt-6 md:mt-8 bg-gradient-primary"
                  >
                    {buttonText}
                  </AnimatedButton>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
