import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ServiceData } from "./it-service-data";

interface ServiceCardProps {
    service: ServiceData;
}

export default function ServiceCard({ service }: ServiceCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 sm:p-6 hover:shadow-lg transition-shadow duration-300">
            {/* Title */}
            <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-4">
                {service.title}
            </h3>

            {/* Modules */}
            <div className="mb-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Service Modules
                </p>
                <ul className="space-y-2">
                    {service.modules.map((module, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                            <span className="flex-1">{module}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price */}
            <div className="pt-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Pricing
                </p>
                <span className="inline-block bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
                    {service.price}
                </span>
            </div>
        </div>
    );
}

