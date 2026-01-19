"use client";

import React from "react";
import { motion } from "framer-motion";
import { sectionViewportConfig } from "@/lib/animation/section-animation";

export interface PricingHeaderProps {
  title?: string;
  subtitle?: string;
}

export default function PricingHeader({
  title = "Choose the Pricing plan",
  subtitle = "Pricing Plans",
}: PricingHeaderProps) {
  return (
    <motion.div
      className="text-center mb-6 md:mb-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={sectionViewportConfig}
      transition={{ duration: 0.6 }}
    >
      <p className="text-xs sm:text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">
        {subtitle}
      </p>

      <div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          {title}
        </h2>
      </div>
    </motion.div>
  );
}
