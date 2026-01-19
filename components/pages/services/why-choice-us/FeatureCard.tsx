"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import type { LucideIcon } from "lucide-react";
import type { WhyFeature } from "@/components/pages/services/data";

interface FeatureCardProps {
  feature: WhyFeature;
  icon: LucideIcon;
  index: number;
}

export default function FeatureCard({
  feature,
  icon: Icon,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      className="group relative p-5 md:p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
      variants={sectionFeatureItemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
      transition={{
        delay: 0.2 + index * 0.1,
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
    >
      {/* Icon */}
      <div className="flex items-start gap-4">
        <div className="mt-1 p-2.5 bg-gradient-primary rounded-lg shrink-0 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
            {feature.title}
          </h3>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>

      {/* Hover effect gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent rounded-xl transition-all duration-300 pointer-events-none" />
    </motion.div>
  );
}
