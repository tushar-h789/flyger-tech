import { StaticImageData } from "next/image";
import teamMember1Image from "@/public/images/team-members/web-developer-02.jpg";
import teamMember2Image from "@/public/images/team-members/web-developer-03.jpg";
import teamMember3Image from "@/public/images/team-members/web-developer-04.jpg";
import teamMember4Image from "@/public/images/team-members/md.jpg";

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  designation: string;
  company?: string;
  avatar: StaticImageData | string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Climb the mountain not to plant your flag but to embrace the ways challenge, enjoy the air, and behold the. Climb it see the world, not so the world can see you.",
    name: "Arlene McCoy",
    designation: "Co-Ordinator",
    company: "Tech Solutions Inc.",
    avatar: teamMember1Image,
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Our new website design increased conversions by 40%. The responsive design works perfectly on all devices. The team was professional and delivered on time.",
    name: "Tanvir Alam",
    designation: "Marketing Director",
    company: "Recharge",
    avatar: teamMember2Image,
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The landing page load time dropped significantly, and our ad campaign performance improved right away. Clean UI and fast delivery. Highly recommended!",
    name: "Nusrat Jahan",
    designation: "Growth Manager",
    company: "BrightCart",
    avatar: teamMember3Image,
    rating: 5,
  },
  {
    id: 4,
    quote:
      "They rebuilt our e-commerce store with a smoother checkout flow. Sales are up and customers report fewer issues on mobile. Excellent work!",
    name: "Rafi Hossain",
    designation: "Co-Founder",
    company: "UrbanMart",
    avatar: teamMember4Image,
    rating: 5,
  },
  {
    id: 5,
    quote:
      "Amazing attention to detail—typography, spacing, and accessibility all feel premium. The site looks modern and is easy to manage.",
    name: "Mehjabin Chowdhury",
    designation: "Brand Manager",
    company: "Lumen Studio",
    avatar: teamMember1Image,
    rating: 5,
  },
];

// Client avatars for the overlay
export const clientAvatars = [
  teamMember1Image,
  teamMember2Image,
  teamMember3Image,
];
