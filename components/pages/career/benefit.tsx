"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Building2,
  Dumbbell,
  Gift,
  Plane,
  Coffee,
  Landmark,
  CalendarDays,
  BadgeDollarSign,
} from "lucide-react";

type BenefitItem = {
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const benefits: BenefitItem[] = [
  { title: "Excellent Culture &\nEnvironment", icon: Building2 },
  { title: "Relax & Sports zone", icon: Dumbbell },
  { title: "Dual Festival Bonuses", icon: Gift },
  { title: "Annual Pleasure Tour", icon: Plane },
  { title: "Meals, Coffee & Snacks", icon: Coffee },
  { title: "Muslim Prayer Zone", icon: Landmark },
  { title: "Leave Encashment", icon: CalendarDays },
  { title: "Performance Bonus", icon: BadgeDollarSign },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const iconHover = {
  rest: {
    scale: 1,
    rotate: 0,
  },
  hover: {
    scale: 1.15,
    rotate: 5,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

function BenefitCard({
  title,
  Icon,
  className,
}: {
  title: string;
  Icon: BenefitItem["icon"];
  className?: string;
}) {
  return (
    <motion.div
      variants={item}
      whileHover={{
        scale: 1.05,
        y: -8,
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      className={cn(
        "group relative flex flex-col",
        "items-center justify-center md:items-start md:justify-center",
        "px-8 py-10 md:px-5 xl:py-12",
        "bg-white rounded-xl border border-gray-200",
        "cursor-pointer overflow-hidden",
        "hover:border-gray-300",
        "text-center md:text-left",
        className
      )}
    >
      {/* Hover Background Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 -z-10"
        transition={{ duration: 0.3 }}
      />

      {/* Icon Container with Animation */}
      <motion.div
        variants={iconHover}
        className={cn(
          "relative z-10 flex h-14 w-14 lg:h-20 lg:w-20 items-center justify-center rounded-xl",
          "border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-purple-50",
          "group-hover:border-blue-300 group-hover:from-blue-100 group-hover:to-purple-100",
          "transition-all duration-300 shadow-sm group-hover:shadow-md"
        )}
      >
        <Icon
          className="h-8 w-8 lg:h-10 lg:w-10 text-blue-600 group-hover:text-blue-700 transition-colors duration-300"
          strokeWidth={2}
        />
      </motion.div>

      {/* Title with Animation */}
      <motion.p
        initial={{ opacity: 0.85 }}
        whileHover={{ opacity: 1 }}
        className="relative z-10 mt-6 md:mt-8 whitespace-pre-line text-base md:text-base xl:text-xl font-semibold text-gray-900 leading-relaxed group-hover:text-gray-950 transition-colors duration-300"
      >
        {title}
      </motion.p>

      {/* Decorative Background Element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-2xl -z-0"
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

export default function Benefit() {
  return (
    <section className="w-full bg-gray-100 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Left label */}
          <div className="shrink-0 lg:w-40">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="pt-2 text-base md:text-xl font-bold tracking-[0.28em] text-gray-600 uppercase"
            >
              BENEFIT
            </motion.p>
          </div>

          {/* Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className={cn(
              "grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            )}
          >
            {benefits.map((b, idx) => (
              <BenefitCard key={idx} title={b.title} Icon={b.icon} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
