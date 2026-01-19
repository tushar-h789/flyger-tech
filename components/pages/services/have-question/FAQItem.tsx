"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import {
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import type { FAQItem as FAQItemType } from "@/components/pages/services/data";

interface FAQItemProps {
  faq: FAQItemType;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: FAQItemProps) {
  return (
    <motion.div
      className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 border-gray-200 hover:border-blue-300 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
      variants={sectionContentItemVariants}
      transition={{
        delay: 0.2 + index * 0.1,
      }}
      whileHover={{
        y: -2,
        transition: { duration: 0.2 },
      }}
    >
      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-5 md:p-6 text-left hover:bg-white/50 transition-colors cursor-pointer"
      >
        {/* Icon */}
        <div className="shrink-0 mt-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <HelpCircle className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Question Text */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-1">
            {faq.question}
          </h3>
        </div>

        {/* Chevron Icon */}
        <div className="shrink-0 mt-1">
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors duration-300"
          >
            <ChevronDown className="w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
          </motion.div>
        </div>
      </button>

      {/* Answer Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
              <div className="pl-14 border-t border-gray-200 pt-4">
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Effect Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/40 group-hover:to-transparent rounded-2xl transition-all duration-300 pointer-events-none" />
    </motion.div>
  );
}
