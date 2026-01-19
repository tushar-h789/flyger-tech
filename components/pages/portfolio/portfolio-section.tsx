"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import PortfolioCard from "./PortfolioCard";
import { portfolioItems } from "./portfolio-section-data";

// Dynamically import Masonry to avoid SSR issues
const Masonry = dynamic(() => import("react-responsive-masonry"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {portfolioItems.map((item, index) => (
        <PortfolioCard key={item.id} item={item} index={index} />
      ))}
    </div>
  ),
});

export default function PortfolioSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    // Use setTimeout to avoid synchronous setState
    const init = () => {
      setIsMounted(true);
      setIsMobile(window.innerWidth < 768);
    };

    // Initialize after mount
    const timeoutId = setTimeout(init, 0);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Check on resize
    window.addEventListener("resize", checkMobile);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Debug: Log portfolio items
  console.log("Portfolio Items:", portfolioItems?.length || 0);

  // Verify data is loaded
  if (!portfolioItems || portfolioItems.length === 0) {
    return (
      <section className="relative w-full py-16 md:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="text-center">
            <p className="text-gray-600">No portfolio items found.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full py-16 md:py-20 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our latest projects and see how we bring creativity and
            innovation to life
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        {isMounted && isMobile ? (
          /* Mobile: Simple Grid - 1 column guaranteed */
          <div className="grid grid-cols-1 gap-5">
            {portfolioItems.map((item, index) => (
              <PortfolioCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          /* Tablet & Desktop: Masonry Grid */
          <div className="w-full">
            <Masonry
              columnsCountBreakPoints={{ 768: 2, 1024: 3 }}
              gutter="20px"
            >
              {portfolioItems.map((item, index) => (
                <PortfolioCard key={item.id} item={item} index={index} />
              ))}
            </Masonry>
          </div>
        )}
      </div>
    </section>
  );
}
