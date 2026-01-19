"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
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
      className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow duration-300"
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
      variants={sectionContentItemVariants}
      transition={{
        delay: 0.2 + index * 0.1,
      }}
    >
      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-colors group cursor-pointer"
      >
        <span className="text-base md:text-lg font-semibold text-gray-900 pr-4 group-hover:text-gray-700 transition-colors flex-1">
          {faq.question}
        </span>
        <div className="shrink-0 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-gradient-primary flex items-center justify-center transition-colors">
          {isOpen ? (
            <Minus className="w-5 h-5 text-gray-700  transition-colors" />
          ) : (
            <Plus className="w-5 h-5 text-gray-700 transition-colors" />
          )}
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
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="overflow-hidden"
          >
            <div className="px-4 md:px-5 pb-4 md:pb-5">
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
