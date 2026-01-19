import TeamBanner from "@/components/pages/team/team-banner";
import TeamSection from "@/components/pages/team/team-section";
import CareerOpportunities from "@/components/pages/team/career-opportunities";
import React from "react";

export default function Team() {
  return (
    <div>
      <TeamBanner />
      <TeamSection />
      <CareerOpportunities />
    </div>
  );
}
