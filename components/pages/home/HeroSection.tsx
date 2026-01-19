"use client";

import React, { useEffect, useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, AnimatePresence } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import bannerOne from "@/public/images/home/banner/banner-5.jpg";
import bannerTwo from "@/public/images/home/banner/banner-6.jpg";
import bannerThree from "@/public/images/home/banner/banner-3.png";

interface SlideData {
  id: number;
  image: StaticImageData | string;
  heading: string;
  subHeading: string;
  description: string;
  buttonText: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    image: bannerOne,
    heading: "Accelerate your business",
    subHeading: "Sustainable Growth",
    description:
      "We bring a fresh, dynamic perspective to every client relationship, driven by a relentless energy that sparks action.",
    buttonText: "Tax strategy",
  },
  {
    id: 2,
    image: bannerTwo,
    heading: "Innovation Driven",
    subHeading: "Digital Transformation",
    description:
      "Transform your business with cutting-edge technology solutions that drive efficiency and growth.",
    buttonText: "Consulting Service",
  },
  {
    id: 3,
    image: bannerThree,
    heading: "Strategic Excellence",
    subHeading: "Business Analysis",
    description:
      "Deep insights and strategic planning to help your business reach new heights of success.",
    buttonText: "Business Analyse",
  },
];

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: 40,
      align: "start",
      skipSnaps: false,
      dragFree: false,
      containScroll: "trimSnaps",
    },
    []
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [canAnimateText, setCanAnimateText] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const newIndex = emblaApi.selectedScrollSnap();
    setSelectedIndex(newIndex);
    setCanAnimateText(false);

    // Wait for slide transition to complete before animating text
    setTimeout(() => {
      setCanAnimateText(true);
    }, 600); // Wait for slide transition to complete
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    const timer = setTimeout(() => {
      const initialIndex = emblaApi.selectedScrollSnap();
      setSelectedIndex(initialIndex);
      setCanAnimateText(true); // Allow text animation on initial load
    }, 0);

    return () => {
      clearTimeout(timer);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-slide functionality
  useEffect(() => {
    if (!emblaApi || isPaused) return;

    const autoplayInterval = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        // If at the end, loop back to start
        emblaApi.scrollTo(0);
      }
    }, 5000); // Change slide every 5 seconds

    return () => {
      clearInterval(autoplayInterval);
    };
  }, [emblaApi, isPaused]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
      // Reset pause state when manually navigating
      setIsPaused(false);
    },
    [emblaApi]
  );

  return (
    <div
      className="relative w-full h-[60vh] min-h-[400px] overflow-hidden bg-black sm:h-[70vh] sm:min-h-[500px] md:h-[80vh] md:min-h-[600px] lg:h-screen lg:min-h-[700px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Container */}
      <div className="embla h-full" ref={emblaRef}>
        <div className="embla__container h-full flex">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="embla__slide flex-[0_0_100%] min-w-0 h-full relative isolate overflow-hidden"
            >
              {/* Background Image with Parallax Effect */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  initial={{ scale: 1.1 }}
                  animate={{
                    scale: selectedIndex === index ? 1 : 1.1,
                  }}
                  transition={{
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    willChange: "transform",
                    transformOrigin: "center center",
                    clipPath: "inset(0)",
                  }}
                >
                  <motion.div
                    className="absolute inset-0 w-full h-full overflow-hidden"
                    animate={{
                      filter:
                        selectedIndex === index ? "blur(0px)" : "blur(40px)",
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      WebkitFilter:
                        selectedIndex === index ? "blur(0px)" : "blur(40px)",
                      willChange: "filter",
                      transform: "translateZ(0)",
                      WebkitTransform: "translateZ(0)",
                    }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.heading}
                      fill
                      priority={index === 0}
                      unoptimized={false}
                      className="object-cover"
                      quality={90}
                      sizes="100vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </motion.div>
                </motion.div>
                {/* Base Dark Overlay */}
                <div className="absolute inset-0 bg-black/30" />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/40 to-black/60" />

                {/* Animated Vignette - Darker */}
                <motion.div
                  className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60"
                  animate={{
                    opacity: selectedIndex === index ? [0.6, 0.8, 0.6] : 0.6,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>

              {/* Content Container */}
              <div className="relative z-10 h-full flex items-center container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-12 md:py-0">
                <div className="w-full max-w-4xl">
                  <AnimatePresence mode="wait">
                    {selectedIndex === index && (
                      <motion.div
                        key={`content-${slide.id}`}
                        className="space-y-3 sm:space-y-4 md:space-y-6 lg:space-y-8"
                      >
                        {/* Heading - Animates from Left First - After Slide Transition */}
                        <div className="overflow-hidden">
                          <motion.h1
                            initial={{ x: -300, opacity: 0 }}
                            animate={
                              canAnimateText && selectedIndex === index
                                ? { x: 0, opacity: 1 }
                                : { x: -300, opacity: 0 }
                            }
                            exit={{ x: -300, opacity: 0 }}
                            transition={{
                              duration: 1.1,
                              ease: [0.16, 1, 0.3, 1],
                              delay: canAnimateText ? 0.2 : 0,
                            }}
                            className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light tracking-tight leading-[0.95] mb-4"
                          >
                            {slide.heading}
                          </motion.h1>
                        </div>

                        {/* Sub Heading - Animates from Left Second */}
                        <div className="overflow-hidden pb-1 sm:pb-2">
                          <motion.h2
                            initial={{ x: -300, opacity: 0 }}
                            animate={
                              canAnimateText && selectedIndex === index
                                ? { x: 0, opacity: 1 }
                                : { x: -300, opacity: 0 }
                            }
                            exit={{ x: -300, opacity: 0 }}
                            transition={{
                              duration: 1.1,
                              ease: [0.16, 1, 0.3, 1],
                              delay: canAnimateText ? 0.5 : 0,
                            }}
                            className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold tracking-tight leading-[0.95]"
                          >
                            {slide.subHeading}
                          </motion.h2>
                        </div>

                        {/* Description - Also from Left */}
                        <motion.div
                          initial={{ x: -150, opacity: 0 }}
                          animate={
                            canAnimateText && selectedIndex === index
                              ? { x: 0, opacity: 1 }
                              : { x: -150, opacity: 0 }
                          }
                          exit={{ x: -150, opacity: 0 }}
                          transition={{
                            duration: 0.9,
                            ease: [0.25, 0.1, 0.25, 1],
                            delay: canAnimateText ? 0.8 : 0,
                          }}
                        >
                          <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl max-w-2xl leading-relaxed font-light">
                            {slide.description}
                          </p>
                        </motion.div>

                        {/* Decorative Line */}
                        <motion.div
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={
                            canAnimateText && selectedIndex === index
                              ? { scaleX: 1, opacity: 1 }
                              : { scaleX: 0, opacity: 0 }
                          }
                          exit={{ scaleX: 0, opacity: 0 }}
                          transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                            delay: canAnimateText ? 1.0 : 0,
                          }}
                          className="h-[2px] sm:h-[3px] md:h-[4px] w-48 sm:w-64 md:w-80 lg:w-96 bg-gradient-to-r from-white/80 to-transparent origin-left"
                        />

                        {/* Enhanced Scroll Indicator */}
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={
                            canAnimateText && selectedIndex === index
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 30 }
                          }
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.6,
                            delay: canAnimateText ? 1.2 : 0,
                          }}
                          className="pt-4 sm:pt-6"
                        >
                          <motion.div
                            className="relative w-6 h-10 sm:w-7 sm:h-12 md:w-8 md:h-14 border-2 border-white/60 rounded-full flex items-start justify-center p-1.5 sm:p-2 cursor-pointer hover:border-white transition-colors"
                            whileHover={{ scale: 1.1 }}
                          >
                            <motion.div
                              animate={{
                                y: [0, 20, 0],
                                opacity: [1, 0.3, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="w-2 h-3 sm:w-2.5 sm:h-4 md:w-3 md:h-5 bg-white rounded-full"
                            />
                          </motion.div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons Enhanced Navigation Boxes */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-12 right-3 sm:right-4 md:right-6 lg:right-12 xl:right-16 z-20 flex gap-2 sm:gap-2.5 md:gap-3 lg:gap-4">
        {slides.map((slide, index) => (
          <motion.button
            key={slide.id}
            onClick={() => {
              scrollTo(index);
              setIsPaused(true);
              // Resume after 8 seconds
              setTimeout(() => setIsPaused(false), 8000);
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className={`group relative overflow-hidden backdrop-blur-md transition-all duration-500 ${
              selectedIndex === index
                ? "bg-white/25 border-white/60 shadow-2xl shadow-white/20"
                : "bg-white/5 border-white/30 hover:bg-white/15 hover:border-white/50"
            } border-2 rounded-lg w-[85px] h-[75px] sm:w-[100px] sm:h-[85px] md:w-[120px] md:h-[100px] lg:w-[140px] lg:h-[120px]`}
            whileHover={{
              scale: 1.05,
              y: -4,
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 40, x: 40 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Background Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"
              initial={{ opacity: 0 }}
              animate={{
                opacity: selectedIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-3 sm:p-4 md:p-5">
              {/* Number */}
              <motion.span
                className={`text-xs sm:text-xs md:text-sm font-bold transition-colors duration-300 ${
                  selectedIndex === index
                    ? "text-white"
                    : "text-white/60 group-hover:text-white/90"
                }`}
                animate={{
                  scale: selectedIndex === index ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>

              {/* Button Text */}
              <div className="space-y-0.5 sm:space-y-1">
                <motion.div
                  className={`text-xs sm:text-xs md:text-sm lg:text-base font-semibold leading-tight transition-colors duration-300 text-center md:text-left ${
                    selectedIndex === index
                      ? "text-white"
                      : "text-white/80 group-hover:text-white"
                  }`}
                  animate={{
                    x: selectedIndex === index ? [0, 5, 0] : 0,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {slide.buttonText}
                </motion.div>
              </div>
            </div>

            {/* Active Border Animation */}
            {selectedIndex === index && (
              <>
                <motion.div
                  layoutId="activeBorder"
                  className="absolute inset-0 border-2 border-white rounded-lg"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                  }}
                />

                {/* Bottom Progress Bar */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "left" }}
                />
              </>
            )}

            {/* Hover Shine Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
        ))}
      </div>

      {/* Bottom Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-12 left-3 sm:left-4 md:left-6 lg:left-12 xl:left-16 z-20 flex gap-2 sm:gap-2.5 md:gap-3">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              scrollTo(index);
              setIsPaused(true);
              // Resume after 8 seconds
              setTimeout(() => setIsPaused(false), 8000);
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              className={`h-0.5 sm:h-1 rounded-full transition-all duration-500 ${
                selectedIndex === index
                  ? "bg-white shadow-lg shadow-white/50"
                  : "bg-white/40 group-hover:bg-white/70"
              }`}
              animate={{
                width: selectedIndex === index ? [20, 32, 48] : 20,
              }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Active Indicator Glow */}
            {selectedIndex === index && (
              <motion.div
                className="absolute inset-0 h-1 rounded-full bg-white/50 blur-sm"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Custom Styles for Embla */}
      <style jsx global>{`
        .embla {
          overflow: hidden;
          position: relative;
          width: 100%;
          height: 100%;
        }
        .embla__container {
          display: flex;
          will-change: transform;
          backface-visibility: hidden;
          touch-action: pan-y;
          height: 100%;
        }
        .embla__slide {
          position: relative;
          flex-shrink: 0;
          backface-visibility: hidden;
          width: 100%;
          height: 100%;
          overflow: hidden;
          isolation: isolate;
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </div>
  );
}
