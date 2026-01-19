import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ServiceData } from "./it-service-data";

interface ServiceTableRowProps {
    service: ServiceData;
}

export default function ServiceTableRow({ service }: ServiceTableRowProps) {
    return (
        <tr className="hover:bg-gray-50/80 transition-colors">
            <td className="p-4 sm:p-5 md:p-6 align-top">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg">
                    {service.title}
                </h3>
            </td>
            <td className="p-4 sm:p-5 md:p-6 align-top">
                <ul className="space-y-1.5 sm:space-y-2">
                    {service.modules.map((module, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 shrink-0 mt-0.5" />
                            <span className="break-words">{module}</span>
                        </li>
                    ))}
                </ul>
            </td>
            <td className="p-4 sm:p-5 md:p-6 align-top text-left sm:text-right">
                <span className="inline-block bg-slate-900 text-white px-3 py-1.5 sm:px-4 rounded-full text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap">
                    {service.price}
                </span>
            </td>
        </tr>
    );
}

