"use client";

import React from "react";
import ServiceCard from "@/components/common/services/service-card";
import {
  servicesData,
  type ServiceData,
} from "@/components/pages/services/data";

export interface ServicesListProps {
  services?: ServiceData[];
  className?: string;
  serviceIds?: number[];
}

export default function ServicesList({
  services,
  className,
  serviceIds,
}: ServicesListProps) {
  let servicesToDisplay: ServiceData[];

  if (services) {
    servicesToDisplay = services;
  } else if (serviceIds && serviceIds.length > 0) {
    servicesToDisplay = servicesData.filter((service) =>
      serviceIds.includes(service.id)
    );
  } else {
    servicesToDisplay = servicesData;
  }

  return (
    <div className={className}>
      {servicesToDisplay.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}
    </div>
  );
}
