"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail } from "lucide-react";
import Image from "next/image";
import {
  sectionContainerVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import mapImage from "@/public/images/contact-us/map.png";

export default function ContactUsForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section className="w-full py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Section - Contact Form */}
          <motion.div
            className="bg-white rounded-lg p-8 md:p-10 lg:p-12 shadow-lg"
            variants={sectionContentItemVariants}
          >
            {/* Title */}
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
              variants={sectionContentItemVariants}
            >
              Contact Us or Visit Us
            </motion.h2>

            {/* Contact Information */}
            <motion.div
              className="space-y-4 mb-8"
              variants={sectionContentItemVariants}
            >
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
                <p className="text-gray-700 text-sm md:text-base">
                  House 28/A1, Western Road, Banani, Dhaka, Bangladesh
                </p>
              </div>

              {/* Email and Phone */}
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
                <p className="text-gray-700 text-sm md:text-base">
                  flygerholidaysbd@gmail.com, +8801847-451115
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  variants={sectionContentItemVariants}
                  className="relative"
                >
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter Name"
                    className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-gray-800 focus:outline-none pb-2 text-gray-900 placeholder-gray-400 transition-colors"
                    required
                  />
                </motion.div>

                <motion.div
                  variants={sectionContentItemVariants}
                  className="relative"
                >
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E-mail address"
                    className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-gray-800 focus:outline-none pb-2 text-gray-900 placeholder-gray-400 transition-colors"
                    required
                  />
                </motion.div>
              </div>

              {/* Phone */}
              <motion.div
                variants={sectionContentItemVariants}
                className="relative"
              >
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter Phone Number"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-gray-800 focus:outline-none pb-2 text-gray-900 placeholder-gray-400 transition-colors"
                  required
                />
              </motion.div>

              {/* Message */}
              <motion.div
                variants={sectionContentItemVariants}
                className="relative"
              >
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-gray-800 focus:outline-none pb-2 text-gray-900 placeholder-gray-400 transition-colors resize-none"
                  required
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                variants={sectionContentItemVariants}
                className="w-full bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-base md:text-lg transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Right Section - World Map */}
          <motion.div
            className="relative h-[500px] md:h-[600px] lg:h-[700px] bg-gray-50 overflow-hidden"
            variants={sectionContentItemVariants}
          >
            <Image
              src={mapImage}
              alt="World Map with Location Markers"
              fill
              className="object-cover scale-125"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
