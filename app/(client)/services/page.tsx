import ServiceBanner from "@/components/common/services/re-usable-service-banner";
import OurExpertise from "@/components/pages/services/our-expertise";
import ServicesList from "@/components/pages/services/services-list";
import WhyPartnerWithFlyger from "@/components/pages/services/why-partner-with-flyger";
import CTASection from "@/components/pages/services/cta/cta-section";
import React from "react";

export default function Services() {
  return (
    <div>
      {/* Banner Section */}
      <ServiceBanner
        title="Digital Product Design & Consulting Services"
        description="Our Global digital product design agency helps brands to make top-quality SaaS, MVP, software, mobile apps, and websites. We focus on user-friendly designs that look great and work smoothly. Let us help your business grow with our expert digital product solutions."
        buttonText="Design My Product Now"
        buttonHref="/contact-us"
      />

      {/* Services Section with Z-Layout */}
      <ServicesList />
      <OurExpertise />
      <WhyPartnerWithFlyger />
      <CTASection />
    </div>
  );
}
