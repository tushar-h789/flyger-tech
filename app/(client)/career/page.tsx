import React from "react";
import CareerBanner from "@/components/pages/career/career-banner";
import CareerSection from "@/components/pages/career/career-section";
import Benefit from "@/components/pages/career/benefit";
import CurrentOpeningJob from "@/components/pages/current-opening-job/current-opening-job";
import WhyPartnerWithFlyger from "@/components/pages/services/why-partner-with-flyger";
import HaveQuestionInCareer from "@/components/pages/career/have-question-in-career";

export default function Career() {
  return (
    <div>
      <CareerBanner />
      <CareerSection />
      <Benefit />
      <CurrentOpeningJob />
      <WhyPartnerWithFlyger />
      <HaveQuestionInCareer />
    </div>
  );
}
