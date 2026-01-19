"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

// Placeholder images - replace with actual office images
import officeImage1 from "@/public/images/about-us/banner/banner-inner.jpg";
import teamPhoto from "@/public/images/about-us/banner/banner-inner.jpg";

export default function CareerOpportunities() {
  return (
    <section className="relative w-full py-16 md:py-20 lg:py-24 bg-gray-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - Visual Collage */}
          <motion.div
            variants={sectionLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="relative"
          >
            {/* Career Opportunities Label */}
            <h3 className="text-sm md:text-base font-bold text-gray-900 mb-6 tracking-wider uppercase">
              Career Opportunities
            </h3>

            {/* Image Collage Container */}
            <div className="relative">
              {/* Main Circular Image */}
              <div className="relative w-full max-w-md mx-auto lg:mx-0">
                <div className="relative aspect-square rounded-full overflow-hidden shadow-2xl">
                  <Image
                    src={officeImage1}
                    alt="Creative Office Space"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>

                {/* Decorative Cutout 1 - Top Right */}
                {/* <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={sectionViewportConfig}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute -top-4 -right-4 w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-xl z-10"
                  style={{
                    clipPath: "polygon(20% 0%, 100% 0%, 100% 80%, 0% 100%)",
                  }}
                >
                  <Image
                    src={officeImage1}
                    alt="Office Space"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </motion.div> */}

                {/* Decorative Cutout 2 - Right Side */}
                {/* <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={sectionViewportConfig}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute top-1/2 -right-8 w-24 h-40 md:w-32 md:h-56 rounded-xl overflow-hidden shadow-xl z-10"
                  style={{
                    clipPath: "polygon(0% 10%, 100% 0%, 100% 90%, 0% 100%)",
                  }}
                >
                  <Image
                    src={officeImage1}
                    alt="Office Decor"
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </motion.div> */}
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            variants={sectionRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="flex flex-col justify-center space-y-6 md:space-y-8"
          >
            {/* Main Heading */}
            <motion.h2
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
            >
              Grow, create, and lead with Flyger Tech
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="text-base md:text-lg text-gray-700 leading-relaxed"
            >
              Choose Flyger Tech to embrace your skills and passion. We are your
              growth partner, encouraging creativity and individual development
              while creating excellent user experiences in a fast-paced,
              collaborative atmosphere.
            </motion.p>

            {/* Join Our Team Button */}
            <motion.div
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="pt-2"
            >
              <Link href="/career">
                <AnimatedButton
                  variant="primary"
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg text-base md:text-lg font-semibold transition-colors duration-300"
                >
                  Join Our Team
                </AnimatedButton>
              </Link>
            </motion.div>

            {/* Team Photo - Bottom Right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewportConfig}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl mt-8"
            >
              <Image
                src={teamPhoto}
                alt="Flyger Tech Team"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
