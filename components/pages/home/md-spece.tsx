"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote, Sparkles } from "lucide-react";
import AnimatedButton from "@/components/common/AnimatedButton";
import aboutOurCompanyImage from "@/public/images/team-members/md.jpg";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

export default function MdSpece() {
  return (
    <section className="relative w-full py-10 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Header Section */}
          <motion.div
            className="text-center mb-12 md:mb-16"
            variants={sectionContentItemVariants}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-primary/10 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-blue-800" />
              <p className="text-xs sm:text-sm font-semibold text-blue-800 uppercase tracking-wider">
                Message from MD
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
              A Word from Our{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Managing Director
              </span>
            </h2>
          </motion.div>

          {/* Main Content Card */}
          <motion.div
            className="relative bg-white rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100"
            variants={sectionContentItemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            transition={{ delay: 0.2 }}
          >
            {/* Decorative Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary" />

            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-0">
              {/* Left Side - MD Image */}
              <motion.div
                className="relative h-[400px] lg:h-auto"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={sectionViewportConfig}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={aboutOurCompanyImage}
                    alt="MD Sir - Flyger Tech"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20" />

                  {/* Quote Icon - Large Decorative */}
                  <div className="absolute top-8 left-8">
                    <motion.div
                      className="w-20 h-20 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-xl"
                      initial={{ rotate: -10, scale: 0 }}
                      whileInView={{ rotate: 0, scale: 1 }}
                      viewport={sectionViewportConfig}
                      transition={{ delay: 0.5, type: "spring" }}
                    >
                      <Quote className="w-10 h-10 text-blue-600" />
                    </motion.div>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-600/10 to-transparent rounded-tl-full" />
                </div>
              </motion.div>

              {/* Right Side - Speech Content */}
              <div className="p-6 md:p-10 lg:p-12">
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={sectionViewportConfig}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {/* Speech Content with Quote Style */}
                  <div className="relative">
                    {/* Opening Quote Mark */}
                    <div className="absolute -top-4 -left-2">
                      <Quote className="w-12 h-12 text-blue-600/20 rotate-180" />
                    </div>

                    <div className="space-y-5 md:pl-6">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed italic">
                        At Flyger Tech, we believe in transforming businesses
                        through innovative digital solutions. Our commitment to
                        excellence, combined with cutting-edge technology, has
                        enabled us to deliver over{" "}
                        <span className="font-bold text-primary-blue">
                          500+
                        </span>{" "}
                        successful projects with{" "}
                        <span className="font-bold text-primary-blue">98%</span>{" "}
                        client satisfaction.
                      </p>
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        We are dedicated to providing world-class web
                        development, mobile applications, UI/UX design, and
                        digital marketing services that drive real business
                        growth. Our team of experts works tirelessly to ensure
                        every project exceeds expectations.
                      </p>
                      <p className="text-lg md:text-xl leading-relaxed font-bold bg-gradient-primary bg-clip-text text-transparent">
                        Together, we build the future of digital innovation.
                      </p>
                    </div>

                    {/* Closing Quote Mark */}
                    <div className="absolute -bottom-4 -right-2">
                      <Quote className="w-12 h-12 text-primary-blue/20" />
                    </div>
                  </div>

                  {/* MD Signature Section */}
                  <motion.div
                    className="pt-6 border-t-2 border-dashed border-gray-200 flex items-center justify-between flex-wrap gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: 0.6 }}
                  >
                    <div>
                      <p className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                        Managing Director
                      </p>
                      <p className="text-base md:text-lg text-gray-600">
                        Flyger Tech
                      </p>
                    </div>

                    {/* Decorative Signature Line */}
                    <div className="flex-1 max-w-xs h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent hidden md:block" />
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: 0.7 }}
                    className="pt-4"
                  >
                    <Link href="/team-members">
                      <AnimatedButton
                        variant="primary"
                        size="lg"
                        className="bg-gradient-primary group w-full sm:w-auto"
                      >
                        <span>Meet Our Team</span>
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </AnimatedButton>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Decorative Bottom Element */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
