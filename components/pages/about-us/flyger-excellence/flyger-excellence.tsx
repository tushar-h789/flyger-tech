"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import ContentSection from "./ContentSection";
import ImageGallery from "./ImageGallery";

export default function FlygerExcellence() {
  return (
    <section className="relative w-full py-20 md:py-28 bg-gray-950">
      <div className=" mx-auto px-4 md:px-6 lg:px-8 ">
        {/* Top Section - Content */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          <ContentSection />
        </motion.div>

        {/* Bottom Section - Image Gallery */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          <ImageGallery />
        </motion.div>
      </div>
    </section>
  );
}
