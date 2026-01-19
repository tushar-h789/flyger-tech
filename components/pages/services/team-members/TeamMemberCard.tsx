"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Dribbble, Globe } from "lucide-react";
import {
  sectionFeatureItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import type { TeamMember } from "@/components/pages/services/data";

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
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
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

// Get first letter of the name
function getInitials(name: string): string {
  return name.charAt(0).toUpperCase();
}

const detailsVariants = {
  rest: {
    y: "100%",
    opacity: 0,
    pointerEvents: "none" as const,
  },
  hover: {
    y: 0,
    opacity: 1,
    pointerEvents: "auto" as const,
  },
};

const overlayVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1 },
};

const imageWrapVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.08 },
};

const shadowVariants = {
  rest: {
    opacity: 0,
    scale: 1,
  },
  hover: {
    opacity: 1,
    scale: 1.02,
  },
};

export default function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isStringImage = typeof member.image === "string";
  const hasImage =
    member.image &&
    (isStringImage ? (member.image as string).trim() !== "" : true);

  const showImage = Boolean(hasImage) && !imageError;
  const showFallback = !hasImage || imageError;

  const socialIcons = {
    linkedin: Linkedin,
    dribbble: Dribbble,
    website: Globe,
  };

  return (
    // Entrance/viewport animation wrapper
    <motion.div
      variants={sectionFeatureItemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewportConfig}
      transition={{ delay: 0.2 + index * 0.1 }}
    >
      {/* Hover interaction wrapper */}
      <motion.div
        className="group relative overflow-hidden rounded-xl md:rounded-2xl border border-gray-200 bg-white shadow-sm"
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="hover"
        whileFocus="hover"
        tabIndex={0}
      >
        {/* Shadow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-xl md:rounded-2xl shadow-2xl pointer-events-none z-10"
          variants={shadowVariants}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />

        {/* Image area (card shows only image by default) */}
        <div className="relative w-full h-[280px] sm:h-[320px] md:h-[360px] lg:h-[400px] overflow-hidden bg-gray-100">
          {showImage && (
            <motion.div
              className="absolute inset-0"
              variants={imageWrapVariants}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <Image
                src={member.image as string}
                alt={member.name}
                fill
                className={`object-cover transition-opacity duration-500 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={90}
                onLoadingComplete={() => setImageLoaded(true)}
                onError={() => {
                  setImageError(true);
                  setImageLoaded(false);
                }}
              />
            </motion.div>
          )}

          {showFallback && (
            <div
              className={`absolute inset-0 flex items-center justify-center ${getAvatarColor(
                member.name
              )} text-white`}
            >
              <span className="text-6xl md:text-7xl font-bold">
                {getInitials(member.name)}
              </span>
            </div>
          )}

          {/* Hover overlay (subtle) */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
            variants={overlayVariants}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />

          {/* Slide-up details panel */}
          <motion.div
            className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-20"
            variants={detailsVariants}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              mass: 0.8,
            }}
          >
            <div className="rounded-xl bg-white/10 backdrop-blur-md shadow-2xl border border-white/20 p-4 sm:p-5">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white leading-snug">
                {member.name}
              </h3>
              <p className="text-sm sm:text-base text-white/80 mt-1">
                {member.designation}
              </p>

              {/* Social links */}
              {member.socials && (
                <div className="mt-4 flex items-center gap-3">
                  {Object.entries(member.socials).map(([platform, url]) => {
                    const Icon =
                      socialIcons[platform as keyof typeof socialIcons];
                    if (!Icon || !url) return null;

                    return (
                      <motion.a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on ${platform}`}
                        className="w-10 h-10 rounded-full bg-gray-900/5 hover:bg-blue-600 flex items-center justify-center transition-colors duration-300"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon className="w-5 h-5 text-white group-hover:text-white transition-colors duration-300" />
                      </motion.a>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
