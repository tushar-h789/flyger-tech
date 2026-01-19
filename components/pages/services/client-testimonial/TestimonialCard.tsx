"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import type { TestimonialItem } from "@/components/pages/services/data";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

// Generate a color based on the name for consistent avatar colors
function getAvatarColor(name: string): string {
  const colors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
    "bg-orange-500",
    "bg-green-500",
    "bg-red-500",
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

// Get first letter of the name
function getInitials(name: string): string {
  return name.charAt(0).toUpperCase();
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Check if avatar exists and is not empty
  // Img can be string or StaticImageData
  const isStringAvatar = typeof testimonial.avatar === "string";
  const hasAvatar =
    testimonial.avatar &&
    (isStringAvatar ? (testimonial.avatar as string).trim() !== "" : true);
  const showImage = hasAvatar && !imageError;
  const showFallback = !hasAvatar || imageError;

  return (
    <div className="group relative shrink-0 w-[280px] sm:w-[320px] md:w-[380px] lg:w-[420px] xl:w-[450px] bg-white rounded-xl md:rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-300">
      {/* Quote Icon */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
        <Quote className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-600" />
      </div>

      {/* Rating Stars */}
      {testimonial.rating && (
        <div className="flex items-center gap-0.5 sm:gap-1 mb-3 sm:mb-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 ${
                index < testimonial.rating!
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-200 text-gray-200"
              }`}
            />
          ))}
        </div>
      )}

      {/* Quote Text */}
      <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4 sm:mb-5 md:mb-6 relative z-10 line-clamp-4 sm:line-clamp-none">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Project Type Badge */}
      {testimonial.projectType && (
        <div className="mb-3 sm:mb-4">
          <span className="inline-block px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-blue-600 bg-blue-50 rounded-full">
            {testimonial.projectType}
          </span>
        </div>
      )}

      {/* Author Info */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="relative w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-blue-300 transition-colors duration-300 shrink-0 bg-gray-100">
          {showImage && (
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              className={`object-cover transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 640px) 40px, (max-width: 768px) 44px, 48px"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(false);
              }}
            />
          )}
          {showFallback && (
            <div
              className={`absolute inset-0 flex items-center justify-center ${getAvatarColor(
                testimonial.name
              )} text-white font-semibold text-sm sm:text-base md:text-lg`}
            >
              {getInitials(testimonial.name)}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 truncate">
            {testimonial.name}
          </h4>
          <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 truncate">
            {testimonial.designation}
          </p>
          <p className="text-[10px] sm:text-xs text-gray-500 truncate">
            {testimonial.company}
          </p>
        </div>
      </div>

      {/* Hover Effect Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/30 group-hover:to-transparent rounded-xl md:rounded-2xl transition-all duration-300 pointer-events-none" />
    </div>
  );
}
