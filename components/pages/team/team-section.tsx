"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TeamCard from "./team-card";
import { teamDepartments } from "./team-data";

// Professional animation variants for department sections
const departmentContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const departmentTitleVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax effect for background elements
  const bgY1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Safety check
  if (!teamDepartments || teamDepartments.length === 0) {
    return (
      <section className="relative w-full py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">
            No team members available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-12 md:py-16 lg:py-20 bg-gray-50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="space-y-12 md:space-y-16 lg:space-y-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
            
          {teamDepartments.map((department, deptIndex) => {
            // Safety check for each department
            if (!department.members || department.members.length === 0) {
              return null;
            }

            return (
              <motion.div
                key={deptIndex}
                variants={departmentContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                className="space-y-6 md:space-y-8"
              >
                {/* Department Title with underline animation */}
                <div className="relative">
                  <motion.h2
                    variants={departmentTitleVariants}
                    className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 relative inline-block"
                  >
                    {department.title}
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: false, amount: 0.15 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 origin-left"
                      style={{ transformOrigin: "left" }}
                    />
                  </motion.h2>
                </div>

                {/* Team Members Grid with staggered animation */}
                <motion.div
                  variants={gridContainerVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
                >
                  {department.members.map((member, memberIndex) => (
                    <TeamCard
                      key={`${deptIndex}-${memberIndex}`}
                      member={member}
                      index={deptIndex * 100 + memberIndex}
                    />
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Animated Background decorative elements with parallax */}
      <motion.div
        style={{ y: bgY1 }}
        className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-10 blur-3xl -z-10"
      />
      <motion.div
        style={{ y: bgY2 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full opacity-20 blur-3xl -z-10"
      />
    </section>
  );
}
