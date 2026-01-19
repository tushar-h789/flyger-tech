"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionContentItemVariants,
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";
import type { Img } from "@/components/pages/services/data";

export interface ImpactSectionProps {
  title: string;
  description: string;
  highlights: { title: string; description: string }[];
  cta?: { label: string; href: string };
  image: Img;
}

export default function ReadyToReachMore({
  title,
  description,
  highlights,
  cta,
  image,
}: ImpactSectionProps) {
  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Image */}
          <motion.div
            className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            variants={sectionLeftVariants}
          >
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              quality={90}
            />
            {/* Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-transparent" />

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-2xl" />
            <div className="absolute bottom-4 left-4 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-3xl" />
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={sectionRightVariants}
          >
            {/* Title */}
            <motion.h2
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
              variants={sectionContentItemVariants}
            >
              {title}
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-sm md:text-base text-gray-600 leading-relaxed"
              variants={sectionContentItemVariants}
            >
              {description}
            </motion.p>

            {/* Highlights Grid */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-8"
              variants={sectionContentItemVariants}
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="group relative p-3 md:p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                  variants={sectionFeatureItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={sectionViewportConfig}
                  transition={{
                    delay: 0.3 + index * 0.1,
                  }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.2 },
                  }}
                >
                  {/* Icon */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-gradient-primary rounded-lg shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        {highlight.title}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover effect gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent rounded-xl transition-all duration-300 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            {cta && (
              <motion.div
                className=""
                variants={sectionContentItemVariants}
              >
                <Link href={cta.href}>
                  {/* <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="bg-gradient-primary group"
                    delay={0.6}
                  >
                    <span className="flex items-center gap-2">
                      {cta.label}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </AnimatedButton> */}
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="mt-6 md:mt-8 bg-gradient-primary"
                  >
                    {cta.label}
                  </AnimatedButton>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full opacity-30 blur-3xl -z-10" />
    </section>
  );
}
