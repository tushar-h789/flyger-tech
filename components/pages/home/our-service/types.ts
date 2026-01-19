export interface Service {
  id: number;
  number: string;
  title: string;
  description: string;
  longDescription: string;
  image?: string;
  features: string[];
}
import webDevelopmentImage from "@/public/images/home/our-service/web-development-01.jpg";
import mobileAppImage from "@/public/images/home/our-service/mobile-app.jpg";
import uiUxImage from "@/public/images/home/our-service/ui-ux.jpg";
import digitalMarketingImage from "@/public/images/home/our-service/digital-marketing.jpg";

export const services: Service[] = [
  {
    id: 1,
    number: "01",
    title: "Web Development",
    description:
      "Build responsive, scalable, and high-performance web applications.",
    longDescription:
      "We create cutting-edge web solutions that drive your business forward. Our team specializes in modern web technologies, building responsive websites and web applications that are fast, secure, and user-friendly. From frontend to backend development, we deliver full-stack solutions tailored to your needs.",
    image: webDevelopmentImage.src,
    features: [
      "Responsive Web Design",
      "Full-Stack Development",
      "E-Commerce Solutions",
      "API Integration",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Mobile Development",
    description:
      "Create native and cross-platform mobile apps for iOS & Android.",
    longDescription:
      "Transform your ideas into powerful mobile applications. We develop native iOS and Android apps, as well as cross-platform solutions using the latest frameworks. Our mobile apps are optimized for performance, user experience, and scalability, helping you reach your audience wherever they are.",
    image: mobileAppImage.src,
    features: [
      "iOS & Android Apps",
      "Cross-Platform Development",
      "App Store Optimization",
      "Mobile UI/UX Design",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "UI/UX Design",
    description: "Design intuitive and engaging user experiences.",
    longDescription:
      "We craft beautiful and functional user interfaces that users love. Our design process focuses on understanding your users, creating wireframes and prototypes, and delivering pixel-perfect designs. We ensure your digital products are not just visually appealing but also intuitive and accessible.",
    image: uiUxImage.src,
    features: [
      "User Research & Analysis",
      "Wireframing & Prototyping",
      "Visual Design",
      "Usability Testing",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Digital Marketing",
    description: "Grow your online presence and reach your target audience.",
    longDescription:
      "Boost your brand visibility and drive meaningful engagement with our comprehensive digital marketing services. We develop data-driven strategies across SEO, social media, content marketing, and paid advertising to help you connect with your audience and achieve your business goals.",
    image: digitalMarketingImage.src,
    features: [
      "SEO & SEM",
      "Social Media Marketing",
      "Content Strategy",
      "Analytics & Reporting",
    ],
  },
];
