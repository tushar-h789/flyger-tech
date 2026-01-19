"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { Service } from "./types";
import AnimatedButton from "@/components/common/AnimatedButton";

interface ServiceDetailViewProps {
  service: Service;
}

export default function ServiceDetailView({ service }: ServiceDetailViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden h-full">
        {/* Header */}
        <div className="py-8 px-4 md:px-8 border-b border-white/10">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-primary">
                <span className="text-2xl font-bold text-white">
                  {service.number}
                </span>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
              >
                <CheckCircle className="w-4 h-4 text-white" />
              </motion.div>
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-white/70 text-base md:text-lg">
                {service.description}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="py-8 px-4 md:px-8">
          {/* For up to lg, image below content; for xl and up, grid with image and content side by side */}
          <div className="flex flex-col xl:grid xl:grid-cols-2 gap-8">
            {/* Left: Description and Features */}
            <div className="space-y-8 order-1 xl:order-none">
              {/* Detailed Description */}
              <div>
                <h4 className="text-xl font-semibold text-white mb-4">
                  Service Overview
                </h4>
                <p className="text-white/80 text-sm md:text-base leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Features List */}
              <div>
                <h4 className="text-xl font-semibold text-white mb-4">
                  Key Features
                </h4>
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-white/90">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-6 md:mt-8"
              >
                <AnimatedButton variant="primary" size="lg" delay={0.6}>
                  {`Get Started with ${service.title.split(" ")[0]}`}
                </AnimatedButton>
              </motion.div>
            </div>

            {/* Image: 
                - On all screens up to xl, show below content (order-2).
                - On xl and up, show side by side (grid), keeping as normal order.
            */}
            {service.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="relative h-64 md:h-80 lg:h-96 xl:h-full rounded-xl overflow-hidden order-2 xl:order-none mt-8 xl:mt-0"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  priority={service.id === 1}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                  <span className="text-white text-sm font-medium">
                    Case Study Example
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
