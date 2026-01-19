"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RightDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RightDrawer({ isOpen, onClose }: RightDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        onClose();
      }
    };

    // Also handle escape key
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      // Add event listeners when drawer is open
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscapeKey);
      // Prevent body scroll when drawer is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      // Cleanup event listeners
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
      // Restore body scroll when drawer is closed
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[90] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 h-screen w-80 md:w-96 bg-white shadow-2xl z-[100] transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => {
          // Prevent clicks inside drawer from closing it
          e.stopPropagation();
        }}
      >
        {/* Vertical Accent Strip - Left Side */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-primary z-10" />

        {/* Scrollable Content Container */}
        <div className="h-full flex flex-col overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              {/* <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-md">
                <Palette className="w-5 h-5 text-white" />
              </div> */}
              <h2 className="text-lg font-bold text-[#0f172a]">Flyger Tech</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center hover:bg-red-50 rounded-full transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-red-500" />
            </button>
          </div>

          {/* About Us */}
          <div className="p-6">
            <h3 className="font-bold text-[#0f172a] mb-4">About Us</h3>
            <p className="text-gray-700">
              Flyger Tech is a software development company that specializes in
              creating custom software solutions for businesses.
            </p>
          </div>

          {/* Contact Info */}
          <div className="px-6 pb-6">
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-bold text-[#0f172a] mb-4">Contact Us</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">
                  <span className="font-medium">Address:</span> House 28/A1,
                  Western Road, Banani, Dhaka
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span>{" "}
                  flygerholidaysbd@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Sign Up and Sign In Buttons - Fixed at Bottom */}
          <div className="mt-auto">
            <div className="grid grid-cols-2 gap-4 bg-white border-t border-gray-200 p-6 space-y-3">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  // Handle Sign Up action
                  console.log("Sign Up clicked");
                }}
              >
                Sign Up
              </Button>
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  // Handle Sign In action
                  console.log("Sign In clicked");
                }}
              >
                Sign In
              </Button>
            </div>
            {/* Footer with accent color strip */}
            <div className="h-1 bg-gradient-primary" />
          </div>
        </div>
      </div>
    </>
  );
}
