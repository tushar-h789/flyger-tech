"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import FeatureCard from "./FeatureCard";
import { getIcon } from "./icon-map";
import type { WhyFeature } from "@/components/pages/services/data";

export interface WhyChoiceUsProps {
  title: string;
  subTitle: string;
  features: WhyFeature[];
}

export default function WhyChoiceUs({
  title,
  subTitle,
  features,
}: WhyChoiceUsProps) {
  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="text-center mb-10 md:mb-12 lg:mb-16"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight"
            variants={sectionContentItemVariants}
          >
            {title}
          </motion.h2>
          <motion.p
            className="text-sm md:text-base text-gray-600 leading-relaxed max-w-3xl mx-auto"
            variants={sectionContentItemVariants}
          >
            {subTitle}
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {features.map((feature, index) => {
            const Icon = getIcon(feature.icon);
            return (
              <FeatureCard
                key={index}
                feature={feature}
                icon={Icon}
                index={index}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full opacity-30 blur-3xl -z-10" />
    </section>
  );
}
