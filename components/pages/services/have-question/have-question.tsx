"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import ImageSection from "./ImageSection";
import ContentSection from "./ContentSection";
import type { FAQItem, Img } from "@/components/pages/services/data";

export interface HaveQuestionProps {
  title: string;
  image: Img;
  faqs: FAQItem[];
}

export default function HaveQuestion({
  title,
  image,
  faqs,
}: HaveQuestionProps) {
  return (
    <section className="relative w-full py-20 md:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Content with FAQ */}
          <ContentSection title={title} faqs={faqs} />

          {/* Right Side - Image */}
          <ImageSection image={image} alt={title} />
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-50 rounded-full opacity-30 blur-3xl -z-10" />
    </section>
  );
}
