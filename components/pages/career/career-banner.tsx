"use client";

import React from "react";
import CommonBanner from "@/components/common/common-banner";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";

export default function CareerBanner() {
  return (
    <CommonBanner
      title="Career"
      backgroundSrc={aboutBannerImage}
      breadcrumbLabel="Career"
      breadcrumbHref="/career"
    />
  );
}
