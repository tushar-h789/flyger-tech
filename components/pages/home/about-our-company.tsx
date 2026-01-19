"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Users, Award } from "lucide-react";
import Image from "next/image";
import AnimatedButton from "@/components/common/AnimatedButton";
import aboutOurCompanyImage from "@/public/images/home/banner/banner-1.webp";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionStatCardVariants,
  sectionContentItemVariants,
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

const features = [
  "Cutting-Edge Web & Mobile Development Solutions",
  "User-Centric UI/UX Design Excellence",
  "Data-Driven Digital Marketing Strategies",
];

export default function AboutOurCompany() {
  return (
    <section className="w-full py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Image with Overlay Cards */}
          <motion.div className="relative" variants={sectionLeftVariants}>
            {/* Main Image */}
            <div className="relative w-full h-[500px] md:h-[600px] rounded-lg overflow-hidden">
              <Image
                src={aboutOurCompanyImage}
                alt="Flyger Tech - Digital Solutions Team"
                fill
                className="object-cover"
                priority
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            </div>

            {/* Stat Cards Overlay */}
            <div className="absolute bottom-6 left-6 flex gap-4">
              {/* Happy User Card */}
              <motion.div
                className="backdrop-blur-sm rounded-lg p-4 md:p-5 text-white shadow-xl"
                variants={sectionStatCardVariants}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Users className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mb-1">500+</div>
                <div className="text-sm md:text-base text-gray-300">
                  Projects Delivered
                </div>
              </motion.div>

              {/* Award Winner Card */}
              <motion.div
                className="backdrop-blur-sm rounded-lg p-4 md:p-5 text-white shadow-xl"
                variants={sectionStatCardVariants}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Award className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mb-1">98%</div>
                <div className="text-sm md:text-base text-gray-300">
                  Client Satisfaction
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={sectionRightVariants}
          >
            {/* Headline */}
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
              variants={sectionContentItemVariants}
            >
              Transforming businesses with innovative digital solutions.
            </motion.h2>

            {/* Features List */}
            <motion.div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  variants={sectionFeatureItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={sectionViewportConfig}
                  transition={{
                    delay: 0.3 + index * 0.1,
                  }}
                >
                  <div className="mt-1 p-1 bg-gradient-primary rounded-full shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <AnimatedButton
              variant="primary"
              size="lg"
              className="mt-6 md:mt-8 bg-gradient-primary"
            >
              Discover More
            </AnimatedButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
