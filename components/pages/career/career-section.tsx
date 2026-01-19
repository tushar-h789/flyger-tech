"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  sectionLeftVariants,
  sectionRightVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

// Placeholder images - replace with actual office/team images
import officeImage1 from "@/public/images/about-us/banner/banner-inner.jpg";
import meetingRoomImage from "@/public/images/about-us/banner/banner-inner.jpg";

export default function CareerSection() {
  return (
    <section className="relative w-full py-16 md:py-20 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - Large Image */}
          <motion.div
            variants={sectionLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="relative"
          >
            {/* Large Rectangular Image */}
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src={officeImage1}
                alt="Flyger Tech Team Collaboration"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
                priority
              />
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            variants={sectionRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="flex flex-col space-y-6 md:space-y-8"
          >
            {/* Small Square Image - Top Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={sectionViewportConfig}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[300px] md:max-w-[350px] h-[250px] md:h-[300px] rounded-lg overflow-hidden shadow-lg self-end lg:self-start"
            >
              <Image
                src={meetingRoomImage}
                alt="Flyger Tech Meeting Room"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 350px"
              />
            </motion.div>

            {/* Text Block and Button */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={sectionViewportConfig}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-base md:text-lg text-gray-900 leading-relaxed"
              >
                Are you searching for a career where you can create, shape, and
                celebrate the extraordinary? Look no further you&apos;ve found
                the perfect place!
              </motion.p>

              {/* Join Our Team Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={sectionViewportConfig}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="pt-2"
              >
                <Link href="/contact-us">
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg text-base md:text-lg font-semibold transition-colors duration-300"
                  >
                    Join Our Team
                  </AnimatedButton>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Large Slogan - Bottom with Smooth Letter Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={sectionViewportConfig}
          transition={{ delay: 0.4 }}
          className="mt-16 md:mt-20 lg:mt-24"
        >
          <div className="text-center">
            {/* First Line: GROW WITH */}
            <div className="flex flex-wrap justify-center items-center gap-1 md:gap-2 mb-2 ">
              {["G", "R", "O", "W", " ", "W", "I", "T", "H"].map(
                (letter, index) => (
                  <motion.span
                    key={`line1-${index}`}
                    initial={{ opacity: 0, y: 80, scale: 0.3, rotateX: -90 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{
                      delay: 0.5 + index * 0.08,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      mass: 0.8,
                    }}
                    className={`text-4xl md:text-5xl lg:text-6xl xl:text-[150px] font-bold text-gray-600 ${
                      letter === " " ? "w-4 md:w-8 lg:w-12 xl:w-16" : ""
                    }`}
                    style={{
                      display: "inline-block",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                )
              )}
            </div>

            {/* Second Line: FLYGER TECH */}
            <div className="flex flex-wrap justify-center items-center gap-1 md:gap-2">
              {["F", "L", "Y", "G", "E", "R", " ", "T", "E", "C", "H"].map(
                (letter, index) => (
                  <motion.span
                    key={`line2-${index}`}
                    initial={{ opacity: 0, y: 80, scale: 0.3, rotateX: -90 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{
                      delay: 0.5 + 9 * 0.08 + index * 0.08,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      mass: 0.8,
                    }}
                    className={`text-4xl md:text-5xl lg:text-6xl xl:text-[150px] font-bold text-gray-600 ${
                      letter === " " ? "w-4 md:w-8 lg:w-12 xl:w-16" : ""
                    }`}
                    style={{
                      display: "inline-block",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
