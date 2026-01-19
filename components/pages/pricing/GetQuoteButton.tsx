"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sectionViewportConfig } from "@/lib/animation/section-animation";

interface GetQuoteButtonProps {
    onOpenModal: () => void;
}

export default function GetQuoteButton({ onOpenModal }: GetQuoteButtonProps) {
    return (
        <motion.div
            className="mt-8 sm:mt-10 md:mt-14 text-center px-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewportConfig}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <button
                onClick={onOpenModal}
                className="group relative inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 bg-linear-to-r from-slate-900 to-slate-800 text-white text-sm sm:text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all duration-300 w-full sm:w-auto"
            >
                <span>Get a Custom Quote</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500 px-2">
                Need something specific? Contact us for a tailored package.
            </p>
        </motion.div>
    );
}

