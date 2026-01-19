"use client";

import React from "react";
import AboutBanner from "@/components/pages/about-us/about-banner";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";

export default function ContactUsBanner() {
  return (
    <AboutBanner
      title="Contact Us"
      backgroundSrc={aboutBannerImage}
      breadcrumbLabel="Contact"
    />
  );
}
