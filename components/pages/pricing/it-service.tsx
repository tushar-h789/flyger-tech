"use client";

import React from "react";
import { motion } from "framer-motion";
import { sectionViewportConfig } from "@/lib/animation/section-animation";
import { itServices } from "./it-service-data";
import ServiceTableRow from "./ServiceTableRow";
import ServiceCard from "./ServiceCard";
import GetQuoteButton from "./GetQuoteButton";

interface ItServiceProps {
    onOpenModal?: () => void;
}

export default function ItService({ onOpenModal }: ItServiceProps) {

    return (
        <>
            <section className="w-full bg-slate-50 py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
                    {/* Header */}
                    <motion.div
                        className="text-center mb-8 sm:mb-10 md:mb-14"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={sectionViewportConfig}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-xs sm:text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Custom Solutions
                        </p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                            IT Service Pricing
                        </h2>
                    </motion.div>

                    {/* Mobile Card View */}
                    <div className="block md:hidden">
                        <motion.div
                            className="space-y-4 sm:space-y-5"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={sectionViewportConfig}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {itServices.map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={sectionViewportConfig}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <ServiceCard service={service} />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block">
                        <motion.div
                            className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={sectionViewportConfig}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100/80 border-b border-gray-200">
                                            <th className="p-5 md:p-6 text-xs md:text-sm font-bold text-gray-900 uppercase tracking-wider w-1/3">
                                                Service Title
                                            </th>
                                            <th className="p-5 md:p-6 text-xs md:text-sm font-bold text-gray-900 uppercase tracking-wider w-1/3">
                                                Service Modules
                                            </th>
                                            <th className="p-5 md:p-6 text-xs md:text-sm font-bold text-gray-900 uppercase tracking-wider w-1/3 text-right">
                                                Pricing
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {itServices.map((service) => (
                                            <ServiceTableRow key={service.id} service={service} />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>

                    {/* CTA Button */}
                    <GetQuoteButton onOpenModal={onOpenModal || (() => { })} />
                </div>
            </section>
        </>
    );
}
