"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Building2,
  Globe,
  MapPin,
} from "lucide-react";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import type { PortfolioItem } from "./portfolio-section-data";

interface PortfolioDetailProps {
  item: PortfolioItem;
  previousItem?: PortfolioItem | null;
  nextItem?: PortfolioItem | null;
}

export default function PortfolioDetail({
  item,
  previousItem,
  nextItem,
}: PortfolioDetailProps) {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Banner Section */}
      <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
        <Image
          src={item.bannerImage}
          alt={item.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Portfolio Details
          </motion.h1>
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 text-white/90 text-sm md:text-base"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span> &gt; </span>
            <Link
              href="/portfolio"
              className="hover:text-white transition-colors"
            >
              Portfolio
            </Link>
          </motion.nav>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-12 md:py-16">
        {/* Project Image */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
          className="mb-8 md:mb-12"
        >
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src={item.projectImage}
              alt={item.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </motion.div>

        {/* Info Bar */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
          className="bg-gray-200 rounded-lg p-6 md:p-8 mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700 uppercase">
                Date
              </span>
            </div>
            <p className="text-base md:text-lg text-gray-900">{item.date}</p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700 uppercase">
                Client
              </span>
            </div>
            <p className="text-base md:text-lg text-gray-900">{item.client}</p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700 uppercase">
                Website
              </span>
            </div>
            <a
              href={`https://${item.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base md:text-lg text-gray-900 hover:text-blue-600 transition-colors"
            >
              {item.website}
            </a>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700 uppercase">
                Location
              </span>
            </div>
            <p className="text-base md:text-lg text-gray-900">
              {item.location}
            </p>
          </div>
        </motion.div>

        {/* Project Details */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Here to Know About This Project
          </h2>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
            {item.description}
          </p>

          {/* Features List */}
          <div className="space-y-4">
            {item.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={sectionViewportConfig}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-gray-900 mt-2 shrink-0" />
                <p className="text-base md:text-lg text-gray-700">{feature}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Navigation Controls */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
          className="flex items-center justify-between gap-4 pt-8 border-t border-gray-200"
        >
          {/* Previous Button */}
          {previousItem ? (
            <Link href={`/portfolio/${previousItem.slug}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg border border-gray-300 transition-colors duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Previous</span>
              </motion.button>
            </Link>
          ) : (
            <div />
          )}

          {/* Next Button */}
          {nextItem ? (
            <Link href={`/portfolio/${nextItem.slug}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg border border-gray-300 transition-colors duration-300"
              >
                <span className="font-medium">Next</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          ) : (
            <div />
          )}
        </motion.div>
      </div>
    </div>
  );
}
