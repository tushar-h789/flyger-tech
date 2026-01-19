"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import ImageSection from "./ImageSection";
import ContentSection from "./ContentSection";
import type { FAQItem, LinkCTA, Img } from "@/components/pages/services/data";

export interface LeadingAgencyFAQProps {
  title: string;
  cta: LinkCTA;
  image: Img;
  faqs: FAQItem[];
}

export default function LeadingAgencyFAQ({
  title,
  cta,
  image,
  faqs,
}: LeadingAgencyFAQProps) {
  return (
    <section className="w-full py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Image */}
          <ImageSection image={image} alt={title} />

          {/* Right Side - Content with FAQ */}
          <ContentSection title={title} cta={cta} faqs={faqs} />
        </motion.div>
      </div>
    </section>
  );
}
