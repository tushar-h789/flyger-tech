"use client";

import React, { useState, useEffect, useRef } from "react";
import TopHeaderBar from "@/components/common/home/TopHeaderBar";
import MainNavigation from "@/components/common/MainNavigation";
import { Separator } from "@/components/ui/separator";

export default function Header() {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showTopBar, setShowTopBar] = useState(true);
  const topBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [topBarHeight, setTopBarHeight] = useState(0);
  const [navHeight, setNavHeight] = useState(64); // Default 64px

  // Measure heights on mount and when visibility changes
  useEffect(() => {
    const measureHeights = () => {
      // Measure TopHeaderBar height
      if (topBarRef.current) {
        const height = topBarRef.current.offsetHeight;
        if (height > 0) {
          setTopBarHeight(height);
        }
      }

      // Measure MainNavigation height
      if (navRef.current) {
        const height = navRef.current.offsetHeight;
        if (height > 0) {
          setNavHeight(height);
        }
      }
    };

    // Initial measurement with multiple attempts to ensure accuracy
    measureHeights();

    // Measure after DOM is ready
    const timeoutId1 = setTimeout(measureHeights, 50);
    const timeoutId2 = setTimeout(measureHeights, 200);

    // Measure on resize and when TopHeaderBar visibility changes
    window.addEventListener("resize", measureHeights);

    // Use ResizeObserver for more accurate measurements
    const resizeObserver = new ResizeObserver(() => {
      measureHeights();
    });

    if (topBarRef.current) {
      resizeObserver.observe(topBarRef.current);
    }
    if (navRef.current) {
      resizeObserver.observe(navRef.current);
    }

    return () => {
      clearTimeout(timeoutId1);
      clearTimeout(timeoutId2);
      window.removeEventListener("resize", measureHeights);
      resizeObserver.disconnect();
    };
  }, [showTopBar]);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show top bar when at the top
      if (currentScrollY < 10) {
        setShowTopBar(true);
      } else {
        // Hide top bar when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down - hide top bar
          setShowTopBar(false);
        } else if (currentScrollY < lastScrollY) {
          // Scrolling up - show top bar
          setShowTopBar(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Calculate MainNavigation top position
  const navTopPosition = showTopBar && topBarHeight > 0 ? topBarHeight : 0;

  // Calculate total spacer height
  const totalSpacerHeight = navTopPosition + navHeight;

  return (
    <>
      {/* TopHeaderBar - Fixed positioned, can hide */}
      <div
        ref={topBarRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${
          showTopBar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <TopHeaderBar />
        <Separator className="bg-gray-400" />
      </div>

      {/* MainNavigation - Fixed, position adjusts based on TopHeaderBar visibility */}
      <MainNavigation
        ref={navRef}
        style={{
          position: "fixed",
          top: `${navTopPosition}px`,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 40,
          transition: "top 0.3s ease-in-out",
        }}
      />

      {/* Spacer to prevent content overlap with fixed navigation */}
      <div
        className="w-full"
        style={{
          height: `${totalSpacerHeight}px`,
        }}
        aria-hidden="true"
      />
    </>
  );
}
