import CommonBanner from "@/components/common/common-banner";
import React from "react";
import aboutBannerImage from "@/public/images/about-us/banner/banner-inner.jpg";

export default function PortfolioBanner() {
  return (
    <CommonBanner
      title="Portfolio"
      backgroundSrc={aboutBannerImage}
      breadcrumbLabel="Portfolio"
      breadcrumbHref="/portfolio"
    />
  );
}
