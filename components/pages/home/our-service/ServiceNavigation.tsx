"use client";

import React from "react";
import { motion } from "framer-motion";

interface ServiceNavigationProps {
  totalServices: number;
  currentService: number;
  onServiceClick: (id: number) => void;
}

export default function ServiceNavigation({
  totalServices,
  currentService,
  onServiceClick,
}: ServiceNavigationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-12 pt-8 border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/60 text-sm">
          All services include modern technologies, responsive design, and
          ongoing maintenance & support.
        </p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: totalServices }, (_, i) => i + 1).map(
              (num) => (
                <button
                  key={num}
                  onClick={() => onServiceClick(num)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentService === num
                      ? "bg-blue-500 scale-125"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              )
            )}
          </div>
          <span className="text-white/60 text-sm">
            {currentService}/{totalServices}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
