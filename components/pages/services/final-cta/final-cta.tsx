"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";
import ContactModal from "./ContactModal";
import type { LinkCTA, Img } from "@/components/pages/services/data";

export interface FinalCTAProps {
  title: string;
  description: string;
  cta: LinkCTA;
  image: Img;
}

export default function FinalCTA({
  title,
  description,
  cta,
  image,
}: FinalCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative w-full py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
          priority
        />
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-900/70 to-gray-900/80" />
        {/* Additional gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top Left Glow */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-blue-800 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        {/* Bottom Right Glow */}
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500 rounded-full opacity-15 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        {/* Center Sparkle */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: {
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Sparkles className="w-32 h-32 text-blue-400/20" />
        </motion.div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Title */}
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 leading-tight"
            variants={sectionContentItemVariants}
          >
            {title}
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto"
            variants={sectionContentItemVariants}
          >
            {description}
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={sectionContentItemVariants}>
            <AnimatedButton
              variant="primary"
              size="lg"
              className="bg-gradient-primary group shadow-2xl hover:shadow-blue-500/50 transition-all duration-300"
              onClick={() => setIsModalOpen(true)}
            >
              {cta.label}
            </AnimatedButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/10 to-transparent" />

      {/* Contact Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName={title}
      />
    </section>
  );
}
