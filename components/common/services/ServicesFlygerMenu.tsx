"use client";

import React from "react";
import Link from "next/link";
import {
  Layers,
  PenTool,
  Layers3,
  Monitor,
  Smartphone,
  ArrowRight,
} from "lucide-react";

export interface ServiceItem {
  label: string;
  href: string;
}

export interface ServiceCategory {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  items: ServiceItem[];
  href?: string;
}

export interface FeaturedService {
  title: string;
  description: string;
  href: string;
  icon?: React.ElementType;
}

export const serviceCategories: ServiceCategory[] = [
  {
    title: "UX UI Design",
    subtitle: "Crafting Intuitive Experiences",
    icon: Layers,
    href: "/services/ux-ui-design",
    items: [
      { label: "UX UI Design", href: "/services/ux-ui-design#ux-ui-design" },
      {
        label: "UX UI Consulting",
        href: "/services/ux-ui-design#ux-ui-consulting",
      },
      { label: "UX Audit", href: "/services/ux-ui-design#ux-audit" },
      { label: "UX Research", href: "/services/ux-ui-design#ux-research" },
      {
        label: "Usability Testing",
        href: "/services/ux-ui-design#usability-testing",
      },
      {
        label: "Wireframe & UI Prototyping",
        href: "/services/ux-ui-design#wireframe-prototype",
      },
      { label: "Design System", href: "/services/ux-ui-design#design-system" },
    ],
  },
  {
    title: "Branding",
    subtitle: "Crafting Timeless Visuals",
    icon: PenTool,
    href: "/services/branding",
    items: [
      { label: "Branding", href: "/services/branding#branding" },
      { label: "Brand Identity", href: "/services/branding#brand-identity" },
      {
        label: "Corporate Identity",
        href: "/services/branding#corporate-identity",
      },
      { label: "Brand Strategy", href: "/services/branding#brand-strategy" },
      { label: "Motion Graphics", href: "/services/branding#motion-graphics" },
      { label: "Graphic Design", href: "/services/branding#graphic-design" },
      { label: "Logo Design", href: "/services/branding#logo-design" },
      {
        label: "Startup Branding",
        href: "/services/branding#startup-branding",
      },
    ],
  },
  {
    title: "MVP Development",
    subtitle: "Launch Your Idea Fast",
    icon: Layers3,
    href: "/services/mvp-development",
    items: [
      {
        label: "MVP Development",
        href: "/services/mvp-development#mvp-development",
      },
      {
        label: "MVP For Startups",
        href: "/services/mvp-development#mvp-startups",
      },
      { label: "MVP App", href: "/services/mvp-development#mvp-app" },
      { label: "MVP Web", href: "/services/mvp-development#mvp-web" },
      { label: "SaaS MVP", href: "/services/mvp-development#saas-mvp" },
    ],
  },
];

export const featuredServices: FeaturedService[] = [
  {
    title: "Web Design",
    description: "Creative. Functional. Modern.",
    href: "/services/web-design",
    icon: Monitor,
  },
  {
    title: "Mobile App Design",
    description: "Engaging User Interaction",
    href: "/services/mobile-app-design",
    icon: Smartphone,
  },
  {
    title: "Branding",
    description: "Complete Brand Solutions",
    href: "/services/branding",
    icon: PenTool,
  },
  {
    title: "UX UI Design",
    description: "User-Centered Experiences",
    href: "/services/ux-ui-design",
    icon: Layers,
  },
];

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onLinkClick?: () => void;
}

export default function ServicesMegaMenu({
  isOpen,
  onLinkClick,
}: ServicesMegaMenuProps) {
  if (!isOpen) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Prevent event from bubbling and triggering mouseLeave
    e.stopPropagation();
    // Close menu after navigation starts
    if (onLinkClick) {
      // Small delay to ensure navigation starts before closing menu
      setTimeout(() => {
        onLinkClick();
      }, 100);
    }
  };

  return (
    <div
      className="bg-white max-w-7xl mx-auto shadow-lg border-t border-gray-100"
      onMouseDown={(e) => {
        // Prevent menu from closing when clicking inside
        e.stopPropagation();
      }}
      onClick={(e) => {
        // Prevent click from bubbling up to parent handlers
        e.stopPropagation();
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 xl:px-12 py-10">
        {/* SERVICE Label - Top Left */}
        <div className="text-[11px] tracking-[0.2em] text-gray-400 uppercase mb-8 font-medium">
          SERVICE
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12">
          {/* First 3 Columns - Categories with Sub-services */}
          {serviceCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div key={index} className="flex flex-col">
                {/* Category Header */}
                <Link
                  href={category.href || "#"}
                  className="group flex items-start gap-3 mb-5"
                  onClick={handleLinkClick}
                >
                  <div className="mt-0.5 text-gray-500 flex-shrink-0">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">
                        {category.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-gray-900 flex-shrink-0" />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                </Link>

                {/* Sub-services - Rectangular Buttons */}
                <div className="space-y-2 ml-[34px]">
                  {category.items.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block w-full bg-gray-50 hover:bg-gray-100 text-[13px] text-gray-700 px-4 py-2.5 rounded-sm transition-colors duration-200 font-normal"
                      onClick={handleLinkClick}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Fourth Column - Individual Services */}
          <div className="flex flex-col space-y-5">
            {featuredServices.map((service, i) => {
              const ServiceIcon = service.icon;

              return (
                <Link
                  key={i}
                  href={service.href}
                  className="group flex items-start gap-3"
                  onClick={handleLinkClick}
                >
                  {ServiceIcon && (
                    <div className="mt-0.5 text-gray-500 flex-shrink-0">
                      <ServiceIcon size={20} strokeWidth={1.5} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <h3 className="text-[13.5px] font-semibold text-gray-900 leading-tight">
                        {service.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-gray-900 flex-shrink-0" />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
