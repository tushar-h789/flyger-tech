"use client";

import React from "react";
import CommonBanner from "@/components/common/common-banner";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";

export default function TeamBanner() {
  return (
    <CommonBanner
      title="Our Team"
      backgroundSrc={aboutBannerImage}
      breadcrumbLabel="Team"
      breadcrumbHref="/team"
    />
  );
}
