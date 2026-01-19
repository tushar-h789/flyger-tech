"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { sectionRightVariants } from "@/lib/animation/section-animation";
import type { Img } from "@/components/pages/services/data";

interface ImageSectionProps {
  image: Img;
  alt: string;
}

export default function ImageSection({ image, alt }: ImageSectionProps) {
  return (
    <motion.div
      className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
      variants={sectionRightVariants}
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover object-center"
        sizes="(max-width: 768px) 100vw, 50vw"
        quality={90}
        priority
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-bl from-gray-900/20 via-transparent to-transparent" />

      {/* Decorative elements - Different positioning */}
      <div className="absolute top-4 left-4 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-2xl" />
      <div className="absolute bottom-4 right-4 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-3xl" />

      {/* Additional decorative element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-500 rounded-full opacity-5 blur-3xl" />
    </motion.div>
  );
}
