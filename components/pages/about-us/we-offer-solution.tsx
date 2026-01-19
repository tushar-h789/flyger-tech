"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import { useSpring, animated } from "@react-spring/web";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionContentItemVariants,
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

const features = [
  "Strategic Analysis for Businesses",
  "24/7 Support at Any Time",
  "Exceptional Atmosphere",
  "Complimentary Breakfast",
  "Orientation for Business",
  "No Booking Fees",
  "Exceptional Atmosphere",
  "Analyze the Problems You are Facing",
];

export default function WeOfferSolution() {
  const imageRef = useRef<HTMLDivElement>(null);

  // Vertical parallax spring animation for image
  const [{ y }, api] = useSpring(() => ({
    y: 0,
    config: { tension: 280, friction: 60 },
  }));

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionHeight = rect.height;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight - sectionTop) / (windowHeight + sectionHeight)
        )
      );

      // Parallax effect: image moves slower than scroll
      // Creates depth effect as user scrolls
      const parallaxOffset = (progress - 0.5) * sectionHeight * 0.5;
      api.start({ y: parallaxOffset });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [api]);

  return (
    <section className="w-full py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Heading, Title, and Image */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={sectionLeftVariants}
          >
            {/* Small Uppercase Heading */}
            <motion.p
              className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-600"
              variants={sectionContentItemVariants}
            >
              ABOUT FLYGER TECH
            </motion.p>

            {/* Large Headline */}
            <motion.h2
              className="text-2xl md:text-2xl lg:text-3xl font-normal text-gray-900 leading-tight"
              variants={sectionContentItemVariants}
            >
              We work with you to Make your Vision a Reality
            </motion.h2>

            {/* Image with Parallax Effect */}
            <motion.div
              ref={imageRef}
              className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden mt-8"
              variants={sectionContentItemVariants}
            >
              <animated.div
                style={{
                  transform: y.to((value) => `translateY(${value}px)`),
                  willChange: "transform",
                }}
                className="absolute inset-0"
              >
                <Image
                  src={aboutBannerImage}
                  alt="Flyger Tech Team - Professional Business Team"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </animated.div>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={sectionRightVariants}
          >
            {/* Large Headline */}
            <motion.h2
              className="text-2xl md:text-2xl lg:text-3xl font-normal text-gray-900 leading-tight"
              variants={sectionContentItemVariants}
            >
              We offer solutions that create Significant opportunities for the
              growth of your business.
            </motion.h2>

            {/* Paragraph */}
            <motion.p
              className="text-base md:text-lg text-gray-700 leading-relaxed"
              variants={sectionContentItemVariants}
            >
              Being a prominent retail digital marketing company, we offer a
              variety of services to retail brands. We help our clients create
              strategic and highly effective retail marketing strategies.
              Results oriented retail digital marketing campaigns.
            </motion.p>

            {/* Two Column Features List */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-2 "
              variants={sectionContentItemVariants}
            >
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
                  <div className="mt-1 p-1 bg-blue-900 rounded-full shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-base  text-gray-700 leading-relaxed">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            {/* <motion.button
              variants={sectionContentItemVariants}
              className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 md:py-5 rounded-lg font-semibold text-base md:text-lg transition-colors duration-300 mt-4"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Discover More
            </motion.button> */}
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
