import { StaticImageData } from "next/image";
import officeImage1 from "@/public/images/about-us/banner/banner-inner.jpg";
import teamMember1Image from "@/public/images/team-members/web-developer-01.avif";
import teamMember2Image from "@/public/images/team-members/web-developer-02.jpg";
import teamMember3Image from "@/public/images/team-members/web-developer-03.jpg";
import teamMember4Image from "@/public/images/team-members/web-developer-04.jpg";
import teamPhoto from "@/public/images/about-us/banner/banner-inner.jpg";

export type CardSize = "small" | "medium" | "large";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  image: StaticImageData | string;
  category: string;
  size: CardSize; // Card size variation
  // Details page data
  date: string;
  client: string;
  website: string;
  location: string;
  description: string;
  features: string[];
  projectImage: StaticImageData | string;
  bannerImage: StaticImageData | string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    slug: "sophisticated-marketing-studio",
    title: "Sophisticated Marketing Studio",
    subtitle: "Marketing",
    image: officeImage1,
    category: "Marketing",
    size: "large", // Large card
    date: "10 January, 2025",
    client: "Kodesolution Ltd",
    website: "www.domain.com",
    location: "New York, USA",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    features: [
      "Lorem ipsum dolor sit amet consectetur adipiscing elit",
      "Vitze pariatur molestiae odit quan",
      "Deyond more stoc thi alanggoodness hay thi",
      "Officlic autemilique qui labore",
    ],
    projectImage: teamMember1Image,
    bannerImage: officeImage1,
  },
  {
    id: "2",
    slug: "sustainable-marketing-plan",
    title: "Sustainable Marketing Plan",
    subtitle: "Marketing Design",
    image: teamMember1Image,
    category: "Marketing Design",
    size: "medium", // Medium card
    date: "15 February, 2025",
    client: "Tech Solutions Inc",
    website: "www.techsolutions.com",
    location: "San Francisco, USA",
    description:
      "A comprehensive marketing strategy designed to promote sustainable business practices. This project involved extensive market research, brand positioning, and multi-channel campaign development. We created a cohesive visual identity that communicates environmental responsibility while maintaining professional appeal.",
    features: [
      "Comprehensive market research and analysis",
      "Multi-channel marketing campaign development",
      "Sustainable brand identity design",
      "Performance tracking and analytics integration",
    ],
    projectImage: teamMember2Image,
    bannerImage: teamMember1Image,
  },
  {
    id: "3",
    slug: "sustainable-business-plan",
    title: "Sustainable Business Plan",
    subtitle: "Business Plan",
    image: teamMember2Image,
    category: "Business Plan",
    size: "small", // Small card
    date: "20 March, 2025",
    client: "Green Ventures LLC",
    website: "www.greenventures.com",
    location: "London, UK",
    description:
      "Strategic business planning for sustainable growth. This project involved developing a comprehensive business model that balances profitability with environmental responsibility. We created detailed financial projections, market analysis, and implementation strategies.",
    features: [
      "Strategic business model development",
      "Financial projections and analysis",
      "Market research and competitive analysis",
      "Implementation roadmap and milestones",
    ],
    projectImage: teamMember3Image,
    bannerImage: teamMember2Image,
  },
  {
    id: "4",
    slug: "branding-design",
    title: "Branding Design",
    subtitle: "Marketing",
    image: teamMember3Image,
    category: "Branding",
    size: "medium", // Medium card
    date: "5 April, 2025",
    client: "Creative Agency Co",
    website: "www.creativeagency.com",
    location: "Los Angeles, USA",
    description:
      "Complete brand identity redesign for a creative agency. We developed a modern, vibrant visual language that reflects the agency's innovative approach. The new branding includes logo design, color palette, typography, and comprehensive brand guidelines.",
    features: [
      "Logo design and brand identity",
      "Color palette and typography system",
      "Brand guidelines documentation",
      "Marketing collateral design",
    ],
    projectImage: teamMember4Image,
    bannerImage: teamMember3Image,
  },
  {
    id: "5",
    slug: "counselling-business",
    title: "Counselling Business",
    subtitle: "Marketing",
    image: teamMember4Image,
    category: "Marketing",
    size: "large", // Large card
    date: "12 May, 2025",
    client: "Wellness Center",
    website: "www.wellnesscenter.com",
    location: "Toronto, Canada",
    description:
      "Marketing strategy and brand development for a counseling and wellness center. We created a warm, approachable brand identity that builds trust and encourages people to seek help. The campaign includes digital marketing, print materials, and community outreach programs.",
    features: [
      "Brand identity and visual design",
      "Digital marketing strategy",
      "Print and digital collateral",
      "Community outreach programs",
    ],
    projectImage: teamPhoto,
    bannerImage: teamMember4Image,
  },
  {
    id: "6",
    slug: "marketing-promotion",
    title: "Marketing Promotion",
    subtitle: "Branding",
    image: teamPhoto,
    category: "Branding",
    size: "small", // Small card
    date: "25 June, 2025",
    client: "Promo Solutions Ltd",
    website: "www.promosolutions.com",
    location: "Sydney, Australia",
    description:
      "Comprehensive marketing promotion campaign for product launch. We developed a multi-faceted approach including social media marketing, influencer partnerships, PR campaigns, and event marketing. The campaign successfully generated significant brand awareness and product sales.",
    features: [
      "Social media marketing strategy",
      "Influencer partnership program",
      "PR and media relations",
      "Event marketing and activations",
    ],
    projectImage: officeImage1,
    bannerImage: teamPhoto,
  },
];

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.slug === slug);
}

export function getAllPortfolioSlugs(): string[] {
  return portfolioItems.map((item) => item.slug);
}
