"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Service } from "./types";

interface ServiceCardProps {
  service: Service;
  isActive: boolean;
  onClick: () => void;
  delay?: number;
}

export default function ServiceCard({
  service,
  isActive,
  onClick,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={`relative rounded-xl border border-gray-500 p-6 transition-all duration-300 cursor-pointer group ${
        isActive
          ? "border-gradient-primary bg-gradient-primary"
          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
      }`}
      onClick={onClick}
    >
      {/* Active Indicator Bar */}
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" />
      )}

      <div className="flex items-start gap-4">
        {/* Number */}
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300 ${
            isActive
              ? "bg-gradient-primary"
              : "bg-white/10 group-hover:bg-white/15"
          }`}
        >
          <span
            className={`text-xl font-bold ${
              isActive ? "text-white" : "text-white/80"
            }`}
          >
            {service.number}
          </span>
        </div>

        {/* Title & Description */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold mb-2 transition-colors ${
              isActive ? "text-white" : "text-white/90 group-hover:text-white"
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`text-sm transition-colors ${
              isActive
                ? "text-white/80"
                : "text-white/60 group-hover:text-white/70"
            }`}
          >
            {service.description}
          </p>
        </div>

        {/* Arrow Icon */}
        <motion.div
          animate={{ rotate: isActive ? 90 : 0 }}
          transition={{ duration: 0.3 }}
          className={`shrink-0 transition-colors ${
            isActive
              ? "text-blue-400"
              : "text-white/40 group-hover:text-white/60"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
}
