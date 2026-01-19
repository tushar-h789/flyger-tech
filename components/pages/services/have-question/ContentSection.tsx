"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  sectionLeftVariants,
  sectionContentItemVariants,
} from "@/lib/animation/section-animation";
import FAQItem from "./FAQItem";
import type { FAQItem as FAQItemType } from "@/components/pages/services/data";

interface ContentSectionProps {
  title: string;
  faqs: FAQItemType[];
}

export default function ContentSection({ title, faqs }: ContentSectionProps) {
  const [openItem, setOpenItem] = useState<number | null>(null); // None open by default

  const toggleItem = (index: number) => {
    setOpenItem((prev) => (prev === index ? null : index));
  };

  return (
    <motion.div
      className="space-y-6 md:space-y-8"
      variants={sectionLeftVariants}
    >
      {/* Title */}
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
        variants={sectionContentItemVariants}
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-base md:text-lg text-gray-600 leading-relaxed"
        variants={sectionContentItemVariants}
      >
        Find answers to common questions about our services.
      </motion.p>

      {/* FAQ Accordion */}
      <motion.div
        className="space-y-4 mt-8"
        variants={sectionContentItemVariants}
      >
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            faq={faq}
            index={index}
            isOpen={openItem === index}
            onToggle={() => toggleItem(index)}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
