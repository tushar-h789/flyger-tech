"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PortfolioItem } from "./portfolio-section-data";

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
}

// Size configurations for different card sizes
const sizeConfig = {
  small: {
    aspectRatio: "aspect-[4/5]", // Taller, portrait-like
    minHeight: "min-h-[350px]",
    padding: "p-4 md:p-5",
    titleSize: "text-lg md:text-xl lg:text-2xl",
    subtitleSize: "text-xs md:text-sm",
  },
  medium: {
    aspectRatio: "aspect-[4/3]", // Standard landscape
    minHeight: "min-h-[400px]",
    padding: "p-5 md:p-6",
    titleSize: "text-xl md:text-2xl lg:text-3xl",
    subtitleSize: "text-sm md:text-base",
  },
  large: {
    aspectRatio: "aspect-[3/2]", // Wider landscape
    minHeight: "min-h-[450px]",
    padding: "p-6 md:p-8",
    titleSize: "text-2xl md:text-3xl lg:text-4xl",
    subtitleSize: "text-sm md:text-base",
  },
};

export default function PortfolioCard({ item, index }: PortfolioCardProps) {
  const config = sizeConfig[item.size];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-lg bg-gray-900 cursor-pointer w-full block"
      style={{ marginBottom: "20px", breakInside: "avoid" }}
    >
      <Link href={`/portfolio/${item.slug}`} className="block w-full relative">
        {/* Image Container - Variable size based on card size */}
        <div
          className={`relative w-full overflow-hidden bg-gray-800 rounded-lg ${config.aspectRatio} ${config.minHeight}`}
        >
          {/* Image wrapper */}
          <div className="absolute inset-0">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={index < 3}
            />
          </div>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300 pointer-events-none rounded-lg" />

          {/* Content Overlay */}
          <div
            className={`absolute inset-0 flex flex-col justify-end ${config.padding} z-10 pointer-events-none`}
          >
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`${config.subtitleSize} font-medium text-white/80 mb-2`}
            >
              {item.subtitle}
            </motion.p>

            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
              className={`${config.titleSize} font-bold text-white leading-tight`}
            >
              {item.title}
            </motion.h3>
          </div>

          {/* Hover Effect Border */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 transition-colors duration-300 rounded-lg pointer-events-none" />
        </div>
      </Link>
    </motion.div>
  );
}
