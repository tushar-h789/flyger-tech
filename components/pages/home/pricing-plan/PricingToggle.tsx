"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { sectionViewportConfig } from "@/lib/animation/section-animation";
import { BillingPeriod } from "./types";

interface PricingToggleProps {
  billingPeriod: BillingPeriod;
  onPeriodChange: (period: BillingPeriod) => void;
}

export default function PricingToggle({
  billingPeriod,
  onPeriodChange,
}: PricingToggleProps) {
  const monthlyRef = useRef<HTMLButtonElement>(null);
  const yearlyRef = useRef<HTMLButtonElement>(null);
  const [dimensions, setDimensions] = useState({ monthly: 0, yearly: 0, x: 0 });

  useEffect(() => {
    if (monthlyRef.current && yearlyRef.current) {
      const monthlyWidth = monthlyRef.current.offsetWidth;
      const yearlyWidth = yearlyRef.current.offsetWidth;
      setDimensions({
        monthly: monthlyWidth,
        yearly: yearlyWidth,
        x: billingPeriod === "monthly" ? 0 : monthlyWidth,
      });
    }
  }, [billingPeriod]);

  return (
    <motion.div
      className="flex items-center justify-center mb-8 sm:mb-10 md:mb-12 lg:mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={sectionViewportConfig}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="relative inline-flex items-center bg-gray-100 rounded-full p-1 sm:p-1.5 shadow-inner">
        {/* Active Background */}
        <motion.div
          className="absolute top-1 sm:top-1.5 bottom-1 sm:bottom-1.5 rounded-full bg-gradient-primary shadow-md"
          initial={false}
          animate={{
            width:
              billingPeriod === "monthly"
                ? dimensions.monthly || "auto"
                : dimensions.yearly || "auto",
            x: dimensions.x,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
          }}
        />
        <button
          ref={monthlyRef}
          onClick={() => onPeriodChange("monthly")}
          className={`relative px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300 z-10 whitespace-nowrap cursor-pointer ${
            billingPeriod === "monthly"
              ? "text-white"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Monthly
        </button>
        <button
          ref={yearlyRef}
          onClick={() => onPeriodChange("yearly")}
          className={`relative px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300 z-10 whitespace-nowrap cursor-pointer ${
            billingPeriod === "yearly"
              ? "text-white"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Yearly{" "}
          <span className="text-[10px] sm:text-xs font-normal opacity-90">
            (Save 25%)
          </span>
        </button>
      </div>
    </motion.div>
  );
}
