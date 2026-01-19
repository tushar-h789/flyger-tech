"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

interface FAQItem {
  question: string;
  answer: string;
}

const careerFAQs: FAQItem[] = [
  {
    question: "How can I apply for a position?",
    answer:
      "You can apply for a position by clicking on the 'Job Details' button for any open position listed on our careers page. This will take you to a detailed job description page where you can find an 'Apply Now' button that will redirect you to our contact form. Fill out the form with your details, and our HR team will get back to you within 2-3 business days.",
  },
  {
    question: "What is the interview process like?",
    answer:
      "Our interview process typically consists of three stages: an initial phone screening with HR, a technical assessment or portfolio review, and a final interview with the team lead and department head. The entire process usually takes 1-2 weeks. We believe in a transparent and respectful interview experience, and we'll keep you informed at every step.",
  },
  {
    question: "What qualities do you look for in candidates?",
    answer:
      "We value passion, creativity, and a growth mindset. We look for candidates who are collaborative, adaptable, and committed to delivering excellence. Technical skills are important, but we also prioritize cultural fit, communication skills, and the ability to work in a fast-paced, innovative environment. We believe in investing in people who are eager to learn and grow with us.",
  },
  {
    question: "What benefits do you offer?",
    answer:
      "We offer a comprehensive benefits package including competitive salaries, health insurance, flexible working hours, remote work options, professional development opportunities, annual performance bonuses, paid time off, team building activities, and a collaborative, inclusive work environment. We also provide the latest tools and technologies to help you do your best work.",
  },
];

// Animation variants
const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const faqContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const faqItemVariants = {
  hidden: {
    opacity: 0,
    x: -20,
    y: 10,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const iconVariants = {
  rest: {
    scale: 1,
    rotate: 0,
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  open: {
    scale: 1.1,
    rotate: 180,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function HaveQuestionInCareer() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-20 md:py-28 bg-white overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={sectionViewportConfig}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-50/40 to-purple-50/40 rounded-full blur-3xl -z-10"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={sectionViewportConfig}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-gray-50/30 to-blue-50/30 rounded-full blur-3xl -z-10"
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Large Heading */}
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="flex items-center lg:items-start"
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
              Have Questions?
            </h2>
          </motion.div>

          {/* Right Side - FAQ List */}
          <motion.div
            variants={faqContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewportConfig}
            className="space-y-0"
          >
            {careerFAQs.map((faq, index) => (
              <motion.div
                key={index}
                variants={faqItemVariants}
                className="border-b border-gray-200 last:border-b-0 group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Question Button */}
                <motion.button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between py-5 md:py-6 text-left relative overflow-hidden cursor-pointer"
                  aria-expanded={openIndex === index}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Hover Background Effect */}
                  <motion.div
                    initial={{ opacity: 0, x: "-100%" }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      x: hoveredIndex === index ? 0 : "-100%",
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-r from-gray-50/80 to-transparent -z-10"
                  />

                  {/* Question Text */}
                  <motion.span
                    className="text-base md:text-lg font-medium text-gray-900 pr-4 relative z-10 cursor-pointer"
                    animate={{
                      color: hoveredIndex === index ? "#111827" : "#111827",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {faq.question}
                  </motion.span>

                  {/* Circular Arrow Icon */}
                  <motion.div
                    variants={iconVariants}
                    initial="rest"
                    animate={
                      openIndex === index
                        ? "open"
                        : hoveredIndex === index
                        ? "hover"
                        : "rest"
                    }
                    className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-100 flex items-center justify-center relative z-10"
                    style={{
                      backgroundColor:
                        hoveredIndex === index || openIndex === index
                          ? "#e5e7eb"
                          : "#f3f4f6",
                    }}
                  >
                    <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
                  </motion.div>
                </motion.button>

                {/* Answer Content */}
                <AnimatePresence mode="wait">
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1] as const,
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.1,
                          ease: [0.16, 1, 0.3, 1] as const,
                        }}
                        className="pb-5 md:pb-6 pr-12 md:pr-14"
                      >
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
