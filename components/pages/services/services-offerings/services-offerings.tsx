"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import type { Img } from "@/components/pages/services/data";

export interface OfferingCard {
  id: number;
  title: string;
  description: string;
  image: Img;
  href: string;
  tag?: string;
}

export interface ServicesOfferingsProps {
  title: string;
  subTitle: string;
  cards: OfferingCard[];
}

export default function ServicesOfferings({
  title,
  subTitle,
  cards,
}: ServicesOfferingsProps) {
  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="text-center mb-10 md:mb-12 lg:mb-16"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight"
            variants={sectionContentItemVariants}
          >
            {title}
          </motion.h2>
          <motion.p
            className="text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto"
            variants={sectionContentItemVariants}
          >
            {subTitle}
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              variants={sectionFeatureItemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewportConfig}
              transition={{
                delay: index * 0.1,
              }}
              className="group"
            >
              <Link href={card.href}>
                <div className="relative h-full bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-100/50">
                  {/* Image Container */}
                  <div className="relative w-full h-[200px] md:h-[240px] lg:h-[280px] overflow-hidden bg-gray-100">
                    <motion.div
                      className="absolute inset-0"
                      whileHover={{
                        scale: 1.1,
                        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                      }}
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        quality={90}
                      />
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Tag Badge */}
                    {card.tag && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-gradient-primary rounded-full backdrop-blur-sm shadow-lg">
                          {card.tag}
                        </span>
                      </div>
                    )}

                    {/* Arrow Icon - Appears on Hover */}
                    <motion.div
                      className="absolute bottom-4 right-4 z-10"
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg group-hover:bg-blue-600 transition-colors duration-300">
                        <ArrowRight className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-300" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-blue-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Decorative Gradient on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/30 group-hover:to-transparent rounded-2xl transition-all duration-300 pointer-events-none" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full opacity-30 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
    </section>
  );
}
