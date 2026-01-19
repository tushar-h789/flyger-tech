"use client";

import React from "react";

export default function MobileDrawerContent() {
  return (
    <div className="lg:hidden border-white/20">
      {/* About Us */}
      <div className="px-4 mb-6">
        <h3 className="font-bold text-white mb-3">About Us</h3>
        <p className="text-white/90 text-sm">
          Flyger Tech is a software development company that specializes in
          creating custom software solutions for businesses.
        </p>
      </div>

      {/* Contact Info */}
      <div className="px-4 pb-1">
        <h3 className="font-bold text-white mb-3 text-lg">Contact Us</h3>
        <div className="space-y-2 text-sm">
          <p className="text-white/90">
            <span className="font-medium">Address:</span> House 28/A1, Western
            Road, Banani, Dhaka
          </p>
          <p className="text-white/90">
            <span className="font-medium">Email:</span>{" "}
            flygerholidaysbd@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
}
