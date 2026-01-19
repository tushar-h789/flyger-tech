"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ServiceData } from "@/components/pages/services/data";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionContentItemVariants,
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";

export interface ServiceCardProps {
  service: ServiceData;
  index: number;
  className?: string;
}

export default function ServiceCard({
  service,
  index,
  className,
}: ServiceCardProps) {
  const isEven = index % 2 === 0;
  const isReversed = !isEven;

  // Determine which animation variant to use based on layout direction
  const contentVariants = isReversed
    ? sectionRightVariants
    : sectionLeftVariants;
  const imageVariants = isReversed ? sectionLeftVariants : sectionRightVariants;

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
      variants={sectionContainerVariants}
      className={cn(
        "w-full py-10 md:py-12 lg:py-14 bg-white",
        index > 0 && "border-t border-gray-100",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center",
            isReversed && "lg:grid-flow-dense"
          )}
        >
          {/* Content Section */}
          <motion.div
            variants={contentVariants}
            className={cn(
              "flex flex-col justify-center order-2 lg:order-0",
              isReversed && "lg:col-start-2"
            )}
          >
            {/* Title */}
            <Link href={`/services/${service.slug}`}>
              <motion.h2
                variants={sectionContentItemVariants}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight hover:text-gray-700 transition-colors duration-200 cursor-pointer"
              >
                {service.title}
              </motion.h2>
            </Link>

            {/* Description */}
            <motion.p
              variants={sectionContentItemVariants}
              className="text-base md:text-lg text-gray-600 leading-relaxed mb-6 md:mb-8 max-w-xl"
            >
              {service.description}
            </motion.p>

            {/* Service Items List */}
            <motion.ul
              variants={sectionContainerVariants}
              className="space-y-3 md:space-y-4"
            >
              {service.items.map((item, itemIndex) => (
                <motion.li
                  key={itemIndex}
                  variants={sectionFeatureItemVariants}
                >
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 text-base md:text-lg text-gray-700 hover:text-gray-900 transition-colors duration-200 border-b border-gray-200 pb-2"
                  >
                    <span className="font-medium">
                      {itemIndex + 1}. {item.label}
                    </span>
                    <ArrowRight
                      className="w-5 h-5 text-gray-400 group-hover:text-gray-900 group-hover:translate-x-1 transition-all duration-200 shrink-0"
                      strokeWidth={2}
                    />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Image Section */}
          <motion.div
            variants={imageVariants}
            className={cn(
              "relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl",
              isReversed && "lg:col-start-1 lg:row-start-1 order-1 lg:order-0"
            )}
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              quality={90}
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
