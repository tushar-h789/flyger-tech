"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, TrendingUp, Check } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import aboutOurCompanyImage from "@/public/images/home/banner/banner-1.webp";

const tabData = {
  "why-consultation": {
    title: "Why Need Consultation?",
    intro:
      "With the rapid growth of digital transformation and the significant advantages it offers, every business is eager to establish a strong online presence. However, not everyone knows the best solution for their specific needs.",
    sections: [
      {
        icon: Target,
        title: "Mission Statement",
        description:
          "We believe that expert guidance is essential to start any successful digital project, and this is where Flyger Tech excels. Everyone wants to establish a strong online presence, but choosing the right technology stack and approach makes all the difference.",
      },
      {
        icon: TrendingUp,
        title: "Our Commitment",
        description:
          "We believe that people and technology together are essential to starting any successful project, and this is where remarkable digital transformation happens.",
        features: [
          "Custom solutions with loyalty",
          "Visual project management",
          "Technical analysis & optimization",
        ],
      },
    ],
  },
  "why-choose-us": {
    title: "Why Choose Us",
    intro:
      "Flyger Tech stands out as your trusted partner in digital innovation. We combine technical expertise with business acumen to deliver solutions that drive real results.",
    sections: [
      {
        icon: Target,
        title: "Expert Team",
        description:
          "Our team of skilled developers, designers, and digital strategists brings years of experience across web development, mobile apps, UI/UX design, and digital marketing. We stay updated with the latest technologies and industry best practices.",
      },
      {
        icon: TrendingUp,
        title: "Proven Track Record",
        description:
          "With 500+ successful projects and 98% client satisfaction, we have a proven track record of delivering high-quality digital solutions that exceed expectations.",
        features: [
          "Full-stack development expertise",
          "Agile project management",
          "24/7 support & maintenance",
        ],
      },
    ],
  },
  "how-it-works": {
    title: "How it Works",
    intro:
      "Our streamlined process ensures your project is delivered on time, within budget, and exceeds your expectations. From initial consultation to final deployment, we guide you every step of the way.",
    sections: [
      {
        icon: Target,
        title: "Discovery & Planning",
        description:
          "We start by understanding your business goals, target audience, and technical requirements. Through detailed consultation, we create a comprehensive plan tailored to your needs.",
      },
      {
        icon: TrendingUp,
        title: "Development & Delivery",
        description:
          "Our agile development process ensures continuous communication and iterative improvements. We build, test, and refine until your solution is perfect.",
        features: [
          "Requirement analysis",
          "Design & development",
          "Testing & deployment",
        ],
      },
    ],
  },
};

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("why-consultation");

  return (
    <section className="w-full py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Content with Tabs */}
          <motion.div className="w-full" variants={sectionRightVariants}>
            {/* Title */}
            <motion.h2
              variants={sectionContentItemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8"
            >
              Digital Solutions for Your Business Needs
            </motion.h2>

            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              {/* Tabs List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={sectionViewportConfig}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="why-consultation">
                    Why Need Consultation?
                  </TabsTrigger>
                  <TabsTrigger value="why-choose-us">Why Choose Us</TabsTrigger>
                  <TabsTrigger value="how-it-works">How it Works</TabsTrigger>
                </TabsList>
              </motion.div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                {Object.entries(tabData).map(([key, data]) => {
                  if (activeTab !== key) return null;
                  return (
                    <TabsContent key={key} value={key}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                      >
                        {/* Intro Text */}
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.5 }}
                          className="text-gray-600 text-base md:text-lg leading-relaxed"
                        >
                          {data.intro}
                        </motion.p>

                        {/* Sections */}
                        <div className="space-y-6 mt-8">
                          {data.sections.map((section, index) => {
                            const Icon = section.icon;
                            return (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: 0.3 + index * 0.15,
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="flex gap-4"
                              >
                                {/* Icon */}
                                <div className="shrink-0 mt-1">
                                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-white" />
                                  </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                  <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      delay: 0.5 + index * 0.15,
                                      duration: 0.5,
                                    }}
                                    className="text-xl font-semibold text-gray-900 mb-2"
                                  >
                                    {section.title}
                                  </motion.h3>
                                  <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      delay: 0.6 + index * 0.15,
                                      duration: 0.5,
                                    }}
                                    className="text-gray-600 leading-relaxed mb-3"
                                  >
                                    {section.description}
                                  </motion.p>
                                  {section.features && (
                                    <motion.ul
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{
                                        delay: 0.7 + index * 0.15,
                                        duration: 0.4,
                                      }}
                                      className="space-y-2"
                                    >
                                      {section.features.map((feature, idx) => (
                                        <motion.li
                                          key={idx}
                                          initial={{ opacity: 0, x: -10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{
                                            delay:
                                              0.8 + index * 0.15 + idx * 0.1,
                                            duration: 0.4,
                                          }}
                                          className="flex items-center gap-2 text-gray-600"
                                        >
                                          <Check className="w-4 h-4 text-gray-900 shrink-0" />
                                          <span>{feature}</span>
                                        </motion.li>
                                      ))}
                                    </motion.ul>
                                  )}
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    </TabsContent>
                  );
                })}
              </AnimatePresence>
            </Tabs>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            variants={sectionLeftVariants}
            className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden"
          >
            <Image
              src={aboutOurCompanyImage}
              alt="Flyger Tech - Modern Digital Solutions"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
