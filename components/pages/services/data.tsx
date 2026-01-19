// data/services/servicesCatalog.ts
import { StaticImageData } from "next/image";

import motionGraphicsImage from "@/public/images/services/motion-graphics.jpg";
import graphicDesignImage from "@/public/images/services/graphic-design.jpg";
import uiUxDesignImage from "@/public/images/services/ui-ux.jpg";
import mobileAppImage from "@/public/images/services/app-development.jpg";
import webDevelopmentImage from "@/public/images/services/web-development.jpg";
import ecommerceImage from "@/public/images/services/e-commerce.jpg";
import mvpWebImage from "@/public/images/services/mvp.jpg";
import teamMember1Image from "@/public/images/team-members/web-developer-01.avif";
import teamMember2Image from "@/public/images/team-members/web-developer-02.jpg";
import teamMember3Image from "@/public/images/team-members/web-developer-03.jpg";
import teamMember4Image from "@/public/images/team-members/web-developer-04.jpg";
// Testimonial images - using team member images as placeholders
import testimonial1Image from "@/public/images/team-members/web-developer-01.avif";
import testimonial2Image from "@/public/images/team-members/web-developer-02.jpg";
import testimonial3Image from "@/public/images/team-members/web-developer-03.jpg";
import testimonial4Image from "@/public/images/team-members/web-developer-04.jpg";

export type Img = StaticImageData | string;

export interface LinkCTA {
  label: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface WhyFeature {
  icon: string; // map to lucide icon in UI
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  company: string;
  avatar: Img;
  rating?: number;
  projectType?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  image: Img;
  socials?: {
    linkedin?: string;
    dribbble?: string;
    behance?: string;
    website?: string;
  };
}

export interface ServiceCaseItem {
  key: string;
  title: string;
  description: string;
  image: Img;
  cta: LinkCTA;
}

export interface ServiceData {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: Img;
  items: { label: string; href: string }[];
}

export interface ServicePageData {
  slug:
    | "branding"
    | "ux-ui-design"
    | "web-design"
    | "mobile-app-design"
    | "mvp-development";

  seo: {
    title: string;
    description: string;
  };

  // 1) Banner
  banner: {
    title: string;
    subTitle: string;
    cta: LinkCTA;
    image: Img;
    stats?: { label: string; value: string }[];
  };

  // 2) “Ready to reach more...” type section
  impactSection: {
    title: string;
    description: string;
    highlights: { title: string; description: string }[];
    cta?: LinkCTA;
    image: Img;
  };

  // 3) All-in-one / packages cards
  offerings: {
    title: string;
    subTitle: string;
    cards: {
      id: number;
      title: string;
      description: string;
      image: Img;
      href: string;
      tag?: string;
    }[];
  };

  // 4) Scroll showcase (3 items)
  scrollShowcase: {
    title?: string;
    items: ServiceCaseItem[];
  };

  // 5) Leading agency block + FAQ
  leadingAgency: {
    title: string;
    cta: LinkCTA;
    image: Img;
    faqs: FAQItem[];
  };

  // 6) Why us (icon+title+short desc)
  whyUs: {
    title: string;
    subTitle: string;
    features: WhyFeature[];
  };

  // 7) Client testimonial
  testimonials: {
    title: string;
    subTitle?: string;
    items: TestimonialItem[];
  };

  // 8) Team
  team: {
    title: string;
    subTitle: string;
    members: TeamMember[];
  };

  // 9) Final CTA
  finalCTA: {
    title: string;
    description: string;
    cta: LinkCTA;
    image: Img;
  };

  // 10) Have questions (FAQ)
  questions: {
    title: string;
    image: Img;
    faqs: FAQItem[];
  };
}

export const servicesCatalog: ServicePageData[] = [
  // ---------------------------------------------------------------------------
  // Branding
  // ---------------------------------------------------------------------------
  {
    slug: "branding",
    seo: {
      title: "Branding Services | Flyger",
      description:
        "Complete branding solutions including brand identity, corporate identity, brand strategy, motion graphics, graphic design, logo design, and startup branding.",
    },

    banner: {
      title: "Branding That Makes Your Business Stand Out",
      subTitle:
        "From brand identity to visual design—we create cohesive brand experiences that resonate with your audience and drive growth.",
      cta: {
        label: "Start Your Branding Project",
        href: "/contact?service=branding",
      },
      image: graphicDesignImage,
      stats: [
        { value: "3–10 days", label: "Typical turnaround" },
        { value: "Multi-format", label: "Social, web, ads" },
        { value: "Storyboard → Render", label: "Full pipeline" },
      ],
    },

    impactSection: {
      title: "Ready to build a brand that stands out?",
      description:
        "We create comprehensive branding solutions that tell your story, connect with your audience, and drive business growth through consistent visual identity and strategic positioning.",
      highlights: [
        {
          title: "Complete brand identity",
          description:
            "From logo to brand guidelines—we build cohesive visual systems that represent your values.",
        },
        {
          title: "Strategic brand positioning",
          description:
            "We help define your brand strategy and ensure every touchpoint reinforces your message.",
        },
        {
          title: "Multi-channel consistency",
          description:
            "Brand assets that work across digital, print, and motion—maintaining consistency everywhere.",
        },
        {
          title: "Startup-friendly approach",
          description:
            "Branding solutions designed for startups ready to scale with professional identity.",
        },
      ],
      cta: { label: "View Branding Work", href: "/work?filter=branding" },
      image: graphicDesignImage,
    },

    offerings: {
      title: "Complete branding services",
      subTitle:
        "From brand strategy to visual design—everything you need to build a strong brand.",
      cards: [
        {
          id: 1,
          title: "Branding",
          description:
            "Comprehensive branding solutions that define your brand identity and visual language.",
          image: graphicDesignImage,
          href: "/services/branding#branding",
          tag: "Core",
        },
        {
          id: 2,
          title: "Brand Identity",
          description:
            "Complete brand identity design including logo, color palette, typography, and brand guidelines.",
          image: graphicDesignImage,
          href: "/services/branding#brand-identity",
          tag: "Identity",
        },
        {
          id: 3,
          title: "Corporate Identity",
          description:
            "Professional corporate identity systems for established businesses and enterprises.",
          image: graphicDesignImage,
          href: "/services/branding#corporate-identity",
          tag: "Corporate",
        },
        {
          id: 4,
          title: "Brand Strategy",
          description:
            "Strategic brand positioning, messaging, and brand architecture to guide your growth.",
          image: graphicDesignImage,
          href: "/services/branding#brand-strategy",
          tag: "Strategy",
        },
        {
          id: 5,
          title: "Motion Graphics",
          description:
            "Animated brand elements, logo animations, and motion design that bring your brand to life.",
          image: motionGraphicsImage,
          href: "/services/branding#motion-graphics",
          tag: "Motion",
        },
        {
          id: 6,
          title: "Graphic Design",
          description:
            "Marketing materials, social graphics, and visual assets that maintain brand consistency.",
          image: graphicDesignImage,
          href: "/services/branding#graphic-design",
          tag: "Design",
        },
        {
          id: 7,
          title: "Logo Design",
          description:
            "Professional logo design that captures your brand essence and works across all applications.",
          image: graphicDesignImage,
          href: "/services/branding#logo-design",
          tag: "Logo",
        },
        {
          id: 8,
          title: "Startup Branding",
          description:
            "Complete branding packages designed for startups ready to launch with a professional identity.",
          image: graphicDesignImage,
          href: "/services/branding#startup-branding",
          tag: "Startup",
        },
      ],
    },

    scrollShowcase: {
      title: "Branding that shipped",
      items: [
        {
          key: "nuport-branding",
          title: "Nuport — Complete brand identity",
          description:
            "Brand strategy, logo design, and comprehensive brand guidelines for a fintech startup.",
          image: graphicDesignImage,
          cta: { label: "View Case Study", href: "/case-studies/nuport" },
        },
        {
          key: "panther-branding",
          title: "Panther — Corporate rebrand",
          description:
            "Complete rebranding including new logo, visual identity, and brand strategy.",
          image: graphicDesignImage,
          cta: { label: "See Results", href: "/case-studies/panther" },
        },
        {
          key: "recharge-branding",
          title: "Recharge — Startup branding package",
          description:
            "Full branding solution for a SaaS startup including logo, motion graphics, and brand assets.",
          image: graphicDesignImage,
          cta: { label: "Explore Project", href: "/case-studies/recharge" },
        },
      ],
    },

    leadingAgency: {
      title: "What should you expect from a leading branding partner?",
      cta: {
        label: "Talk to Branding Lead",
        href: "/contact?service=branding",
      },
      image: graphicDesignImage,
      faqs: [
        {
          question: "Do you provide brand guidelines?",
          answer:
            "Yes—we deliver comprehensive brand guidelines including logo usage, color palette, typography, and application examples.",
        },
        {
          question: "Can you work with existing brand elements?",
          answer:
            "Absolutely. We can refresh existing brands or build upon your current identity to create a cohesive system.",
        },
        {
          question: "What deliverables do you include?",
          answer:
            "Logo files, brand guidelines, color palettes, typography systems, and brand asset libraries in multiple formats.",
        },
        {
          question: "Do you handle brand strategy?",
          answer:
            "Yes—we help define brand positioning, messaging, and strategy to guide your brand development.",
        },
      ],
    },

    whyUs: {
      title: "Why Flyger for Branding?",
      subTitle:
        "We create brands that are memorable, consistent, and built for growth.",
      features: [
        {
          icon: "Palette",
          title: "Strategic brand thinking",
          description:
            "We combine strategy with design to create brands that resonate and drive business results.",
        },
        {
          icon: "Layers",
          title: "Complete brand systems",
          description:
            "From logo to guidelines—we build comprehensive brand identities that scale.",
        },
        {
          icon: "Repeat2",
          title: "Consistent execution",
          description:
            "Brand assets that maintain consistency across all touchpoints and channels.",
        },
        {
          icon: "Sparkles",
          title: "Modern visual language",
          description:
            "Contemporary design that stands out while staying true to your brand values.",
        },
      ],
    },

    testimonials: {
      title: "Client Testimonial",
      subTitle: "Branding that transforms businesses.",
      items: [
        {
          quote:
            "Our new brand identity perfectly captures who we are. The guidelines make it easy for our team to maintain consistency.",
          name: "Sabbir Hossain",
          designation: "Founder",
          company: "Recharge",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "Brand Identity",
        },
        {
          quote:
            "The logo and visual system feel premium and memorable. Our social content now looks consistent across every platform.",
          name: "Nusrat Jahan",
          designation: "Marketing Manager",
          company: "Lumen Studio",
          avatar: testimonial2Image,
          rating: 5,
          projectType: "Logo & Visual System",
        },
        {
          quote:
            "They refined our messaging and brand voice. The new copy is clearer, more confident, and helped improve customer trust.",
          name: "Tanvir Alam",
          designation: "Brand Strategist",
          company: "Panther",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "Brand Strategy",
        },
        {
          quote:
            "From packaging to brand guidelines—everything is cohesive. The redesign made our products stand out on shelves and online.",
          name: "Mehjabin Chowdhury",
          designation: "Product Owner",
          company: "CraftBloom",
          avatar: testimonial4Image,
          rating: 4,
          projectType: "Packaging & Guidelines",
        },
      ],
    },

    team: {
      title: "Meet the Branding Team",
      subTitle: "Designers who understand brand strategy and visual identity.",
      members: [
        {
          name: "Rahat Hossain",
          designation: "Brand Designer",
          image: teamMember4Image,
          socials: { behance: "/behance/rahat" },
        },
        {
          name: "Arafat Karim",
          designation: "Brand Strategist",
          image: teamMember2Image,
          socials: { linkedin: "/linkedin/arafat" },
        },
        {
          name: "Tanvir Alam",
          designation: "Visual Identity Designer",
          image: teamMember1Image,
          socials: { dribbble: "/dribbble/tanvir" },
        },
        {
          name: "Imran Kabir",
          designation: "Packaging Designer",
          image: teamMember3Image,
          socials: { behance: "/behance/imran" },
        },
      ],
    },

    finalCTA: {
      title: "Ready to build a brand that stands out?",
      description:
        "Let's create a brand identity that tells your story and connects with your audience.",
      cta: {
        label: "Start Branding Project",
        href: "/contact?service=branding",
      },
      image: graphicDesignImage,
    },

    questions: {
      title: "Have Questions?",
      image: graphicDesignImage,
      faqs: [
        {
          question: "Can you create a complete brand identity?",
          answer:
            "Yes. We can deliver everything from brand strategy to logo design, brand guidelines, and visual assets.",
        },
        {
          question: "Do you work with startups?",
          answer:
            "Absolutely. We offer startup-friendly branding packages designed for businesses ready to scale.",
        },
        {
          question: "What’s included in your branding package?",
          answer:
            "Typically we include discovery, brand strategy, logo suite, color palette, typography system, and a complete brand guideline document.",
        },
        {
          question: "How long does a branding project take?",
          answer:
            "Most projects take 1–3 weeks depending on scope, number of revisions, and the assets you need (logo, guidelines, social templates, etc.).",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // UX UI Design
  // ---------------------------------------------------------------------------
  {
    slug: "ux-ui-design",
    seo: {
      title: "UX UI Design Services | Flyger",
      description:
        "User-centered UI/UX design for web and mobile—research, flows, wireframes, design systems, and high-fidelity interfaces built to convert.",
    },

    banner: {
      title: "UX/UI Design Built to Convert, Retain, and Scale",
      subTitle:
        "We design experiences that feel effortless—clear flows, clean interfaces, and systems that make product growth easier.",
      cta: {
        label: "Get UX/UI Proposal",
        href: "/contact?service=ux-ui-design",
      },
      image: uiUxDesignImage,
      stats: [
        { value: "Brand-consistent", label: "Design system ready" },
        { value: "Multi-channel", label: "Web, print, social" },
        { value: "Fast delivery", label: "Weekly sprints available" },
      ],
    },

    impactSection: {
      title: "Ready to improve user experience and reduce drop-offs?",
      description:
        "We help you remove friction, clarify journeys, and design UI that feels premium—so users understand faster and act with confidence.",
      highlights: [
        {
          title: "Journey & funnel clarity",
          description:
            "We map user intent, restructure flows, and remove confusing steps.",
        },
        {
          title: "Prototype-first validation",
          description:
            "Clickable prototypes to test and refine before engineering investment.",
        },
        {
          title: "Design system readiness",
          description:
            "Components, tokens, and patterns that speed up future product shipping.",
        },
        {
          title: "Conversion-focused interfaces",
          description:
            "Hierarchy, spacing, and CTA strategy designed to drive action.",
        },
      ],
      cta: { label: "Request UX Audit", href: "/contact?service=ux-audit" },
      image: uiUxDesignImage,
    },

    offerings: {
      title: "All-in-one UX/UI design services",
      subTitle:
        "From discovery to polished UI—deliverables that your team can build confidently.",
      cards: [
        {
          id: 1,
          title: "UX UI Design",
          description:
            "Complete UX/UI design services for web and mobile applications with user-centered approach.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#ux-ui-design",
          tag: "Core",
        },
        {
          id: 2,
          title: "UX UI Consulting",
          description:
            "Strategic UX/UI consulting to improve your product's user experience and conversion rates.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#ux-ui-consulting",
          tag: "Consulting",
        },
        {
          id: 3,
          title: "UX Audit",
          description:
            "Comprehensive UX audits to identify usability issues and improvement opportunities.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#ux-audit",
          tag: "Audit",
        },
        {
          id: 4,
          title: "UX Research",
          description:
            "User research and insights to inform design decisions and validate concepts.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#ux-research",
          tag: "Research",
        },
        {
          id: 5,
          title: "Usability Testing",
          description:
            "Usability testing sessions to validate designs and identify user pain points.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#usability-testing",
          tag: "Testing",
        },
        {
          id: 6,
          title: "Wireframe & UI Prototyping",
          description:
            "Information architecture, wireframes, and interactive prototypes for validation.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#wireframe-prototype",
          tag: "Prototype",
        },
        {
          id: 7,
          title: "Design System",
          description:
            "Reusable design systems with components, tokens, and documentation for scale.",
          image: uiUxDesignImage,
          href: "/services/ux-ui-design#design-system",
          tag: "System",
        },
      ],
    },

    scrollShowcase: {
      title: "Products improved with UX",
      items: [
        {
          key: "nuport-ux",
          title: "Nuport — Dashboard UX overhaul",
          description:
            "Improved navigation, clearer data hierarchy, and a reusable component library.",
          image: uiUxDesignImage,
          cta: { label: "View Case Study", href: "/case-studies/nuport" },
        },
        {
          key: "panther-ux",
          title: "Panther — Conversion-led landing UX",
          description:
            "Refined messaging blocks, CTA placement, and frictionless lead capture.",
          image: uiUxDesignImage,
          cta: { label: "See Results", href: "/case-studies/panther" },
        },
        {
          key: "recharge-ux",
          title: "Recharge — Onboarding redesign",
          description:
            "Shorter time-to-value with simplified steps and better guidance states.",
          image: uiUxDesignImage,
          cta: { label: "Explore Project", href: "/case-studies/recharge" },
        },
      ],
    },

    leadingAgency: {
      title: "What should you expect from a leading UX/UI agency?",
      cta: {
        label: "Talk to a Product Designer",
        href: "/contact?service=ux-ui-design",
      },
      image: uiUxDesignImage,
      faqs: [
        {
          question: "Do you work with existing products?",
          answer:
            "Yes. We redesign flows, improve UI, and build design systems for existing products without disrupting users.",
        },
        {
          question: "Can you collaborate with our developers?",
          answer:
            "Absolutely. We provide dev-ready specs, components, and handoff support for smooth implementation.",
        },
        {
          question: "What tools do you use?",
          answer:
            "Figma for design and prototyping, plus documentation and collaboration tools depending on your workflow.",
        },
        {
          question: "Do you include usability testing?",
          answer:
            "Yes. We can run lightweight tests with prototypes or deeper studies based on your needs and timeline.",
        },
      ],
    },

    whyUs: {
      title: "Why Flyger for UX/UI Design?",
      subTitle:
        "We design with product thinking—balancing user needs, business goals, and engineering reality.",
      features: [
        {
          icon: "User",
          title: "User-centered decisions",
          description:
            "We validate assumptions and prioritize what improves the experience most.",
        },
        {
          icon: "GitBranch",
          title: "Clear product flows",
          description:
            "Information architecture and journeys that reduce confusion and drop-offs.",
        },
        {
          icon: "Components",
          title: "Systemized UI",
          description:
            "Components and tokens that keep UI consistent and speed up development.",
        },
        {
          icon: "CheckCircle2",
          title: "Implementation-ready",
          description:
            "Specs, states, and edge cases documented so developers can ship confidently.",
        },
      ],
    },

    testimonials: {
      title: "Client Testimonial",
      items: [
        {
          quote:
            "The UX improvements reduced support tickets and made onboarding feel effortless. The system is super clean.",
          name: "Fahim Islam",
          designation: "Product Manager",
          company: "Nuport",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "UX + Design System",
        },
        {
          quote:
            "They rebuilt our component library and documentation. Designers and developers now work faster with fewer inconsistencies.",
          name: "Rahat Hossain",
          designation: "Engineering Lead",
          company: "CloudNova",
          avatar: testimonial4Image,
          rating: 5,
          projectType: "Design System Setup",
        },
        {
          quote:
            "The new user flow is simple and intuitive. Activation rate increased and we saw fewer drop-offs across key screens.",
          name: "Tanvir Alam",
          designation: "Growth Manager",
          company: "Swiftly",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "User Flow Optimization",
        },
        {
          quote:
            "Our dashboard redesign made complex data easy to understand. Stakeholders love the clarity and the UI feels premium.",
          name: "Imran Kabir",
          designation: "Operations Lead",
          company: "DataPilot",
          avatar: testimonial3Image,
          rating: 4,
          projectType: "Dashboard UI/UX",
        },
        {
          quote:
            "They audited our product UX and delivered clear, actionable improvements. The updated screens look modern and work smoothly.",
          name: "Arafat Karim",
          designation: "Founder",
          company: "MintRide",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "UX Audit & Redesign",
        },
      ],
    },

    team: {
      title: "Meet the UX/UI Team",
      subTitle: "Product designers who turn complexity into clarity.",
      members: [
        {
          name: "Samira Khan",
          designation: "Product Designer",
          image: teamMember4Image,
          socials: { behance: "/behance/samira" },
        },
        {
          name: "Tanvir Alam",
          designation: "UX Designer",
          image: teamMember1Image,
          socials: { dribbble: "/dribbble/tanvir" },
        },
        {
          name: "Rahat Hossain",
          designation: "UI Designer",
          image: teamMember2Image,
          socials: { linkedin: "/linkedin/rahat" },
        },
        {
          name: "Imran Kabir",
          designation: "Design System Specialist",
          image: teamMember3Image,
          socials: { website: "/imran" },
        },
      ],
    },

    finalCTA: {
      title: "Want a product experience users love?",
      description:
        "Let's map your flows, refine your UI, and build a system that scales with you.",
      cta: {
        label: "Start UX/UI Project",
        href: "/contact?service=ux-ui-design",
      },
      image: uiUxDesignImage,
    },

    questions: {
      title: "Have Questions?",
      image: uiUxDesignImage,
      faqs: [
        {
          question: "Do you design for web and mobile apps?",
          answer:
            "Yes. We design responsive web experiences and native/cross-platform mobile interfaces.",
        },
        {
          question: "Can you create a design system from scratch?",
          answer:
            "Yes. We can build components, tokens, documentation, and usage rules tailored to your product.",
        },
        {
          question: "What tools do you use for UI/UX design?",
          answer:
            "We primarily use Figma for UI, prototyping, and collaboration. For handoff we provide specs, assets, and component guidelines.",
        },
        {
          question: "Do you provide wireframes and user flows?",
          answer:
            "Yes. We start with user flows and low-fidelity wireframes to validate structure before moving into high-fidelity UI.",
        },
        {
          question: "Can you improve an existing product UX?",
          answer:
            "Definitely. We can run a UX audit, identify friction points, and redesign key screens to improve usability and conversion.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Web Design
  // ---------------------------------------------------------------------------
  {
    slug: "web-design",
    seo: {
      title: "Web Design Services | Flyger",
      description:
        "Professional web design services including SaaS websites, B2B websites, corporate websites, web apps, e-commerce design, website redesign, responsive design, and startup web design.",
    },

    banner: {
      title: "Web Design That Converts and Scales",
      subTitle:
        "Modern, responsive web design that looks great, performs well, and drives business results across all devices.",
      cta: {
        label: "Get Web Design Quote",
        href: "/contact?service=web-design",
      },
      image: webDevelopmentImage,
      stats: [
        { value: "Next.js", label: "Modern React stack" },
        { value: "SEO-ready", label: "Clean structure" },
        { value: "Scalable", label: "Component systems" },
      ],
    },

    impactSection: {
      title: "Ready to create a website that converts visitors into customers?",
      description:
        "We design websites that not only look stunning but also drive conversions, improve user experience, and scale with your business growth.",
      highlights: [
        {
          title: "Conversion-focused design",
          description:
            "Every element designed to guide users toward your business goals.",
        },
        {
          title: "Responsive & accessible",
          description:
            "Websites that work beautifully on all devices and meet accessibility standards.",
        },
        {
          title: "Performance-optimized",
          description:
            "Fast-loading designs that improve SEO and user experience.",
        },
        {
          title: "Scalable solutions",
          description: "Design systems that grow with your business needs.",
        },
      ],
      cta: { label: "View Web Design Work", href: "/work?filter=web-design" },
      image: webDevelopmentImage,
    },

    offerings: {
      title: "Complete web design services",
      subTitle:
        "From startup websites to enterprise solutions—we design for every business need.",
      cards: [
        {
          id: 1,
          title: "Web Design",
          description:
            "Complete web design services for modern, responsive websites that convert.",
          image: webDevelopmentImage,
          href: "/services/web-design#web-design",
          tag: "Core",
        },
        {
          id: 2,
          title: "SaaS Website Design",
          description:
            "Specialized web design for SaaS companies with focus on conversion and user experience.",
          image: webDevelopmentImage,
          href: "/services/web-design#saas-website",
          tag: "SaaS",
        },
        {
          id: 3,
          title: "B2B Website Design",
          description:
            "Professional B2B website design that builds trust and generates qualified leads.",
          image: webDevelopmentImage,
          href: "/services/web-design#b2b-website",
          tag: "B2B",
        },
        {
          id: 4,
          title: "Corporate Website",
          description:
            "Enterprise-level corporate website design that reflects your brand and values.",
          image: webDevelopmentImage,
          href: "/services/web-design#corporate-website",
          tag: "Corporate",
        },
        {
          id: 5,
          title: "Web App Design",
          description:
            "Complex web application design with focus on usability and user experience.",
          image: webDevelopmentImage,
          href: "/services/web-design#web-app",
          tag: "App",
        },
        {
          id: 6,
          title: "E-commerce Design",
          description:
            "E-commerce website design optimized for product discovery and checkout conversion.",
          image: ecommerceImage,
          href: "/services/web-design#ecommerce",
          tag: "E-commerce",
        },
        {
          id: 7,
          title: "Website Redesign",
          description:
            "Transform your existing website with modern design and improved user experience.",
          image: webDevelopmentImage,
          href: "/services/web-design#redesign",
          tag: "Redesign",
        },
        {
          id: 8,
          title: "Responsive Web Design",
          description:
            "Mobile-first responsive design that works perfectly on all devices and screen sizes.",
          image: webDevelopmentImage,
          href: "/services/web-design#responsive",
          tag: "Responsive",
        },
        {
          id: 9,
          title: "Startup Web Design",
          description:
            "Affordable web design packages for startups ready to launch with a professional online presence.",
          image: webDevelopmentImage,
          href: "/services/web-design#startup",
          tag: "Startup",
        },
      ],
    },

    scrollShowcase: {
      title: "Websites we designed",
      items: [
        {
          key: "nuport-web",
          title: "Nuport — SaaS website design",
          description:
            "Modern SaaS website with conversion-focused design and responsive layout.",
          image: webDevelopmentImage,
          cta: { label: "View Case Study", href: "/case-studies/nuport" },
        },
        {
          key: "panther-web",
          title: "Panther — Corporate website redesign",
          description:
            "Complete website redesign with improved UX and modern visual design.",
          image: webDevelopmentImage,
          cta: { label: "See Results", href: "/case-studies/panther" },
        },
        {
          key: "recharge-web",
          title: "Recharge — E-commerce design",
          description:
            "E-commerce website design optimized for product discovery and conversion.",
          image: ecommerceImage,
          cta: { label: "Explore Project", href: "/case-studies/recharge" },
        },
      ],
    },

    leadingAgency: {
      title: "What should you expect from a leading web design partner?",
      cta: {
        label: "Talk to Web Designer",
        href: "/contact?service=web-design",
      },
      image: webDevelopmentImage,
      faqs: [
        {
          question: "Do you design responsive websites?",
          answer:
            "Yes—all our designs are mobile-first and responsive, ensuring perfect display on all devices.",
        },
        {
          question: "Can you redesign an existing website?",
          answer:
            "Absolutely. We can transform your existing website with modern design while maintaining your brand identity.",
        },
        {
          question: "Do you provide design files?",
          answer:
            "Yes. We deliver design files in Figma with organized components and design systems.",
        },
        {
          question: "Can you work with our brand guidelines?",
          answer:
            "Yes—we follow your existing brand guidelines or help create new ones for consistency.",
        },
      ],
    },

    whyUs: {
      title: "Why Flyger for Web Design?",
      subTitle: "Design that converts and scales with your business.",
      features: [
        {
          icon: "MousePointerClick",
          title: "Conversion-focused",
          description:
            "Every design decision is made with conversion and user goals in mind.",
        },
        {
          icon: "Smartphone",
          title: "Responsive design",
          description:
            "Mobile-first approach ensuring perfect experience on all devices.",
        },
        {
          icon: "Zap",
          title: "Performance-optimized",
          description:
            "Fast-loading designs that improve SEO and user experience.",
        },
        {
          icon: "Layers",
          title: "Scalable systems",
          description: "Design systems that grow with your business needs.",
        },
      ],
    },
    testimonials: {
      title: "Client Testimonial",
      items: [
        {
          quote:
            "Our new website design increased conversions by 40%. The responsive design works perfectly on all devices.",
          name: "Tanvir Alam",
          designation: "Marketing Director",
          company: "Recharge",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "Website Redesign",
        },
        {
          quote:
            "The landing page load time dropped significantly, and our ad campaign performance improved right away. Clean UI and fast delivery.",
          name: "Nusrat Jahan",
          designation: "Growth Manager",
          company: "BrightCart",
          avatar: testimonial2Image,
          rating: 5,
          projectType: "Landing Page Optimization",
        },
        {
          quote:
            "They rebuilt our e-commerce store with a smoother checkout flow. Sales are up and customers report fewer issues on mobile.",
          name: "Rafi Hossain",
          designation: "Co-Founder",
          company: "UrbanMart",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "E-commerce Development",
        },
        {
          quote:
            "Amazing attention to detail—typography, spacing, and accessibility all feel premium. The site looks modern and is easy to manage.",
          name: "Mehjabin Chowdhury",
          designation: "Brand Manager",
          company: "Lumen Studio",
          avatar: testimonial4Image,
          rating: 5,
          projectType: "UI/UX Design",
        },
        {
          quote:
            "Our booking web app is now stable and user-friendly. The dashboard is simple for our team, and support requests decreased a lot.",
          name: "Sabbir Ahmed",
          designation: "Operations Lead",
          company: "TripNest",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "Web App Dashboard",
        },
        {
          quote:
            "They improved SEO structure and fixed technical issues. We started ranking better for key keywords within weeks.",
          name: "Farhana Islam",
          designation: "SEO Specialist",
          company: "RankWave",
          avatar: testimonial3Image,
          rating: 4,
          projectType: "SEO + Technical Fixes",
        },
        {
          quote:
            "Great communication and on-time delivery. The website feels fast, secure, and the animations are smooth without being distracting.",
          name: "Imran Kabir",
          designation: "Product Manager",
          company: "NovaPay",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "Performance & UI Polish",
        },
        {
          quote:
            "The redesign made our brand look more trustworthy. We’re getting more inquiries, and the admin panel is super easy to update.",
          name: "Sanjida Rahman",
          designation: "Business Owner",
          company: "CraftBloom",
          avatar: testimonial4Image,
          rating: 5,
          projectType: "Business Website Revamp",
        },
      ],
    },

    team: {
      title: "Meet the Web Design Team",
      subTitle: "Designers who create websites that convert.",
      members: [
        {
          name: "Samira Khan",
          designation: "Web Designer",
          image: teamMember2Image,
          socials: { behance: "/behance/samira" },
        },
        {
          name: "Alex Johnson",
          designation: "UI Designer",
          image: teamMember3Image,
          socials: { dribbble: "/dribbble/nusrat" },
        },
        {
          name: "Tanvir Alam",
          designation: "Front-End Developer",
          image: teamMember1Image,
          socials: { linkedin: "/linkedin/tanvir" },
        },
        {
          name: "Mehjabin Chowdhury",
          designation: "UX Researcher",
          image: teamMember4Image,
          socials: { linkedin: "/linkedin/mehjabin" },
        },
      ],
    },

    finalCTA: {
      title: "Ready to create a website that converts?",
      description:
        "Let's design a website that not only looks great but also drives business results.",
      cta: {
        label: "Start Web Design Project",
        href: "/contact?service=web-design",
      },
      image: webDevelopmentImage,
    },

    questions: {
      title: "Have Questions?",
      image: webDevelopmentImage,
      faqs: [
        {
          question: "Do you design for all business types?",
          answer:
            "Yes—we design websites for SaaS, B2B, e-commerce, corporate, and startup businesses.",
        },
        {
          question: "Can you design web applications?",
          answer:
            "Yes. We design complex web applications with focus on usability and user experience.",
        },
        {
          question: "Do you develop the website too, or only design?",
          answer:
            "We can do both. You can choose design-only, development-only, or a full end-to-end package.",
        },
        {
          question: "Which tech stack do you use for development?",
          answer:
            "Most projects use Next.js/React with Tailwind CSS. We can also work with WordPress or custom stacks based on your needs.",
        },
        {
          question: "Will the website be mobile-friendly and fast?",
          answer:
            "Yes. We build responsive layouts and optimize performance for speed, SEO, and core web vitals.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Mobile App Design
  // ---------------------------------------------------------------------------
  {
    slug: "mobile-app-design",
    seo: {
      title: "Mobile App Design Services | Flyger",
      description:
        "Professional mobile app design services including iOS app design, Android app design, app prototyping, and mobile UX/UI design.",
    },

    banner: {
      title: "Mobile App Design That Users Love",
      subTitle:
        "We design mobile apps with intuitive UX, beautiful UI, and seamless interactions that keep users engaged and coming back.",
      cta: {
        label: "Design My App",
        href: "/contact?service=mobile-app-design",
      },
      image: mobileAppImage,
      stats: [
        { value: "iOS & Android", label: "Cross-platform" },
        { value: "User-centered", label: "UX focused" },
        { value: "Modern UI", label: "Latest trends" },
      ],
    },

    impactSection: {
      title: "Ready to create a mobile app users can't put down?",
      description:
        "We design mobile apps with intuitive navigation, beautiful interfaces, and seamless interactions that keep users engaged and drive retention.",
      highlights: [
        {
          title: "Intuitive mobile UX",
          description:
            "User flows and navigation designed specifically for mobile interactions and gestures.",
        },
        {
          title: "Platform-specific design",
          description:
            "iOS and Android design following platform guidelines for native feel.",
        },
        {
          title: "Prototype validation",
          description:
            "Interactive prototypes to test and refine before development.",
        },
        {
          title: "Performance-conscious design",
          description:
            "Designs optimized for fast loading and smooth performance.",
        },
      ],
      cta: {
        label: "View App Design Work",
        href: "/work?filter=mobile-app",
      },
      image: mobileAppImage,
    },

    offerings: {
      title: "Complete mobile app design services",
      subTitle:
        "From concept to prototype—we design mobile apps that users love.",
      cards: [
        {
          id: 1,
          title: "Mobile App",
          description:
            "Complete mobile app design for iOS and Android with focus on user experience.",
          image: mobileAppImage,
          href: "/services/mobile-app-design#mobile-app",
          tag: "Core",
        },
        {
          id: 2,
          title: "iOS App",
          description:
            "Native iOS app design following Apple's Human Interface Guidelines.",
          image: mobileAppImage,
          href: "/services/mobile-app-design#ios-app",
          tag: "iOS",
        },
        {
          id: 3,
          title: "App Prototyping",
          description:
            "Interactive app prototypes to validate concepts and test user flows before development.",
          image: mobileAppImage,
          href: "/services/mobile-app-design#app-prototyping",
          tag: "Prototype",
        },
      ],
    },

    scrollShowcase: {
      title: "Mobile apps we designed",
      items: [
        {
          key: "nuport-app",
          title: "Nuport — Finance app design",
          description:
            "Complete mobile app design with intuitive UX and modern UI for iOS and Android.",
          image: mobileAppImage,
          cta: { label: "View Case Study", href: "/case-studies/nuport" },
        },
        {
          key: "panther-app",
          title: "Panther — E-commerce app",
          description:
            "Mobile app design with seamless shopping experience and smooth checkout flow.",
          image: mobileAppImage,
          cta: { label: "See Results", href: "/case-studies/panther" },
        },
        {
          key: "recharge-app",
          title: "Recharge — SaaS mobile app",
          description:
            "Native mobile app design for SaaS platform with focus on user engagement.",
          image: mobileAppImage,
          cta: { label: "Explore Project", href: "/case-studies/recharge" },
        },
      ],
    },

    leadingAgency: {
      title: "What should you expect from a leading mobile app design partner?",
      cta: {
        label: "Talk to App Designer",
        href: "/contact?service=mobile-app-design",
      },
      image: mobileAppImage,
      faqs: [
        {
          question: "Do you design for both iOS and Android?",
          answer:
            "Yes—we design native apps for both platforms following platform-specific guidelines.",
        },
        {
          question: "Can you create interactive prototypes?",
          answer:
            "Yes. We create clickable prototypes in Figma to test user flows before development.",
        },
        {
          question: "Do you provide design handoff files?",
          answer:
            "Yes—we deliver organized Figma files with components, design tokens, and specifications for developers.",
        },
        {
          question: "Can you redesign an existing app?",
          answer:
            "Yes. We can improve existing app designs while maintaining brand consistency and user familiarity.",
        },
      ],
    },

    whyUs: {
      title: "Why Flyger for Mobile App Design?",
      subTitle:
        "We design mobile apps that users love and keep coming back to.",
      features: [
        {
          icon: "Smartphone",
          title: "Mobile-first thinking",
          description:
            "Designs optimized specifically for mobile interactions and gestures.",
        },
        {
          icon: "Touchpad",
          title: "Intuitive UX",
          description:
            "User flows and navigation designed for seamless mobile experience.",
        },
        {
          icon: "Palette",
          title: "Beautiful UI",
          description:
            "Modern, polished interfaces that follow platform design guidelines.",
        },
        {
          icon: "Zap",
          title: "Performance-conscious",
          description:
            "Designs optimized for fast loading and smooth interactions.",
        },
      ],
    },

    testimonials: {
      title: "Client Testimonial",
      items: [
        {
          quote:
            "The app design is intuitive and beautiful. User engagement increased significantly after the redesign.",
          name: "Nadia Karim",
          designation: "Product Manager",
          company: "Panther",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "Mobile App Design",
        },
        {
          quote:
            "They simplified our onboarding flow and improved usability. Drop-offs reduced noticeably and users now complete signup faster.",
          name: "Arif Hasan",
          designation: "Growth Lead",
          company: "Swiftly",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "UX Redesign",
        },
        {
          quote:
            "The new UI system is clean and consistent across the app. Our team ships features quicker because the components are well-structured.",
          name: "Tasnia Rahman",
          designation: "Design Lead",
          company: "CloudNova",
          avatar: testimonial4Image,
          rating: 5,
          projectType: "Design System",
        },
        {
          quote:
            "Excellent balance between aesthetics and functionality. The updated screens feel premium and the feedback from users has been great.",
          name: "Fahim Ahmed",
          designation: "CEO",
          company: "MintRide",
          avatar: testimonial1Image,
          rating: 4,
          projectType: "App UI Refresh",
        },
        {
          quote:
            "They handled everything from wireframes to final UI. The prototype helped us validate the product fast and save development time.",
          name: "Sanjida Islam",
          designation: "Founder",
          company: "TaskPilot",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "Prototype & UI/UX",
        },
      ],
    },

    team: {
      title: "Meet the Mobile App Design Team",
      subTitle:
        "Designers who specialize in mobile UX and create apps users love.",
      members: [
        {
          name: "Samira Khan",
          designation: "UI/UX Designer",
          image: teamMember4Image,
          socials: { behance: "/behance/samira" },
        },
        {
          name: "Tanvir Alam",
          designation: "UX Designer",
          image: teamMember1Image,
          socials: { dribbble: "/dribbble/tanvir" },
        },
        {
          name: "Rahat Hossain",
          designation: "UI Designer",
          image: teamMember2Image,
          socials: { linkedin: "/linkedin/rahat" },
        },
        {
          name: "Imran Kabir",
          designation: "Design System Specialist",
          image: teamMember3Image,
          socials: { website: "/imran" },
        },
      ],
    },

    finalCTA: {
      title: "Ready to design a mobile app users love?",
      description:
        "Let's create a mobile app design that engages users and drives business results.",
      cta: {
        label: "Start App Design Project",
        href: "/contact?service=mobile-app-design",
      },
      image: mobileAppImage,
    },

    questions: {
      title: "Have Questions?",
      image: mobileAppImage,
      faqs: [
        {
          question: "Do you design for iOS only or Android too?",
          answer:
            "We design for both iOS and Android, following platform-specific design guidelines for each.",
        },
        {
          question: "Can you create app prototypes?",
          answer:
            "Yes. We create interactive prototypes to test user flows and validate concepts before development.",
        },
        {
          question: "Do you also deliver design files for developers?",
          answer:
            "Yes. We provide Figma files, design specs, assets, and clear handoff notes so development is smooth.",
        },
        {
          question: "Can you redesign an existing mobile app UI?",
          answer:
            "Absolutely. We can audit your current app, improve usability, and refresh the UI to match modern standards.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // MVP Development
  // ---------------------------------------------------------------------------
  {
    slug: "mvp-development",
    seo: {
      title: "MVP Development Services | Flyger",
      description:
        "Launch your MVP fast—validate ideas with clean UX, scalable foundations, and a roadmap for iteration. MVP for startups, MVP apps, MVP web, and SaaS MVP.",
    },

    banner: {
      title: "Launch Your MVP Fast—Without Cutting the Wrong Corners",
      subTitle:
        "We help startups and teams validate ideas quickly with a clean MVP build—then scale confidently with a roadmap.",
      cta: { label: "Plan My MVP", href: "/contact?service=mvp-development" },
      image: mvpWebImage,
      stats: [
        { value: "2–6 weeks", label: "Typical MVP timeline" },
        { value: "Lean scope", label: "Build what matters" },
        { value: "Scale-ready", label: "Clean foundations" },
      ],
    },

    impactSection: {
      title: "Ready to validate your idea and reach users faster?",
      description:
        "We focus on core flows, fast iterations, and measurable feedback—so you can learn quickly and invest with confidence.",
      highlights: [
        {
          title: "MVP scope strategy",
          description:
            "We define the smallest useful product with clear success metrics.",
        },
        {
          title: "Prototype to build workflow",
          description:
            "We validate flows early to reduce rework during development.",
        },
        {
          title: "Fast, clean implementation",
          description:
            "Modern stack with maintainable code so scaling doesn't require rewrites.",
        },
        {
          title: "Iteration roadmap",
          description:
            "Post-launch improvements prioritized based on usage and feedback.",
        },
      ],
      cta: {
        label: "Get MVP Estimate",
        href: "/contact?service=mvp-development",
      },
      image: mvpWebImage,
    },

    offerings: {
      title: "Everything you need to launch an MVP",
      subTitle: "A structured process that keeps speed high and risk low.",
      cards: [
        {
          id: 1,
          title: "MVP Development",
          description:
            "Complete MVP development services to launch your product fast and validate your idea.",
          image: mvpWebImage,
          href: "/services/mvp-development#mvp-development",
          tag: "Core",
        },
        {
          id: 2,
          title: "MVP For Startups",
          description:
            "Startup-focused MVP packages designed to launch quickly and validate market fit.",
          image: mvpWebImage,
          href: "/services/mvp-development#mvp-startups",
          tag: "Startup",
        },
        {
          id: 3,
          title: "MVP App",
          description:
            "Mobile app MVP development for iOS and Android to test your app concept.",
          image: mvpWebImage,
          href: "/services/mvp-development#mvp-app",
          tag: "App",
        },
        {
          id: 4,
          title: "MVP Web",
          description:
            "Web-based MVP development with modern stack and scalable foundations.",
          image: mvpWebImage,
          href: "/services/mvp-development#mvp-web",
          tag: "Web",
        },
        {
          id: 5,
          title: "SaaS MVP",
          description:
            "SaaS MVP development with subscription features and user management.",
          image: mvpWebImage,
          href: "/services/mvp-development#saas-mvp",
          tag: "SaaS",
        },
      ],
    },

    scrollShowcase: {
      title: "MVPs we helped ship",
      items: [
        {
          key: "nuport-mvp",
          title: "Nuport — MVP dashboard launch",
          description:
            "Core workflows shipped first, then expanded using a scalable UI system.",
          image: mvpWebImage,
          cta: { label: "View Case Study", href: "/case-studies/nuport" },
        },
        {
          key: "panther-mvp",
          title: "Panther — Marketing MVP + lead engine",
          description:
            "Fast landing pages and lead capture workflow to validate messaging and demand.",
          image: mvpWebImage,
          cta: { label: "See Results", href: "/case-studies/panther" },
        },
        {
          key: "recharge-mvp",
          title: "Recharge — MVP onboarding flow",
          description:
            "Simplified onboarding to reduce drop-offs and accelerate activation.",
          image: mvpWebImage,
          cta: { label: "Explore Project", href: "/case-studies/recharge" },
        },
      ],
    },

    leadingAgency: {
      title: "What should you expect from an MVP partner?",
      cta: {
        label: "Talk MVP Strategy",
        href: "/contact?service=mvp-development",
      },
      image: mvpWebImage,
      faqs: [
        {
          question: "How do you decide what goes into the MVP?",
          answer:
            "We align to validation goals, identify must-have flows, and cut features that don't impact learning or adoption.",
        },
        {
          question: "Can you help after launch?",
          answer:
            "Yes—iteration sprints, performance improvements, and roadmap support are common follow-ups.",
        },
        {
          question: "Do you build scalable foundations or just quick demos?",
          answer:
            "We build lean, but clean—so scaling is possible without rewriting everything.",
        },
        {
          question: "Can you integrate payments or authentication?",
          answer:
            "Yes. We can include essential integrations depending on your MVP scope.",
        },
      ],
    },

    whyUs: {
      title: "Why Flyger for Web MVPs?",
      subTitle: "We move fast—without sacrificing clarity or foundations.",
      features: [
        {
          icon: "Target",
          title: "Validation-first approach",
          description:
            "We build what helps you learn and grow, not what looks impressive on paper.",
        },
        {
          icon: "Zap",
          title: "Fast iteration cycles",
          description:
            "Sprints that deliver real progress weekly with clear priorities.",
        },
        {
          icon: "Wrench",
          title: "Scalable foundations",
          description:
            "Component-driven approach so the MVP can become a real product.",
        },
        {
          icon: "BarChart3",
          title: "Measurement-ready",
          description:
            "Analytics and event tracking setup so decisions are data-informed.",
        },
      ],
    },

    testimonials: {
      title: "Client Testimonial",
      items: [
        {
          quote:
            "We shipped faster than expected and got real user feedback within weeks. The MVP foundation was clean and easy to iterate.",
          name: "Sadia Akter",
          designation: "Founder",
          company: "Panther",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "MVP Web Build",
        },
        {
          quote:
            "The MVP architecture was well planned. Adding new features later felt smooth, and the codebase stayed organized.",
          name: "Tanvir Alam",
          designation: "Product Owner",
          company: "LaunchPad",
          avatar: testimonial1Image,
          rating: 5,
          projectType: "MVP Architecture",
        },
        {
          quote:
            "They turned our rough idea into a working product with a polished UI. The handoff and documentation were excellent.",
          name: "Rahat Hossain",
          designation: "Founder",
          company: "Swiftly",
          avatar: testimonial2Image,
          rating: 5,
          projectType: "MVP UI + Handoff",
        },
        {
          quote:
            "Performance was a priority from day one. The app loads fast, and the setup is ready for scaling and analytics.",
          name: "Imran Kabir",
          designation: "CTO",
          company: "NovaPay",
          avatar: testimonial4Image,
          rating: 4,
          projectType: "MVP Performance Setup",
        },
        {
          quote:
            "The sprint plan was clear and realistic. We delivered a stable MVP on time and started onboarding users immediately.",
          name: "Arafat Karim",
          designation: "Operations Lead",
          company: "TaskPilot",
          avatar: testimonial3Image,
          rating: 5,
          projectType: "MVP Sprint Delivery",
        },
      ],
    },

    team: {
      title: "Meet the MVP Team",
      subTitle: "A lean squad for speed, clarity, and delivery.",
      members: [
        {
          name: "Rasel Ahmed",
          designation: "Product & Delivery Lead",
          image: teamMember1Image,
          socials: { linkedin: "/linkedin/rasel" },
        },
        {
          name: "Arif Hossain",
          designation: "Front-end Engineer (Next.js)",
          image: teamMember3Image,
          socials: { linkedin: "/linkedin/arif" },
        },
        {
          name: "Tanvir Alam",
          designation: "Backend Engineer (Node.js)",
          image: teamMember2Image,
          socials: { dribbble: "/dribbble/tanvir" },
        },
        {
          name: "Imran Kabir",
          designation: "DevOps Engineer",
          image: teamMember4Image,
          socials: { website: "/imran" },
        },
      ],
    },

    finalCTA: {
      title: "Ready to validate your idea with a real MVP?",
      description:
        "Let's scope a lean version, ship fast, and iterate based on what users actually do.",
      cta: { label: "Start MVP", href: "/contact?service=mvp-development" },
      image: mvpWebImage,
    },
    questions: {
      title: "Have Questions?",
      image: mvpWebImage,
      faqs: [
        {
          question: "Can you help with product strategy too?",
          answer:
            "Yes—MVP scope, user stories, and roadmap planning can be included in discovery.",
        },
        {
          question: "Do you build admin panels for MVPs?",
          answer:
            "Yes. Admin/ops panels are common MVP needs and can be scoped efficiently.",
        },
        {
          question: "What tech stack do you use for MVP web builds?",
          answer:
            "Most MVPs are built with Next.js/React, Tailwind CSS, and a scalable backend approach based on your needs.",
        },
        {
          question: "Can you integrate payments, auth, and third-party tools?",
          answer:
            "Yes. We can add login/auth, Stripe/SSLCommerz payments, email/SMS, analytics, and other integrations.",
        },
      ],
    },
  },
];

// Transform servicesCatalog into ServiceData format for ServiceCard component
export const servicesData: ServiceData[] = servicesCatalog.map(
  (service, index) => ({
    id: index + 1,
    slug: service.slug,
    title: service.banner.title,
    description: service.banner.subTitle,
    image: service.banner.image,
    items: service.offerings.cards.map((card) => ({
      label: card.title,
      href: card.href,
    })),
  })
);

// Helper function to get service by slug
export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicesCatalog.find((service) => service.slug === slug);
}
