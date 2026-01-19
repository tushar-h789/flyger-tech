"use client";

import React from "react";
import { StaticImageData } from "next/image";
import CommonBanner from "@/components/common/common-banner";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";

type AboutBannerProps = {
  title?: string;
  backgroundSrc?: StaticImageData;
  className?: string;
  breadcrumbLabel?: string;
};

export default function AboutBanner({
  title = "About Us",
  backgroundSrc = aboutBannerImage,
  className,
  breadcrumbLabel = "About",
}: AboutBannerProps) {
  return (
    <CommonBanner
      title={title}
      backgroundSrc={backgroundSrc}
      className={className}
      breadcrumbLabel={breadcrumbLabel}
      breadcrumbHref="/about-us"
    />
  );
}
