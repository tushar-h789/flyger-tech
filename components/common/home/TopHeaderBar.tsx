"use client";

import React from "react";
import { MapPin, Mail, Facebook, Linkedin, Youtube, Phone } from "lucide-react";
import Link from "next/link";

export default function TopHeaderBar() {
  return (
    // Outer container: Full width, background gradient, fixed vertical padding
    // Assuming bg-gradient-primary provides a dark/contrasting background
    <div className="w-full bg-gradient-primary py-2 text-white">
      <div className="container mx-auto px-4 flex justify-center md:flex-row md:justify-between items-start gap-2 md:gap-4 text-sm">
        {/* Left Side - Contact Info */}
        {/* Stacks vertically on small screens, horizontal on medium and up */}
        <div className="flex  md:flex-row items-start gap-3 md:gap-6">
          {/* Location Info */}
          <Link
            href="tel:+8801847451115"
            className="flex items-center gap-2 hover:underline focus:outline-none"
            aria-label="Call +8801847-451115"
          >
            <Phone className="w-4 h-4 md:w-4 md:h-4 text-white" />
            <span className="hidden md:block text-xs text-white">
              +8801847-451115
            </span>
          </Link>
          {/* <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 md:w-4 md:h-4 text-white" />
            <span className="text-xs text-white">
              House 28/A1, Western Road, Banani, Dhaka, Bangladesh
            </span>
          </div> */}

          {/* Email Info */}
          <Link
            href="mailto:flygerholidaysbd@gmail.com"
            className="flex items-center gap-2 hover:underline focus:outline-none"
            aria-label="Email flygerholidaysbd@gmail.com"
          >
            <Mail className="w-4 h-4 md:w-4 md:h-4 text-white" />
            <span className="hidden md:block text-xs text-white">
              flygerholidaysbd@gmail.com
            </span>
          </Link>
        </div>

        {/* Right Side - Social Icons */}
        {/* Ensures consistent icon size and hover color contrast */}
        <div className="flex items-start gap-4">
          <Link
            href="https://www.facebook.com/FlygerAviationAcademy"
            target="_blank"
            className="text-white hover:text-blue-200 transition-colors" // Adjusted hover for better contrast
            aria-label="Facebook"
          >
            <Facebook className="w-4 h-4" />
          </Link>
          <Link
            href="https://www.linkedin.com/company/flyger-academy"
            target="_blank"
            className="text-white hover:text-blue-200 transition-colors" // Adjusted hover for better contrast
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </Link>
          <Link
            href="https://www.youtube.com/@FlygerAviationAcademy/shorts?app=desktop"
            target="_blank"
            className="text-white hover:text-blue-200 transition-colors" // Adjusted hover for better contrast
            aria-label="Youtube"
          >
            <Youtube className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
