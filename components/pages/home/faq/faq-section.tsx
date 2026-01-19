"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { useSpring, animated } from "@react-spring/web";
import {
  sectionContainerVariants,
  sectionLeftVariants,
  sectionRightVariants,
  sectionContentItemVariants,
  sectionViewportConfig,
} from "@/lib/animation/section-animation";
import faqImage from "@/public/images/home/banner/banner-1.webp";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What services does Flyger Tech offer?",
    answer:
      "Flyger Tech provides comprehensive digital solutions including Web Development (responsive websites, full-stack applications, e-commerce solutions), Mobile Development (iOS, Android, and cross-platform apps), UI/UX Design (user research, wireframing, visual design), and Digital Marketing (SEO, SEM, social media marketing, content strategy). We work with businesses of all sizes to transform their digital presence.",
  },
  {
    id: 2,
    question: "What technologies and frameworks do you use?",
    answer:
      "We specialize in modern web technologies including React, Next.js, Node.js for web development, React Native and Flutter for mobile apps, and Figma and Adobe XD for UI/UX design. Our team stays updated with the latest industry trends and best practices. We choose technologies based on your project requirements to ensure optimal performance, scalability, and maintainability.",
  },
  {
    id: 3,
    question: "How long does a typical project take to complete?",
    answer:
      "Project timelines vary based on scope and complexity. A typical web development project takes 4-12 weeks, mobile applications 6-16 weeks, UI/UX design projects 2-8 weeks, and digital marketing campaigns are ongoing. We provide detailed timelines during the initial consultation and maintain regular updates throughout the project lifecycle. We follow agile methodologies to ensure timely delivery.",
  },
  {
    id: 4,
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "Yes, we offer comprehensive post-launch support and maintenance services. This includes bug fixes, security updates, performance optimization, feature enhancements, and 24/7 technical support. We also provide hosting and server management services. Our support packages are flexible and can be customized based on your needs. We believe in building long-term partnerships with our clients.",
  },
  {
    id: 5,
    question: "What is your pricing model?",
    answer:
      "At Flyger Tech, we offer transparent and flexible pricing models. We provide detailed cost breakdowns during the initial consultation. Our pricing can be project-based, hourly, or retainer-based depending on your needs. We offer milestone-based payments to ensure transparency and flexibility. We work within your budget while maintaining high-quality standards. Contact us for a customized quote.",
  },
  {
    id: 6,
    question: "What makes Flyger Tech different from other agencies?",
    answer:
      "With 500+ successful projects and 98% client satisfaction, Flyger Tech stands out through our commitment to excellence, cutting-edge technology expertise, and personalized service. We combine technical expertise with business acumen to deliver solutions that drive real results. Our team follows agile methodologies, maintains transparent communication, and focuses on building long-term partnerships. We stay updated with the latest trends and best practices in web, mobile, design, and digital marketing.",
  },
];

export default function FaQSection() {
  const [openItem, setOpenItem] = useState<number | null>(1); // First item open by default
  const imageRef = useRef<HTMLDivElement>(null);

  // Vertical parallax spring animation for image
  const [{ y }, api] = useSpring(() => ({
    y: 0,
    config: { tension: 280, friction: 60 },
  }));

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionHeight = rect.height;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight - sectionTop) / (windowHeight + sectionHeight)
        )
      );

      // Parallax effect: image moves slower than scroll
      const parallaxOffset = (progress - 0.5) * sectionHeight * 0.5;
      api.start({ y: parallaxOffset });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [api]);

  const toggleItem = (id: number) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full py-10 md:py-18 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          variants={sectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewportConfig}
        >
          {/* Left Side - Image with Parallax */}
          <motion.div
            ref={imageRef}
            className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden"
            variants={sectionLeftVariants}
          >
            <animated.div
              style={{
                transform: y.to((value) => `translateY(${value}px)`),
                willChange: "transform",
              }}
              className="absolute inset-0"
            >
              <Image
                src={faqImage}
                alt="Flyger Tech Team - Professional Digital Solutions"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </animated.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          {/* Right Side - FAQ Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={sectionRightVariants}
          >
            {/* Header */}
            <motion.div variants={sectionContentItemVariants}>
              <p className="text-sm md:text-base font-medium text-gray-600 mb-2 uppercase tracking-wide">
                To Know More About Us
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Frequently Asked Questions
              </h2>
            </motion.div>

            {/* FAQ Items */}
            <div className="space-y-4">
              {faqData.map((item, index) => {
                const isOpen = openItem === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={sectionViewportConfig}
                    transition={{
                      delay: 0.2 + index * 0.1,
                      duration: 0.5,
                    }}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors"
                  >
                    {/* Question Button */}
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-colors group cursor-pointer"
                    >
                      <span className="text-base md:text-lg font-semibold text-gray-900 pr-4 group-hover:text-gray-700 transition-colors">
                        {item.question}
                      </span>
                      <div className="shrink-0 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-gradient-primary flex items-center justify-center transition-colors">
                        {isOpen ? (
                          <Minus className="w-5 h-5 text-gray-700 group-hover:text-gray-700 group-hover:scale-110 transition-colors" />
                        ) : (
                          <Plus className="w-5 h-5 text-gray-700 group-hover:text-gray-700 group-hover:scale-110 transition-colors" />
                        )}
                      </div>
                    </button>

                    {/* Answer Content */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 md:px-5 pb-4 md:pb-5">
                            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Check More Questions Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewportConfig}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="pt-4"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 text-base md:text-lg font-semibold text-gray-900 hover:text-gray-700 transition-colors group"
              >
                <span>Check More Questions Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
