"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedButton from "@/components/common/AnimatedButton";
import type { ServiceCaseItem } from "@/components/pages/services/data";

interface CaseSlideProps {
  item: ServiceCaseItem;
  isActive: boolean;
}

export default function CaseSlide({ item, isActive }: CaseSlideProps) {
  return (
    <div className="flex items-center justify-center">
      <div
        className={`mx-auto w-full max-w-6xl transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-60"
        }`}
      >
        <div className="relative overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* image */}
            <div className="relative h-[320px] sm:h-[380px] lg:h-[520px]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 55vw"
                quality={90}
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/45 via-transparent to-transparent" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
            </div>

            {/* content */}
            <div className="flex h-full flex-col justify-center p-4 sm:p-6 lg:p-8">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                {item.title}
              </h3>

              <p className="mt-5 text-sm sm:text-base leading-relaxed max-w-xl text-gray-300">
                {item.description}
              </p>

              <div className="mt-8">
                <Link href={item.cta.href}>
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="bg-gradient-primary group"
                  >
                    {item.cta.label}
                  </AnimatedButton>
                </Link>
              </div>
            </div>
          </div>

          {/* subtle overlay when inactive */}
          {!isActive && (
            <div className="pointer-events-none absolute inset-0 bg-black/10" />
          )}
        </div>
      </div>
    </div>
  );
}
