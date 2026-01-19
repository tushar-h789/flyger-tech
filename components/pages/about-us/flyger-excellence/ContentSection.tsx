"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

export default function ContentSection() {
  return (
    <motion.div
      className="container mx-auto px-2 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-start"
      variants={sectionContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
    >
      {/* Left Side - Title */}
      <motion.div
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewportConfig}
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
          Flyger Excellence Through Innovation
        </h2>
      </motion.div>

      {/* Right Side - Description and Button */}
      <motion.div
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewportConfig}
        className="space-y-6"
      >
        {/* First Paragraph */}
        <p className="text-sm md:text-base text-gray-400 leading-relaxed">
          At Flyger Tech, our journey is fired by passion—our core spark. The
          secret to our innovation and success? It&apos;s the fusion of
          relentless dedication, a heart that beats for design, and a drive to
          innovate!
        </p>

        {/* Second Paragraph */}
        <p className="text-sm md:text-base text-gray-400 leading-relaxed">
          With years of experience in the field, we have honed our skills to
          become a leading agency. We combine creativity with cutting-edge
          technology to deliver exceptional digital solutions that drive
          business growth and exceed client expectations.
        </p>

        {/* CTA Button */}
        <div className="pt-2">
          <Link href="/portfolio">
            <AnimatedButton
              variant="primary"
              size="lg"
              className="bg-amber-400 hover:bg-amber-500 text-white py-2 rounded-lg text-base md:text-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Discover our work
            </AnimatedButton>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
