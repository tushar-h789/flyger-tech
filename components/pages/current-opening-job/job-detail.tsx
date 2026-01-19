"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { JobOpening } from "./opening-job-data";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

interface JobDetailProps {
  job: JobOpening;
}

export default function JobDetail({ job }: JobDetailProps) {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 max-w-7xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/career"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm md:text-base font-medium">
              Back to Careers
            </span>
          </Link>
        </motion.div>

        {/* Job Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {job.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-base md:text-lg text-gray-600">
            <span>
              <strong>LOCATION:</strong> {job.location}
            </span>
            {job.salary && (
              <span>
                <strong>SALARY:</strong> {job.salary}
              </span>
            )}
          </div>
        </motion.div>

        {/* Job Content */}
        <div className="max-w-4xl">
          {/* What we look for */}
          {job.whatWeLookFor && (
            <motion.section
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                What we look for
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                {job.whatWeLookFor}
              </p>
            </motion.section>
          )}

          {/* Core Responsibilities */}
          {job.coreResponsibilities && job.coreResponsibilities.length > 0 && (
            <motion.section
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Core Responsibilities
              </h2>
              <ul className="space-y-3">
                {job.coreResponsibilities.map((responsibility, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 text-base md:text-lg text-gray-700"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{responsibility}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* Core Requirements */}
          {job.coreRequirements && job.coreRequirements.length > 0 && (
            <motion.section
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Core Requirements
              </h2>
              <ul className="space-y-3">
                {job.coreRequirements.map((requirement, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 text-base md:text-lg text-gray-700"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{requirement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* Qualifications */}
          {job.qualifications && job.qualifications.length > 0 && (
            <motion.section
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Qualifications
              </h2>
              <ul className="space-y-3">
                {job.qualifications.map((qualification, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 text-base md:text-lg text-gray-700"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{qualification}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <motion.section
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Benefits
              </h2>
              <ul className="space-y-3">
                {job.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 text-base md:text-lg text-gray-700"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* Apply Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewportConfig}
            transition={{ delay: 0.3 }}
            className="mt-12"
          >
            <Link href="/contact-us">
              <AnimatedButton
                variant="primary"
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg text-base md:text-lg font-semibold transition-colors duration-300"
              >
                Apply Now
              </AnimatedButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
