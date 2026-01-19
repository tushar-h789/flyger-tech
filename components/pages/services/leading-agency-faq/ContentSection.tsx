"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedButton from "@/components/common/AnimatedButton";
import {
  sectionRightVariants,
  sectionContentItemVariants,
} from "@/lib/animation/section-animation";
import FAQItem from "./FAQItem";
import type {
  FAQItem as FAQItemType,
  LinkCTA,
} from "@/components/pages/services/data";

interface ContentSectionProps {
  title: string;
  cta: LinkCTA;
  faqs: FAQItemType[];
}

export default function ContentSection({
  title,
  cta,
  faqs,
}: ContentSectionProps) {
  const [openItem, setOpenItem] = useState<number | null>(0); // First item open by default

  const toggleItem = (index: number) => {
    setOpenItem((prev) => (prev === index ? null : index));
  };

  return (
    <motion.div
      className="space-y-6 md:space-y-8"
      variants={sectionRightVariants}
    >
      {/* Title */}
      <motion.h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
        variants={sectionContentItemVariants}
      >
        {title}
      </motion.h2>

      {/* CTA Button */}
      <motion.div variants={sectionContentItemVariants}>
        <Link href={cta.href}>
          <AnimatedButton
            variant="primary"
            size="sm"
            className="bg-gradient-primary group"
          >
            {cta.label}
          </AnimatedButton>
        </Link>
      </motion.div>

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
