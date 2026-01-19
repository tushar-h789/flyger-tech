"use client";

import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

// Placeholder images - replace with actual office images
import officeImage1 from "@/public/images/about-us/banner/banner-inner.jpg";
import officeImage2 from "@/public/images/team-members/web-developer-01.avif";
import officeImage3 from "@/public/images/team-members/web-developer-02.jpg";
import officeImage4 from "@/public/images/team-members/web-developer-03.jpg";
import officeImage5 from "@/public/images/team-members/web-developer-04.jpg";

const officeImages = [
  { src: officeImage1, alt: "Flyger Tech Office - Collaboration Space" },
  { src: officeImage2, alt: "Flyger Tech Office - Team Meeting" },
  { src: officeImage3, alt: "Flyger Tech Office - Modern Workspace" },
  { src: officeImage4, alt: "Flyger Tech Office - Creative Environment" },
  { src: officeImage5, alt: "Flyger Tech Office - Innovation Hub" },
];

export default function ImageGallery() {
  return (
    <div className="relative w-full mt-12 md:mt-16">
      {/* React Fast Marquee - Scrolls from right to left */}
      <Marquee
        speed={50}
        gradient={false}
        direction="left" // Right to left scrolling
        pauseOnHover={true}
        className="py-2"
      >
        {officeImages.map((image, index) => (
          <div
            key={index}
            className="relative w-[280px] h-[400px] md:w-[320px] md:h-[480px] mx-3 md:mx-4 rounded-lg overflow-hidden shadow-xl flex-shrink-0"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 280px, 320px"
            />
          </div>
        ))}
        {/* Duplicate images for seamless loop */}
        {officeImages.map((image, index) => (
          <div
            key={`duplicate-${index}`}
            className="relative w-[280px] h-[400px] md:w-[320px] md:h-[480px] mx-3 md:mx-4 rounded-lg overflow-hidden shadow-xl flex-shrink-0"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 280px, 320px"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
