"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Dribbble, Globe } from "lucide-react";
import type { TeamMember } from "./team-data";

interface TeamCardProps {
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

// Professional card animation variants
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.9,
    filter: "blur(8px)",
    rotateX: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    rotateX: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      opacity: { duration: 0.6 },
      scale: { duration: 0.7 },
      filter: { duration: 0.5 },
      rotateX: { duration: 0.7 },
    },
  },
};

const cardHoverVariants = {
  rest: {
    scale: 1,
    y: 0,
    rotateY: 0,
    boxShadow:
      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  },
  hover: {
    scale: 1.03,
    y: -8,
    rotateY: 2,
    boxShadow:
      "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const imageVariants = {
  rest: {
    scale: 1,
    filter: "brightness(1)",
  },
  hover: {
    scale: 1.1,
    filter: "brightness(1.1)",
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const infoVariants = {
  rest: {
    y: 0,
  },
  hover: {
    y: -4,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function TeamCard({ member, index }: TeamCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      transition={{ delay: index * 0.05 }}
      className="group"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        variants={cardHoverVariants}
        initial="rest"
        whileHover="hover"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative bg-white rounded-lg overflow-hidden border border-gray-200 cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Image Container */}
        <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden">
          {showImage && (
            <motion.div
              variants={imageVariants}
              initial="rest"
              whileHover="hover"
              className="absolute inset-0"
            >
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{
                  opacity: imageLoaded ? 1 : 0,
                  scale: imageLoaded ? 1 : 1.1,
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={member.image as string}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={90}
                  onLoadingComplete={() => setImageLoaded(true)}
                  onError={() => {
                    setImageError(true);
                    setImageLoaded(false);
                  }}
                />
              </motion.div>
            </motion.div>
          )}

          {showFallback && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`absolute inset-0 flex items-center justify-center ${getAvatarColor(
                member.name
              )} text-white`}
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
                className="text-5xl md:text-6xl font-bold"
              >
                {getInitials(member.name)}
              </motion.span>
            </motion.div>
          )}

          {/* Social Links Overlay - Appears on Hover */}
          {member.socials && (
            <motion.div
              animate={{
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent flex items-center justify-center gap-3 z-10 pointer-events-none"
            >
              <div className="flex items-center justify-center gap-3 pointer-events-auto">
                {Object.entries(member.socials).map(
                  ([platform, url], iconIndex) => {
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
                        animate={{
                          scale: isHovered ? 1 : 0,
                          opacity: isHovered ? 1 : 0,
                          rotate: isHovered ? 0 : -180,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                          delay: iconIndex * 0.05,
                        }}
                        className="w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg"
                        style={{ transformOrigin: "center" }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Icon className="w-5 h-5 text-gray-900" />
                      </motion.a>
                    );
                  }
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Member Info with hover animation */}
        <motion.div
          variants={infoVariants}
          initial="rest"
          whileHover="hover"
          className="p-4 md:p-5 bg-white"
        >
          <motion.h3
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1 }}
            className="text-base md:text-lg font-semibold text-gray-900 mb-1 transition-opacity duration-300"
          >
            {member.name}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 1 }}
            className="text-sm md:text-base text-gray-600 leading-relaxed transition-opacity duration-300"
          >
            {member.designation}
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
