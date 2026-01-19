"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import {
  cardVariants,
  cardViewportConfig,
} from "@/lib/animation/card-animation";
import eComerceImage from "@/public/images/services/e-commerce.jpg";
import eduTechImage from "@/public/images/services/edu-tech.jpg";
import fintechImage from "@/public/images/services/fintech.jpg";
import corporateImage from "@/public/images/services/corporate.jpg";
import healthTechImage from "@/public/images/services/health-tech.jpg";
import saasApplicationImage from "@/public/images/services/saas-concept-collage.jpg";
import { StaticImageData } from "next/image";

export interface ExpertiseCard {
  id: number;
  title: string;
  description: string;
  bgColor: string;
  image?: StaticImageData;
}

const expertiseData: ExpertiseCard[] = [
  {
    id: 1,
    title: "E-Commerce",
    description:
      "We design and develop seamless e-commerce platforms that drive sales and enhance customer experience.",
    bgColor: "bg-orange-500",
    image: eComerceImage,
  },
  {
    id: 2,
    title: "Edu-Tech",
    description:
      "Transform education with innovative learning platforms. We build interactive educational apps, LMS systems, and e-learning solutions.",
    bgColor: "bg-purple-800",
    image: eduTechImage,
  },
  {
    id: 3,
    title: "Fintech",
    description:
      "Secure and user-friendly financial applications. We develop banking apps, payment gateways, and fintech solutions with focus on security, compliance, and user trust.",
    bgColor: "bg-lime-400",
    image: fintechImage,
  },
  {
    id: 4,
    title: "Corporate",
    description:
      "Enterprise solutions and corporate dashboards. We create powerful business tools, analytics platforms, and internal systems that streamline operations and boost productivity.",
    bgColor: "bg-purple-600",
    image: corporateImage,
  },
  {
    id: 5,
    title: "Health tech",
    description:
      "Healthcare applications that improve patient care. We build telemedicine platforms, health monitoring apps, and medical management systems with HIPAA compliance.",
    bgColor: "bg-pink-500",
    image: healthTechImage,
  },
  {
    id: 6,
    title: "SaaS Application",
    description:
      "Scalable SaaS platforms for modern businesses. We develop cloud-based software solutions, subscription management systems, and multi-tenant applications.",
    bgColor: "bg-cyan-400",
    image: saasApplicationImage,
  },
];

export default function OurExpertise() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
      dragFree: true,
      slidesToScroll: 1,
    },
    []
  );

  const [cardWidth, setCardWidth] = useState("calc(100vw - 2rem)");

  useEffect(() => {
    const updateCardWidth = () => {
      if (window.innerWidth >= 1024) {
        // Desktop: Show 4-5 cards (280px per card for 5 cards visible)
        setCardWidth("280px");
      } else if (window.innerWidth >= 768) {
        // Tablet: Show 2 cards
        setCardWidth("calc(50vw - 1.5rem)");
      } else {
        // Mobile: Show 1 card
        setCardWidth("calc(100vw - 2rem)");
      }
    };

    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);

    return () => window.removeEventListener("resize", updateCardWidth);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const handleSelect = () => {
      // Optional: Add any selection logic here if needed
    };

    const handleReInit = () => {
      // Optional: Add any reinit logic here if needed
    };

    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleReInit);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleReInit);
    };
  }, [emblaApi]);

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Expertise
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl leading-relaxed">
            We&apos;ve worked with dozens of app businesses across industries to
            design digital product. Here are some industries where we excel, but
            our expertise extends far beyond:
          </p>
        </div>
      </div>

      {/* Carousel Container - Extends beyond container on right */}
      <div className="relative -mr-4 sm:-mr-6 lg:-mr-8">
        <div className="embla overflow-visible" ref={emblaRef}>
          <div className="embla__container flex gap-4 md:gap-6 pl-4 sm:pl-6 lg:pl-8">
            {expertiseData.map((expertise, index) => (
              <div
                key={expertise.id}
                className="embla__slide flex-[0_0_auto] min-w-0 shrink-0"
                style={{
                  width: cardWidth,
                }}
              >
                <motion.div
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={cardViewportConfig}
                  custom={index}
                >
                  <ExpertiseCard expertise={expertise} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExpertiseCardProps {
  expertise: ExpertiseCard;
}

function ExpertiseCard({ expertise }: ExpertiseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer w-full h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`${expertise.bgColor} rounded-lg overflow-hidden h-[280px] md:h-[320px] lg:h-[400px] w-full relative transition-all duration-300 group-hover:scale-[1.02] shadow-lg group-hover:shadow-2xl group-hover:shadow-black/50`}
      >
        {/* Title */}
        <div className="absolute top-4 left-4 z-20">
          <h3 className="text-lg md:text-xl font-bold text-white drop-shadow-lg">
            {expertise.title}
          </h3>
        </div>

        {/* Image - Shrinks on hover */}
        {expertise.image && (
          <motion.div
            className="absolute inset-0"
            animate={{
              scale: isHovered ? 0.7 : 1,
              opacity: isHovered ? 0.6 : 1,
            }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Image
              src={expertise.image}
              alt={expertise.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 16vw"
              quality={90}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
          </motion.div>
        )}

        {/* Description Overlay - Appears on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/40 backdrop-blur-sm z-30 flex items-end p-4 md:p-6"
            >
              {/* Black shadow background for text */}
              <div className="absolute inset-0 bg-black/40 z-0" />

              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-white text-sm md:text-base leading-relaxed relative z-10 font-medium"
                style={{
                  textShadow:
                    "0 2px 10px rgba(0, 0, 0, 1), 0 4px 20px rgba(0, 0, 0, 0.9), 0 6px 30px rgba(0, 0, 0, 0.8)",
                }}
              >
                {expertise.description}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
