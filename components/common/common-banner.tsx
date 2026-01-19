"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CommonBannerProps {
  title: string;
  backgroundSrc: StaticImageData | string;
  className?: string;
  breadcrumbLabel?: string;
  breadcrumbHref?: string;
  height?: string;
  showBreadcrumb?: boolean;
}

export default function CommonBanner({
  title,
  backgroundSrc,
  className,
  breadcrumbLabel,
  breadcrumbHref = "/",
  height = "h-[200px] md:h-[340px]",
  showBreadcrumb = true,
}: CommonBannerProps) {
  return (
    <section
      className={cn("relative w-full overflow-hidden", height, className)}
    >
      {/* Background */}
      <Image
        src={backgroundSrc}
        alt={title}
        fill
        priority
        className="object-cover object-center"
      />

      {/* Overlay (dark + slight tint like screenshot) */}
      <div className="absolute inset-0 bg-slate-900/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-white font-medium tracking-tight text-4xl md:text-6xl">
            {title}
          </h1>

          {/* Breadcrumb */}
          {showBreadcrumb && breadcrumbLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mt-4 flex items-center justify-center gap-2 text-sm"
            >
              <Link
                href="/"
                className="text-white/85 hover:text-white transition-colors"
              >
                Home
              </Link>

              <ChevronRight className="h-4 w-4 text-white/70" />

              {breadcrumbHref && breadcrumbHref !== "/" ? (
                <Link
                  href={breadcrumbHref}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  {breadcrumbLabel}
                </Link>
              ) : (
                <span className="text-white/85">{breadcrumbLabel}</span>
              )}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
