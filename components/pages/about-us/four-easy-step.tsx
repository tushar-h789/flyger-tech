"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useSpring, animated } from "@react-spring/web";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

// Import images for each step
import banner1 from "@/public/images/home/banner/banner-1.webp";
import banner2 from "@/public/images/home/banner/banner-2.webp";
import banner3 from "@/public/images/home/banner/banner-3.png";
import banner4 from "@/public/images/home/banner/banner-4.jpg";

const steps = [
  {
    number: "01",
    title: "Initial Consultation & Discovery",
    description:
      "We start by understanding your business goals, target audience, and technical requirements. Through detailed consultation, we analyze your needs and create a comprehensive strategy.",
    image: banner1,
  },
  {
    number: "02",
    title: "Strategic Planning & Design",
    description:
      "Our expert team creates detailed project plans, wireframes, and visual designs. We ensure every aspect aligns with your brand identity and business objectives.",
    image: banner2,
  },
  {
    number: "03",
    title: "Development & Implementation",
    description:
      "Using cutting-edge technologies and agile methodologies, we build your solution with precision. Regular updates and transparent communication keep you informed throughout.",
    image: banner3,
  },
  {
    number: "04",
    title: "Launch & Ongoing Support",
    description:
      "We deploy your solution with thorough testing and optimization. Post-launch, we provide 24/7 support, maintenance, and continuous improvements to ensure long-term success.",
    image: banner4,
  },
];

export default function FourEasyStep() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Preload all images for smooth transitions
  useEffect(() => {
    steps.forEach((step) => {
      const img = new window.Image();
      img.src = step.image.src;
    });
  }, []);

  // Vertical parallax spring animation for background image
  const [{ y }, api] = useSpring(() => ({
    y: 0,
    config: { tension: 280, friction: 60 },
  }));

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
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
      const parallaxOffset = (progress - 0.5) * sectionHeight * 0.5;
      api.start({ y: parallaxOffset });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [api]);

  // Get current step index
  const currentStepIndex = hoveredStep !== null ? hoveredStep : 0;

  return (
    <section className="w-full bg-white">
      {/* Top Section - Header */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Heading */}
          <motion.div
            className="space-y-4"
            variants={sectionContentItemVariants}
          >
            <motion.p
              className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-600"
              variants={sectionContentItemVariants}
            >
              HOW WE WORKS
            </motion.p>
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
              variants={sectionContentItemVariants}
            >
              4 Easy Steps to Achieve Your Business Goal
            </motion.h2>
          </motion.div>

          {/* Right Side - Description */}
          <motion.div variants={sectionContentItemVariants}>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed text-right">
              At Flyger Tech, we follow a proven 4-step process to transform
              your business vision into reality. With 500+ successful projects
              and 98% client satisfaction, we combine technical expertise with
              strategic planning to deliver exceptional digital solutions.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Main Section - Background Image with Steps Overlay */}
      <div
        ref={sectionRef}
        className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden"
      >
        {/* Background Images with Parallax and Crossfade Transition */}
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            className="absolute inset-0"
            initial={{ opacity: index === 0 ? 1 : 0 }}
            animate={{
              opacity: currentStepIndex === index ? 1 : 0,
            }}
            transition={{
              duration: 0.7,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            style={{
              pointerEvents: currentStepIndex === index ? "auto" : "none",
            }}
          >
            <animated.div
              style={{
                transform: y.to((value) => `translateY(${value}px)`),
                willChange: "transform",
              }}
              className="absolute inset-0"
            >
              <Image
                src={step.image}
                alt={`Step ${index + 1} Background`}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
            </animated.div>
          </motion.div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Steps Overlay */}
        <div className="relative z-20 h-full w-full">
          <div className="h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className={`relative h-full flex flex-col justify-center items-center p-6 md:p-8 lg:p-10 cursor-pointer group ${
                  index < steps.length - 1 ? "border-r border-white/40" : ""
                }`}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={sectionViewportConfig}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Step Number - Large Outlined */}
                <motion.div
                  className="relative mb-4"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span
                    className="text-7xl md:text-8xl lg:text-9xl font-bold text-white"
                    style={{
                      WebkitTextStroke: "2px white",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {step.number}
                  </span>
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: hoveredStep === index ? 0.3 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <span
                      className="text-7xl md:text-8xl lg:text-9xl font-bold text-white blur-md"
                      style={{
                        WebkitTextStroke: "2px white",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {step.number}
                    </span>
                  </motion.div>
                </motion.div>

                {/* Step Title */}
                <motion.h3
                  className="text-white text-lg md:text-xl lg:text-2xl font-semibold text-center mb-3"
                  animate={{
                    scale: hoveredStep === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {step.title}
                </motion.h3>

                {/* Step Description - Show on hover */}
                <motion.p
                  className="text-white/90 text-sm md:text-base text-center px-2 max-w-xs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredStep === index ? 1 : 0,
                    y: hoveredStep === index ? 0 : 10,
                  }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {step.description}
                </motion.p>

                {/* Active Indicator Line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white"
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: hoveredStep === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
