"use client";

import React, { useRef, useState, useEffect, forwardRef } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Menu, X, PanelLeftClose } from "lucide-react";
import NavigationDropdown from "@/components/common/home/NavigationDropdown";
import RightDrawer from "@/components/common/home/RightDrawer";
import MobileDrawerContent from "@/components/common/home/MobileDrawerContent";
import { Button } from "@/components/ui/button";
import logo from "@/public/images/logo/logo.png";
import Image from "next/image";
import ServicesMegaMenu, {
  featuredServices,
  serviceCategories,
} from "./services/ServicesFlygerMenu";

const navigationItems = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  {
    label: "PAGES",
    href: "#",
    dropdown: [
      { label: "CAREER", href: "/career" },
      { label: "TEAM", href: "/team", hasSubmenu: true },
      { label: "TESTIMONIALS", href: "/testimonials" },
      { label: "BLOG", href: "/blog" },
      { label: "PORTFOLIO", href: "/portfolio" },
    ],
  },

  { label: "ABOUT US", href: "/about-us" },
  { label: "PRICING", href: "/pricing" },
  { label: "CONTACT", href: "/contact-us" },
];

interface MainNavigationProps {
  style?: React.CSSProperties;
}

const MainNavigation = forwardRef<HTMLElement, MainNavigationProps>(
  ({ style }, ref) => {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
    const hoverTimeoutRef = useRef<number | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const megaMenuRef = useRef<HTMLDivElement>(null);

    const handleMouseEnter = (label: string) => {
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setOpenDropdown(label);
    };

    const handleMouseLeave = () => {
      // Small delay so user can move cursor into dropdown without it disappearing immediately
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
      // Type assertion is required for window.setTimeout return type in TypeScript/Next.js
      hoverTimeoutRef.current = window.setTimeout(() => {
        setOpenDropdown(null);
        hoverTimeoutRef.current = null;
      }, 120) as unknown as number;
    };

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Node;
        const isClickInsideDropdown =
          dropdownRef.current?.contains(target) ||
          megaMenuRef.current?.contains(target);

        if (openDropdown !== null && !isClickInsideDropdown) {
          // Clear any pending timeout
          if (hoverTimeoutRef.current) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
          }
          setOpenDropdown(null);
        }
      };

      if (openDropdown !== null) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [openDropdown]);

    // Header height variable for consistent mobile positioning
    const mobileHeaderHeight = "h-16"; // 64px

    return (
      <nav
        ref={ref}
        className={`relative w-full bg-gradient-primary backdrop-blur-sm text-white ${mobileHeaderHeight} md:min-h-20`}
        style={style}
      >
        <div className="container mx-auto px-4">
          <div
            className={`flex items-center justify-between ${mobileHeaderHeight} md:min-h-20 `}
          >
            {/* Logo - Left Side */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0"
              onClick={() => {
                // Close dropdown when clicking logo
                if (openDropdown !== null) {
                  setOpenDropdown(null);
                }
              }}
            >
              <Image
                src={logo}
                alt="Flyger Tech"
                // Adjusted logo size classes for responsiveness
                className="w-24 h-8 md:w-44 md:h-20 object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation - Right Side */}
            <div
              ref={dropdownRef}
              className="hidden lg:flex items-center gap-1 ml-auto mr-4"
            >
              {navigationItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() =>
                    (item.dropdown || item.label === "SERVICES") &&
                    handleMouseEnter(item.label)
                  }
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 hover:bg-white/10 transition-colors rounded-md whitespace-nowrap"
                    // Added role="button" for accessibility if href="#" is used for dropdowns
                    role={item.dropdown ? "button" : undefined}
                    aria-expanded={
                      item.dropdown ? openDropdown === item.label : undefined
                    }
                    onClick={() => {
                      // Close dropdown when clicking on any navigation item
                      if (
                        !item.dropdown &&
                        item.label !== "SERVICES" &&
                        openDropdown !== null
                      ) {
                        setOpenDropdown(null);
                      }
                    }}
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    {/* Show arrow for dropdowns OR Services mega menu */}
                    {(item.dropdown || item.label === "SERVICES") && (
                      <span className="ml-1">
                        {openDropdown === item.label ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    )}
                  </Link>
                  {item.dropdown && (
                    <div className="absolute left-0 top-full pt-1">
                      <NavigationDropdown
                        items={item.dropdown}
                        isOpen={openDropdown === item.label}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Icons - Search, Drawer, and Mobile Menu Toggler */}
            <div className="flex items-center gap-4">
              {/* <button
              className="hover:text-[#e0f2fe] transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button> */}
              {/* Drawer Icon - Desktop Only */}
              <button
                className="hidden lg:block hover:text-[#e0f2fe] hover:bg-white/10 rounded-full p-2 transition-colors cursor-pointer"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Drawer"
              >
                <PanelLeftClose className="w-7 h-7" />
              </button>
              {/* Mobile Menu Toggler - Mobile Only */}
              <button
                className="lg:hidden hover:text-[#e0f2fe] hover:bg-white/10 transition-colors cursor-pointer"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          {mobileMenuOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 bg-black/50 z-[9998] lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
                // Top offset matches the mobile header height (h-16 = 64px)
                style={{ top: "4rem" }}
              />

              {/* Mobile Menu - Fixed Position Overlay */}
              <div
                className="fixed left-0 right-0 bottom-0 z-[9999] lg:hidden overflow-y-auto text-white shadow-xl bg-gradient-primary"
                style={{
                  top: "4rem", // h-16 = 64px
                  // background:
                  //   "linear-gradient(135deg, #063051 0%, #0a4271 50%, #11518a 100%)",
                  minHeight: "calc(100vh - 4rem)",
                }}
              >
                <div className="max-w-7xl mx-auto py-4 px-4">
                  {/* Navigation Items */}
                  {navigationItems.map((item) => (
                    <div key={item.label} className="mt-2">
                      {item.dropdown ? (
                        <>
                          <button
                            type="button"
                            className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-white/10 transition-colors text-left text-sm" // Increased py for better touch target
                            onClick={() =>
                              setMobileDropdown((prev) =>
                                prev === item.label ? null : item.label
                              )
                            }
                            aria-expanded={mobileDropdown === item.label}
                          >
                            <span className=" font-medium text-white">
                              {item.label}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 transition-transform text-white ${mobileDropdown === item.label
                                  ? "rotate-180"
                                  : ""
                                }`}
                            />
                          </button>
                          {mobileDropdown === item.label && (
                            <div className="ml-4 mt-1 space-y-1 border-l border-white/30 pl-4">
                              {" "}
                              {/* Added visual cue for sub-menu */}
                              {item.dropdown.map((subItem, index) => (
                                <Link
                                  key={index}
                                  href={subItem.href}
                                  className="block px-4 py-1 text-sm hover:bg-white/10 transition-colors rounded-md text-white/90"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : item.label === "SERVICES" ? (
                        <>
                          {/* SERVICES - Special handling with all services dropdown */}
                          <button
                            type="button"
                            className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-white/10 transition-colors text-left text-sm"
                            onClick={() =>
                              setMobileDropdown((prev) =>
                                prev === item.label ? null : item.label
                              )
                            }
                            aria-expanded={mobileDropdown === item.label}
                          >
                            <span className="font-medium text-white">
                              {item.label}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 transition-transform text-white ${mobileDropdown === item.label
                                  ? "rotate-180"
                                  : ""
                                }`}
                            />
                          </button>
                          {mobileDropdown === item.label && (
                            <div className="ml-4 mt-1 space-y-3 border-l border-white/30 pl-4">
                              {/* Service Categories */}
                              {serviceCategories.map((category, catIndex) => {
                                const CategoryIcon = category.icon;
                                return (
                                  <div key={catIndex} className="space-y-2">
                                    {/* Category Header - Clickable */}
                                    <Link
                                      href={category.href || "#"}
                                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded-md"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {CategoryIcon && (
                                        <CategoryIcon className="w-4 h-4 flex-shrink-0" />
                                      )}
                                      <span>{category.title}</span>
                                    </Link>
                                    {/* Sub-services */}
                                    <div className="ml-6 space-y-1">
                                      {category.items.map(
                                        (subItem, subIndex) => (
                                          <Link
                                            key={subIndex}
                                            href={subItem.href}
                                            className="block px-4 py-1.5 text-xs text-white/85 hover:bg-white/10 hover:text-white transition-colors rounded-md"
                                            onClick={() =>
                                              setMobileMenuOpen(false)
                                            }
                                          >
                                            {subItem.label}
                                          </Link>
                                        )
                                      )}
                                    </div>
                                  </div>
                                );
                              })}

                              {/* Featured Services */}
                              {featuredServices.map((service, featIndex) => {
                                const ServiceIcon = service.icon;
                                return (
                                  <Link
                                    key={featIndex}
                                    href={service.href}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded-md"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {ServiceIcon && (
                                      <ServiceIcon className="w-4 h-4 flex-shrink-0" />
                                    )}
                                    <span>{service.title}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="block px-4 py-1 hover:bg-white/10 transition-colors rounded-md" // Increased py for better touch target
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <span className="text-sm font-medium text-white">
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </div>
                  ))}

                  {/* Drawer Content in Mobile Menu */}
                  {/* Assuming MobileDrawerContent contains secondary links or CTA */}
                  <div className="mt-6 border-t border-white/20 pt-4">
                    <MobileDrawerContent />
                  </div>

                  {/* Sign Up and Sign In Buttons - Mobile Only */}
                  <div className="mt-6 border-t border-white/20 pt-6">
                    <div className="grid grid-cols-2 gap-4 px-4">
                      <Button
                        variant="primary"
                        // className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50 backdrop-blur-sm"
                        onClick={() => {
                          // Handle Sign Up action
                          console.log("Sign Up clicked");
                          setMobileMenuOpen(false);
                        }}
                      >
                        Sign Up
                      </Button>
                      <Button
                        variant="primary"
                        // className="w-full bg-white/10 border border-white/30 text-white hover:bg-white hover:text-bright-blue backdrop-blur-sm"
                        onClick={() => {
                          // Handle Sign In action
                          console.log("Sign In clicked");
                          setMobileMenuOpen(false);
                        }}
                      >
                        Sign In
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Drawer - Desktop Only */}
        <div className="hidden lg:block">
          <RightDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          />
        </div>

        {/* Services Mega Menu - Full Width */}
        {openDropdown === "SERVICES" && (
          <div
            ref={megaMenuRef}
            className="absolute left-0 right-0 top-full z-50"
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) {
                window.clearTimeout(hoverTimeoutRef.current);
                hoverTimeoutRef.current = null;
              }
              setOpenDropdown("SERVICES");
            }}
            onMouseLeave={handleMouseLeave}
          >
            <ServicesMegaMenu
              isOpen={openDropdown === "SERVICES"}
              onLinkClick={() => {
                // Clear any pending timeout
                if (hoverTimeoutRef.current) {
                  window.clearTimeout(hoverTimeoutRef.current);
                  hoverTimeoutRef.current = null;
                }
                // Close menu after navigation starts
                setTimeout(() => {
                  setOpenDropdown(null);
                }, 100);
              }}
            />
          </div>
        )}
      </nav>
    );
  }
);

MainNavigation.displayName = "MainNavigation";

export default MainNavigation;
