"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { PricingPlan, BillingPeriod } from "./types";
import { sectionViewportConfig } from "@/lib/animation/section-animation";

interface PricingCardProps {
  plan: PricingPlan;
  billingPeriod: BillingPeriod;
  index: number;
  calculateYearlyPrice: (monthlyPrice: string) => string;
  isPopular?: boolean;
  onGetStarted?: () => void;
}

export default function PricingCard({
  plan,
  billingPeriod,
  index,
  calculateYearlyPrice,
  isPopular,
  onGetStarted,
}: PricingCardProps) {
  const isPlanPopular = isPopular || plan.isPopular;

  const price =
    billingPeriod === "yearly"
      ? calculateYearlyPrice(plan.monthlyPrice)
      : plan.monthlyPrice;
  const note =
    billingPeriod === "yearly"
      ? plan.yearlyNote || plan.monthlyNote
      : plan.monthlyNote;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={sectionViewportConfig}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
      className={`group relative rounded-xl sm:rounded-2xl overflow-hidden border transition-all duration-500 ${isPlanPopular
        ? "border-transparent bg-gradient-to-br from-[#0a0e1a] to-[#1a1f2e] text-white shadow-2xl scale-100 sm:scale-105 md:scale-110 ring-2 ring-white/10"
        : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-xl"
        }`}
    >
      {/* Popular Badge Top */}
      {isPlanPopular && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary pointer-events-none" />
      )}

      {/* Visble Popular Text Badge */}
      {isPlanPopular && (
        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <span className="bg-linear-to-r from-orange-500 to-amber-500 text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-white/20">
            Most Popular
          </span>
        </div>
      )}

      {/* Glow Effect for Popular Plan */}
      {isPlanPopular && (
        <div className="absolute -inset-0.5 bg-gradient-primary opacity-20 blur-xl -z-10 pointer-events-none" />
      )}

      {/* Background Pattern for Popular Plan */}
      {isPlanPopular && (
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
          }}
        />
      )}

      <div className="relative z-10 p-4 sm:p-5 md:p-6">
        {/* Plan Header */}
        <div className="mb-4 sm:mb-5 md:mb-6">
          <h3
            className={`text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2 ${isPlanPopular ? "text-white" : "text-gray-900"
              }`}
          >
            {plan.name}
          </h3>
          <p
            className={`text-xs sm:text-sm md:text-base ${isPlanPopular ? "text-gray-400" : "text-gray-600"
              }`}
          >
            {plan.subtitle}
          </p>
        </div>

        {/* Price */}
        <div className="mb-4 sm:mb-5 md:mb-6">
          <div
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2 ${isPlanPopular ? "text-white" : "text-gray-900"
              }`}
          >
            {price}
            {price !== "Free" && (
              <span className="text-sm sm:text-base md:text-lg font-normal text-gray-500">
                {" "}
                / {billingPeriod === "yearly" ? "Year" : "Month"}
              </span>
            )}
          </div>
          {note && (
            <p
              className={`text-xs sm:text-sm ${isPlanPopular ? "text-gray-400" : "text-gray-600"
                }`}
            >
              {note}
            </p>
          )}
        </div>

        {/* Features List */}
        <ul className="space-y-2 sm:space-y-3 md:space-y-4">
          {plan.features.map((feature, featureIndex) => (
            <motion.li
              key={featureIndex}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={sectionViewportConfig}
              transition={{
                delay: 0.5 + index * 0.1 + featureIndex * 0.05,
                duration: 0.4,
              }}
              className="flex items-start gap-2 sm:gap-3"
            >
              {feature.included ? (
                <div
                  className={`shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mt-0.5 transition-all ${isPlanPopular
                    ? "bg-white/20 text-white backdrop-blur-sm"
                    : "bg-green-100 text-green-600"
                    }`}
                >
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
              ) : (
                <div
                  className={`shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mt-0.5 transition-all ${isPlanPopular
                    ? "bg-white/10 text-gray-500"
                    : "bg-gray-100 text-gray-400"
                    }`}
                >
                  <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
              )}
              <span
                className={`text-xs sm:text-sm md:text-base leading-relaxed ${isPlanPopular ? "text-gray-300" : "text-gray-600"
                  } ${!feature.included ? "line-through opacity-50" : ""}`}
              >
                {feature.text}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="relative z-10 p-2 sm:p-3 md:p-4">
        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onGetStarted?.();
          }}
          type="button"
          className={`relative z-10 w-full py-2.5 sm:py-3 md:py-3.5 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm md:text-base flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 mb-4 sm:mb-5 md:mb-6 shadow-md cursor-pointer ${isPlanPopular
            ? "bg-white text-gray-900 hover:bg-gray-50 hover:shadow-lg"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200 hover:shadow-lg"
            }`}
        >
          <span className="pointer-events-none select-none">Get Started</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 pointer-events-none select-none transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );
}
