"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import { pricingPlans as defaultPlans, BillingPeriod, PricingPlan as PricingPlanType } from "./types";
import PricingHeader from "./PricingHeader";
import PricingToggle from "./PricingToggle";
import PricingCard from "./PricingCard";

export interface PricingPlanProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlanType[];
  onGetStarted?: () => void;
}

export default function PricingPlan({
  title,
  subtitle,
  plans = defaultPlans,
  onGetStarted,
}: PricingPlanProps) {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("yearly");

  const calculateYearlyPrice = (monthlyPrice: string): string => {
    if (monthlyPrice === "Free") return "Free";
    const price = parseInt(monthlyPrice.replace("$", ""));
    const yearlyPrice = Math.round(price * 12 * 0.75); // 25% discount
    return `$${yearlyPrice}`;
  };

  return (
    <section className="w-full bg-white py-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <PricingHeader title={title} subtitle={subtitle} />

        <PricingToggle
          billingPeriod={billingPeriod}
          onPeriodChange={setBillingPeriod}
        />

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8 max-w-7xl md:px-10 mx-auto"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isPopular={plan.isPopular}
              billingPeriod={billingPeriod}
              index={index}
              calculateYearlyPrice={calculateYearlyPrice}
              onGetStarted={onGetStarted}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
