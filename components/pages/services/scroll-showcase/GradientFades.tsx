"use client";

import React from "react";

export default function GradientFades() {
  return (
    <>
      {/* Top fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-gray-900 to-transparent" />
      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-gray-900 to-transparent" />
    </>
  );
}
