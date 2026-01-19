"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ServiceBackground from "./ServiceBackground";
import ServiceTitle from "./ServiceTitle";
import ServiceCard from "./ServiceCard";
import ServiceDetailView from "./ServiceDetailView";
import ServiceNavigation from "./ServiceNavigation";
import { services } from "./types";

export default function OurService() {
  const [openCard, setOpenCard] = useState<number>(1);

  return (
    <section className="w-full py-20 md:py-32 bg-[#0a0e1a] relative overflow-hidden">
      <ServiceBackground />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <ServiceTitle />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Cards List */}
          <div className="lg:col-span-1 space-y-4">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isActive={openCard === service.id}
                onClick={() => setOpenCard(service.id)}
                delay={service.id * 0.1}
              />
            ))}
          </div>

          {/* Right Column - Expanded Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {services
                .filter((service) => openCard === service.id)
                .map((service) => (
                  <ServiceDetailView key={service.id} service={service} />
                ))}
            </AnimatePresence>
          </div>
        </div>

        <ServiceNavigation
          totalServices={services.length}
          currentService={openCard}
          onServiceClick={setOpenCard}
        />
      </div>
    </section>
  );
}
