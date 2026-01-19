export interface JobOpening {
  id: string;
  slug: string;
  category: string;
  title: string;
  location: string;
  type: string;
  salary?: string;
  description?: string;
  whatWeLookFor?: string;
  coreResponsibilities?: string[];
  coreRequirements?: string[];
  qualifications?: string[];
  benefits?: string[];
}

export const jobOpenings: JobOpening[] = [
  {
    id: "1",
    slug: "ui-ux-designer",
    category: "Product Design",
    title: "UI/UX Designer",
    location: "On-site",
    type: "Full Time",
    salary: "Negotiable",
    description:
      "We are looking for a talented UI/UX Designer who is passionate about creating intuitive and beautiful user experiences. You will work closely with our design and development teams to create innovative digital products.",
    whatWeLookFor:
      "Do you believe great design is about solving problems and creating meaningful experiences? We are looking for a UI/UX Designer who can translate user needs into elegant, functional designs. At Flyger Tech, we value creativity, attention to detail, and a user-centric approach.",
    coreResponsibilities: [
      "Create user-centered designs for web and mobile applications",
      "Conduct user research and usability testing",
      "Develop wireframes, prototypes, and high-fidelity designs",
      "Collaborate with developers to ensure design implementation",
      "Create and maintain design systems and style guides",
      "Present design concepts and rationale to stakeholders",
    ],
    coreRequirements: [
      "1-3 years of experience in UI/UX design",
      "Proficiency in Figma, Adobe XD, or similar design tools",
      "Strong portfolio showcasing UI/UX projects",
      "Understanding of user research and usability principles",
      "Excellent communication and presentation skills",
      "Ability to work in a fast-paced, collaborative environment",
    ],
    qualifications: [
      "Bachelor's degree in Design or related field",
      "Experience with responsive design principles",
      "Knowledge of HTML/CSS is a plus",
      "Strong visual design skills",
      "Ability to manage multiple projects simultaneously",
    ],
    benefits: [
      "Salary: Negotiable",
      "Two weekly holidays",
      "Fully subsidized lunch and snack facilities",
      "Yearly salary review",
      "Two festival bonuses",
      "Professional development opportunities",
      "Creative, collaborative work environment",
      "Health insurance after 1 year",
    ],
  },
  {
    id: "2",
    slug: "digital-marketing",
    category: "Marketing",
    title: "Digital Marketing",
    location: "On-site",
    type: "Full Time",
    salary: "Negotiable",
    description:
      "Join our marketing team and help drive growth through innovative digital marketing strategies. You will be responsible for developing and executing marketing campaigns across various digital channels.",
    whatWeLookFor:
      "Are you passionate about digital marketing and data-driven strategies? We are looking for a Digital Marketing Specialist who can create compelling campaigns and drive measurable results. At Flyger Tech, we value creativity, analytical thinking, and a results-oriented mindset.",
    coreResponsibilities: [
      "Develop and execute digital marketing campaigns",
      "Manage social media accounts and content creation",
      "Analyze marketing metrics and optimize campaigns",
      "Create engaging content for various platforms",
      "Collaborate with design and development teams",
      "Stay updated with digital marketing trends",
    ],
    coreRequirements: [
      "1-3 years of experience in digital marketing",
      "Proficiency in Google Analytics, Facebook Ads, and other marketing tools",
      "Strong understanding of SEO and SEM",
      "Excellent written and verbal communication skills",
      "Creative thinking and problem-solving abilities",
      "Experience with content management systems",
    ],
    qualifications: [
      "Bachelor's degree in Marketing or related field",
      "Certifications in Google Ads, Facebook Blueprint, etc.",
      "Experience with email marketing platforms",
      "Knowledge of graphic design tools is a plus",
      "Strong analytical and reporting skills",
    ],
    benefits: [
      "Salary: Negotiable",
      "Two weekly holidays",
      "Fully subsidized lunch and snack facilities",
      "Yearly salary review",
      "Two festival bonuses",
      "Professional development opportunities",
      "Creative, collaborative work environment",
      "Health insurance after 1 year",
    ],
  },
  {
    id: "3",
    slug: "video-editing",
    category: "Creative",
    title: "Video Editing",
    location: "On-site",
    type: "Full Time",
    salary: "Negotiable",
    description:
      "We are seeking a creative Video Editor to join our team. You will be responsible for editing video content for various projects including marketing videos, product demos, and social media content.",
    whatWeLookFor:
      "Do you have a passion for storytelling through video? We are looking for a Video Editor who can bring creative vision to life through compelling video content. At Flyger Tech, we value creativity, technical expertise, and attention to detail.",
    coreResponsibilities: [
      "Edit video content for various platforms and purposes",
      "Create engaging video content for social media",
      "Collaborate with creative team on video concepts",
      "Color correction and audio mixing",
      "Manage video assets and maintain organized file structure",
      "Stay updated with video editing trends and techniques",
    ],
    coreRequirements: [
      "1-3 years of experience in video editing",
      "Proficiency in Adobe Premiere Pro, After Effects, and Final Cut Pro",
      "Strong portfolio showcasing video editing projects",
      "Understanding of video formats and codecs",
      "Creative storytelling abilities",
      "Ability to work under tight deadlines",
    ],
    qualifications: [
      "Bachelor's degree in Film, Media, or related field",
      "Experience with motion graphics and animation",
      "Knowledge of color grading techniques",
      "Strong attention to detail",
      "Ability to work independently and in a team",
    ],
    benefits: [
      "Salary: Negotiable",
      "Two weekly holidays",
      "Fully subsidized lunch and snack facilities",
      "Yearly salary review",
      "Two festival bonuses",
      "Professional development opportunities",
      "Creative, collaborative work environment",
      "Health insurance after 1 year",
    ],
  },
  {
    id: "4",
    slug: "frontend-developer-nextjs",
    category: "Development",
    title: "Frontend Developer with Next.js",
    location: "On-site",
    type: "Full Time",
    salary: "Negotiable",
    description:
      "Join our development team and build cutting-edge web applications using Next.js and modern frontend technologies. You will work on exciting projects and help shape the future of web development.",
    whatWeLookFor:
      "Are you passionate about building beautiful, performant web applications? We are looking for a Frontend Developer with Next.js experience who can create exceptional user experiences. At Flyger Tech, we value clean code, best practices, and continuous learning.",
    coreResponsibilities: [
      "Develop responsive web applications using Next.js",
      "Write clean, maintainable, and efficient code",
      "Collaborate with designers and backend developers",
      "Optimize applications for performance and SEO",
      "Implement responsive designs and ensure cross-browser compatibility",
      "Participate in code reviews and team discussions",
    ],
    coreRequirements: [
      "1-3 years of experience in frontend development",
      "Strong proficiency in Next.js and React",
      "Experience with TypeScript",
      "Understanding of RESTful APIs and GraphQL",
      "Knowledge of modern CSS frameworks (Tailwind CSS)",
      "Familiarity with Git version control",
    ],
    qualifications: [
      "Bachelor's degree in Computer Science or related field",
      "Experience with state management libraries (Redux, Zustand)",
      "Knowledge of testing frameworks (Jest, React Testing Library)",
      "Understanding of web performance optimization",
      "Strong problem-solving and debugging skills",
    ],
    benefits: [
      "Salary: Negotiable",
      "Two weekly holidays",
      "Fully subsidized lunch and snack facilities",
      "Yearly salary review",
      "Two festival bonuses",
      "Professional development opportunities",
      "Creative, collaborative work environment",
      "Health insurance after 1 year",
    ],
  },
];

// Helper function to get job by slug
export function getJobBySlug(slug: string): JobOpening | undefined {
  return jobOpenings.find((job) => job.slug === slug);
}

// Get all job slugs for static generation
export function getAllJobSlugs(): string[] {
  return jobOpenings.map((job) => job.slug);
}
