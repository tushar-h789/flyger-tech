"use client";

import React from "react";
import { motion } from "framer-motion";
import { sectionViewportConfig } from "@/lib/animation/section-animation";

export default function ServiceTitle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={sectionViewportConfig}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mb-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Digital Solutions & Services
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl">
            Transform your business with cutting-edge web, mobile, design, and
            marketing solutions
          </p>
        </div>

        <div className="flex items-center gap-2 text-white/60">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-sm">Click to explore services</span>
        </div>
      </div>
    </motion.div>
  );
}
