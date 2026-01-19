"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSpring, animated } from "@react-spring/web";
import videoBg from "@/public/images/home/our-service/web-development-01.jpg";

export default function VideoSection() {
  const [open, setOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Vertical parallax spring animation
  const [{ y }, api] = useSpring(() => ({
    y: 0,
    config: { tension: 280, friction: 60 },
  }));

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionHeight = rect.height;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight - sectionTop) / (windowHeight + sectionHeight)
        )
      );

      // Parallax effect: image moves slower than scroll
      // speed: 0.5 means image moves at 50% speed (creates depth)
      const parallaxOffset = (progress - 0.5) * sectionHeight * 0.5;
      api.start({ y: parallaxOffset });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [api]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full h-[420px] md:h-[520px] lg:h-[600px] overflow-hidden"
      >
        {/* Parallax Background Image */}
        <animated.div
          style={{
            transform: y.to((value) => `translateY(${value}px)`),
            willChange: "transform",
          }}
          className="absolute inset-0"
        >
          <Image
            src={videoBg}
            alt="Video Background"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </animated.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-[1]" />

        {/* Play Button */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <button
            onClick={() => setOpen(true)}
            className="group relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300"
          >
            {/* Ripple Effect */}
            <span className="absolute inset-0 rounded-full animate-ping bg-white/30" />
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-1 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </section>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
          >
            <div className="absolute inset-0" onClick={() => setOpen(false)} />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden z-10"
            >
              <iframe
                src="https://www.youtube.com/embed/j3P2X12gwJg?autoplay=1"
                title="YouTube video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
