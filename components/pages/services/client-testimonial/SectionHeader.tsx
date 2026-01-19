"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

interface SectionHeaderProps {
  title: string;
  subTitle?: string;
}

export default function SectionHeader({ title, subTitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="text-center mb-10 md:mb-12 lg:mb-16"
      variants={sectionContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
    >
      <motion.h2
        className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 md:mb-6 leading-tight"
        variants={sectionContentItemVariants}
      >
        {title}
      </motion.h2>
      {subTitle && (
        <motion.p
          className="text-sm md:text-base text-gray-600 leading-relaxed max-w-3xl mx-auto"
          variants={sectionContentItemVariants}
        >
          {subTitle}
        </motion.p>
      )}
    </motion.div>
  );
}
