"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { itServices } from "./it-service-data";
import AnimatedButton from "@/components/common/AnimatedButton";

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
    // Disable body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            // Save current scroll position
            const scrollY = window.scrollY;
            // Disable scroll
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = '100%';
            document.body.style.overflow = 'hidden';
        } else {
            // Re-enable scroll
            const scrollY = document.body.style.top;
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflow = '';
            // Restore scroll position
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }

        // Cleanup function
        return () => {
            if (isOpen) {
                const scrollY = document.body.style.top;
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                document.body.style.overflow = '';
                if (scrollY) {
                    window.scrollTo(0, parseInt(scrollY || '0') * -1);
                }
            }
        };
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission here
        console.log("Form submitted");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-900 z-10 cursor-pointer"
                            aria-label="Close modal"
                        >
                            <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>

                        {/* Header */}
                        <div className="text-center mb-4 sm:mb-6 pr-8">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                                Request Custom Quote
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Fill out the form below and we&apos;ll get back to you with pricing tailored to your needs.
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                            <div className="space-y-3 sm:space-y-4">
                                {/* Name Fields */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label htmlFor="firstName" className="text-xs sm:text-sm font-medium text-gray-700">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            placeholder="John"
                                            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm sm:text-base"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label htmlFor="lastName" className="text-xs sm:text-sm font-medium text-gray-700">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            placeholder="Doe"
                                            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm sm:text-base"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label htmlFor="email" className="text-xs sm:text-sm font-medium text-gray-700">
                                        Work Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="john@company.com"
                                        className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm sm:text-base"
                                        required
                                    />
                                </div>

                                {/* Service Type */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label htmlFor="serviceType" className="text-xs sm:text-sm font-medium text-gray-700">
                                        Service Interested In
                                    </label>
                                    <select
                                        id="serviceType"
                                        className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all text-gray-700 bg-white text-sm sm:text-base"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Select a service
                                        </option>
                                        {itServices.map((service) => (
                                            <option key={service.id} value={service.title}>
                                                {service.title}
                                            </option>
                                        ))}
                                        <option value="other">Other / Custom</option>
                                    </select>
                                </div>

                                {/* Budget */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label htmlFor="budget" className="text-xs sm:text-sm font-medium text-gray-700">
                                        Estimated Budget (USD)
                                    </label>
                                    <select
                                        id="budget"
                                        className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all text-gray-700 bg-white text-sm sm:text-base"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Select budget range
                                        </option>
                                        <option value="500-1000">$500 - $1,000</option>
                                        <option value="1000-5000">$1,000 - $5,000</option>
                                        <option value="5000-10000">$5,000 - $10,000</option>
                                        <option value="10000+">$10,000+</option>
                                    </select>
                                </div>

                                {/* Project Details */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label htmlFor="requirements" className="text-xs sm:text-sm font-medium text-gray-700">
                                        Project Details
                                    </label>
                                    <textarea
                                        id="requirements"
                                        rows={4}
                                        placeholder="Briefly describe your project requirements, goals, and any specific features needed..."
                                        className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder:text-gray-400 resize-none text-sm sm:text-base"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                {/* <button
                                    type="submit"
                                    className="w-full py-2.5 sm:py-3 bg-slate-900 text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-slate-800 transition-colors shadow-lg active:scale-[0.98] duration-200 cursor-pointer"
                                >
                                    Submit Request
                                </button> */}
                                <AnimatedButton
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    className="w-full h-12 bg-gradient-primary"
                                >
                                    Submit Request
                                </AnimatedButton>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

