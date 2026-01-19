"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { jobOpenings } from "./opening-job-data";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import AnimatedButton from "@/components/common/AnimatedButton";

export default function CurrentOpeningJob() {
  return (
    <section className="w-full py-16 md:py-20 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Left Label */}
          <div className="shrink-0 lg:w-40">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={sectionViewportConfig}
              transition={{ duration: 0.6 }}
              className="pt-2 text-base md:text-xl font-bold tracking-[0.28em] text-gray-600 uppercase"
            >
              Current Openings
            </motion.p>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            {/* Introduction Text */}
            <motion.p
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="text-base md:text-lg text-gray-700 leading-relaxed mb-8 md:mb-12"
            >
              Become a part of our team and help shape the future of technology.
              We&apos;re seeking passionate, creative, and committed individuals
              for the following positions.
            </motion.p>

            {/* Job Cards Grid */}
            <motion.div
              variants={sectionContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {jobOpenings.map((job, index) => (
                <motion.div
                  key={job.id}
                  variants={sectionContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={sectionViewportConfig}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg border border-gray-200 p-6 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  {/* Category */}
                  <p className="text-sm md:text-base text-gray-500 mb-2">
                    {job.category}
                  </p>

                  {/* Job Title */}
                  <h3 className="text-xl md:text-xl xl:text-2xl font-bold text-gray-900 mb-3">
                    {job.title}
                  </h3>

                  {/* Location and Type */}
                  <p className="text-sm md:text-base text-gray-600 mb-6">
                    {job.location} - {job.type}
                  </p>

                  {/* Job Details Button */}
                  <Link href={`/career/${job.slug}`} className="mt-auto">
                    {/* <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg text-sm md:text-base font-semibold transition-colors duration-300"
                    >
                      Job Details
                    </motion.button> */}
                    <AnimatedButton
                      variant="primary"
                      size="lg"
                      className="mt-6 md:mt-8 bg-gradient-primary"
                    >
                      Job Details
                    </AnimatedButton>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
