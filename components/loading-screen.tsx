"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Wait for page to load
    const handleLoad = () => {
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          setIsLoading(false);
        }, 500); // Fade out duration
      }, 1500); // Show loading for 1 second after page loads
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white via-[#f8fafc] to-[#e2e8f0] transition-opacity duration-500 overflow-hidden ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center px-4 sm:px-6 md:px-8 w-full max-w-7xl mx-auto">
        {/* Animated Logo/Text */}
        <div className="relative">
          {/* Glowing effect - Responsive blur */}
          <div className="absolute inset-0 blur-xl sm:blur-2xl md:blur-3xl bg-[#0ea5e9] opacity-15 sm:opacity-20 animate-pulse"></div>

          {/* Main Text - Fully Responsive */}
          <h1
            className="relative text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight drop-shadow-lg break-words"
            style={{
              color: "#0f172a",
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          >
            <span
              className="inline-block animate-fade-in-up"
              style={{
                animationDelay: "0s",
                color: "#0f172a",
                fontWeight: 900,
              }}
            >
              F
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.1s", color: "#0f172a" }}
            >
              l
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.2s", color: "#0f172a" }}
            >
              y
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.3s", color: "#0f172a" }}
            >
              g
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.4s", color: "#0f172a" }}
            >
              e
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.5s", color: "#0f172a" }}
            >
              r
            </span>
            <span
              className="inline-block mx-2 sm:mx-3 md:mx-4 text-[#0ea5e9] animate-fade-in-up text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
              style={{ animationDelay: "0.6s" }}
            >
              •
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{
                animationDelay: "0.7s",
                color: "#0f172a",
                fontWeight: 900,
              }}
            >
              T
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.8s", color: "#0f172a" }}
            >
              e
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "0.9s", color: "#0f172a" }}
            >
              c
            </span>
            <span
              className="inline-block animate-fade-in-up"
              style={{ animationDelay: "1s", color: "#0f172a" }}
            >
              h
            </span>
          </h1>
        </div>

        {/* Loading Bar - Responsive */}
        <div className="mt-6 sm:mt-8 md:mt-10 w-48 xs:w-56 sm:w-64 md:w-72 lg:w-80 h-0.5 sm:h-1 bg-gray-200 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-[#0ea5e9] via-[#38bdf8] to-[#0284c7] rounded-full animate-loading-bar"></div>
        </div>

        {/* Animated Dots - Responsive */}
        <div className="flex justify-center gap-1.5 sm:gap-2 md:gap-2.5 mt-4 sm:mt-6 md:mt-8">
          <div
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 bg-[#0ea5e9] rounded-full animate-bounce"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 bg-[#0284c7] rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 bg-[#0f172a] rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
