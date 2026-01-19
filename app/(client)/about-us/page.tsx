import AboutBanner from "@/components/pages/about-us/about-banner";
import FlygerExcellence from "@/components/pages/about-us/flyger-excellence/flyger-excellence";
import FourEasyStep from "@/components/pages/about-us/four-easy-step";
import WeOfferSolution from "@/components/pages/about-us/we-offer-solution";
import PricingPlan from "@/components/pages/home/pricing-plan";
import WhyPartnerWithFlyger from "@/components/pages/services/why-partner-with-flyger";
import React from "react";

export default function AboutPage() {
  return (
    <div>
      <AboutBanner />
      <FlygerExcellence />
      <WeOfferSolution />
      <FourEasyStep />
      <PricingPlan />
      <WhyPartnerWithFlyger />
    </div>
  );
}
