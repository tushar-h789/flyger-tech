"use client";

import { BarChart, ArrowUpRight } from "lucide-react";
import webDevelopment from "@/public/images/home/business-solution-section/web-development.jpg";
import mobileDevelopment from "@/public/images/home/business-solution-section/mobile-development.webp";
import uiUx from "@/public/images/home/business-solution-section/ui-ux.jpg";
import degitalMarketing from "@/public/images/home/business-solution-section/degital-marketing.jpg";
import { StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  cardContainerVariants,
  cardVariants,
  cardContentVariants,
  cardItemVariants,
  cardViewportConfig,
} from "@/lib/animation/card-animation";

interface BusinessSolution {
  id: number;
  title: string;
  description: string;
  bgImage: StaticImageData;
  href: string;
}

const businessSolutions: BusinessSolution[] = [
  {
    id: 1,
    title: "Web Development",
    description:
      "We develop custom websites and web applications to help your business grow and succeed.",
    bgImage: webDevelopment,
    href: "/web-development",
  },
  {
    id: 2,
    title: "Mobile Development",
    description:
      "We develop custom mobile applications to help your business grow and succeed.",
    bgImage: mobileDevelopment,
    href: "/mobile-development",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description:
      "We design intuitive and modern user experiences for digital products.",
    bgImage: uiUx,
    href: "/ui-ux-design",
  },
  {
    id: 4,
    title: "Digital Marketing",
    description:
      "We market your business using data-driven digital strategies.",
    bgImage: degitalMarketing,
    href: "/digital-marketing",
  },
];

export default function BusinessSolutionsWeProvide() {
  return (
    <section className="w-full border-t border-gray-200">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={cardViewportConfig}
      >
        {businessSolutions.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            className="group relative overflow-hidden border-r border-gray-200 last:border-r-0 border-b border-gray-200 last:border-b-0"
          >
            {/* Hover Background */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.92)),
                  url(${item.bgImage.src})
                `,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* Subtle Grid Overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[linear-gradient(#e5e7eb_1px,transparent_1px),linear-gradient(90deg,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Content */}
            <motion.div
              className="relative z-10 flex flex-col h-full p-10 min-h-[320px]"
              variants={cardContentVariants}
            >
              {/* Icon */}
              <motion.div className="mb-8" variants={cardItemVariants}>
                <BarChart className="w-8 h-8 text-gray-900" />
              </motion.div>

              {/* Text */}
              <motion.h3
                className="text-xl font-semibold text-gray-900 mb-4"
                variants={cardItemVariants}
              >
                {item.title}
              </motion.h3>

              <motion.p
                className="text-gray-600 text-sm leading-relaxed max-w-[90%]"
                variants={cardItemVariants}
              >
                {item.description}
              </motion.p>

              {/* Arrow */}
              <motion.div className="mt-auto pt-10" variants={cardItemVariants}>
                <Link href={item.href}>
                  <ArrowUpRight className="w-6 h-6 text-gray-900 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 hover:text-blue-500" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
