"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  sectionContainerVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import TeamMemberCard from "./TeamMemberCard";
import SectionHeader from "./SectionHeader";
import type { TeamMember } from "@/components/pages/services/data";

export interface TeamMembersProps {
  title: string;
  subTitle: string;
  members: TeamMember[];
}

export default function TeamMembers({
  title,
  subTitle,
  members,
}: TeamMembersProps) {
  if (!members || members.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <SectionHeader title={title} subTitle={subTitle} />

        {/* Team Members Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {members.map((member, index) => (
            <TeamMemberCard key={index} member={member} index={index} />
          ))}
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full opacity-30 blur-3xl -z-10" />
    </section>
  );
}
