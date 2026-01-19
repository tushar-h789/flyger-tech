import { StaticImageData } from "next/image";
import teamMember1Image from "@/public/images/team-members/web-developer-01.avif";
import teamMember2Image from "@/public/images/team-members/web-developer-02.jpg";
import teamMember3Image from "@/public/images/team-members/web-developer-03.jpg";
import teamMember4Image from "@/public/images/team-members/web-developer-04.jpg";

export interface TeamMember {
  name: string;
  designation: string;
  image: StaticImageData | string;
  socials?: {
    linkedin?: string;
    dribbble?: string;
    behance?: string;
    website?: string;
  };
}

export interface TeamDepartment {
  title: string;
  members: TeamMember[];
}

export const teamDepartments: TeamDepartment[] = [
  {
    title: "Founders & Executive Leadership",
    members: [
      {
        name: "Nasir Uddin",
        designation: "Founder & Chief Executive Officer (CEO)",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
          website: "https://example.com",
        },
      },
      {
        name: "Fahad Ibn Sayeed",
        designation: "Founder & Chief Operating Officer (COO)",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Rasel Ahmed",
        designation: "Founder, Musemind Europe, Chief Design Officer (CDO)",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
    ],
  },
  {
    title: "Operations & Strategy",
    members: [
      {
        name: "Fozley Rabbi",
        designation: "Head of Project Operations",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Taman Ghosh",
        designation: "Manager, Accounts & Finance",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Nazia Anjum",
        designation: "Manager, People & Culture",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Al Hossain Imam",
        designation: "Director of Design, Creative",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Shafayat Khan",
        designation: "Director of Design, Product",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Maksud Alam",
        designation: "Director of Innovation R&D",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Afsar Hossen Shuvo",
        designation: "Director of UX Strategy",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Nur Fuad",
        designation: "Principal Developer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Istluk Ayon",
        designation: "Senior Business Analyst",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
  {
    title: "Sales, Partnerships & Growth",
    members: [
      {
        name: "John Doe",
        designation: "Head of Sales",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Jane Smith",
        designation: "Partnership Manager",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Mike Johnson",
        designation: "Growth Strategist",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Sarah Williams",
        designation: "Business Development Lead",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
  {
    title: "Web Development Team",
    members: [
      {
        name: "Ahmed Rahman",
        designation: "Senior Full Stack Developer",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
          website: "https://example.com",
        },
      },
      {
        name: "Fatima Khan",
        designation: "Frontend Developer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Karim Hassan",
        designation: "Backend Developer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Sadia Islam",
        designation: "React Developer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Rashid Ali",
        designation: "Node.js Developer",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Ayesha Malik",
        designation: "Next.js Developer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
  {
    title: "Graphics Design Team",
    members: [
      {
        name: "Zara Ahmed",
        designation: "Senior Graphic Designer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
          behance: "https://behance.net",
        },
      },
      {
        name: "Omar Faruk",
        designation: "Creative Designer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Layla Chowdhury",
        designation: "Visual Designer",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
      {
        name: "Hassan Mahmud",
        designation: "Illustrator & Graphic Designer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Nadia Rahman",
        designation: "Print & Digital Designer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
    ],
  },
  {
    title: "DevOps Team",
    members: [
      {
        name: "Tariq Islam",
        designation: "Senior DevOps Engineer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          website: "https://example.com",
        },
      },
      {
        name: "Mehreen Ali",
        designation: "Cloud Infrastructure Architect",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Bilal Hossain",
        designation: "Site Reliability Engineer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Samira Akter",
        designation: "DevOps Specialist",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
  {
    title: "Mobile App Development Team",
    members: [
      {
        name: "Rifat Hasan",
        designation: "Senior Mobile App Developer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          website: "https://example.com",
        },
      },
      {
        name: "Tasnim Begum",
        designation: "iOS Developer",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Shahriar Kabir",
        designation: "Android Developer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Nusrat Jahan",
        designation: "React Native Developer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Arif Uddin",
        designation: "Flutter Developer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Farhana Yasmin",
        designation: "Mobile App Architect",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
  {
    title: "UI UX Team",
    members: [
      {
        name: "Ishrat Jahan",
        designation: "Senior UI/UX Designer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
          behance: "https://behance.net",
        },
      },
      {
        name: "Rakib Hasan",
        designation: "UX Designer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Sumaiya Akter",
        designation: "UI Designer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
      {
        name: "Mahmudul Haque",
        designation: "UX Researcher",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
        },
      },
      {
        name: "Fariha Rahman",
        designation: "Product Designer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Sakib Ahmed",
        designation: "Interaction Designer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
    ],
  },
  {
    title: "Branding Team",
    members: [
      {
        name: "Tahmina Khatun",
        designation: "Brand Strategist",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          website: "https://example.com",
        },
      },
      {
        name: "Asif Iqbal",
        designation: "Creative Director",
        image: teamMember1Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Rumana Islam",
        designation: "Brand Designer",
        image: teamMember2Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
      {
        name: "Kamrul Hasan",
        designation: "Brand Identity Designer",
        image: teamMember3Image,
        socials: {
          linkedin: "https://linkedin.com",
          dribbble: "https://dribbble.com",
        },
      },
      {
        name: "Sharmin Akter",
        designation: "Visual Brand Designer",
        image: teamMember4Image,
        socials: {
          linkedin: "https://linkedin.com",
          behance: "https://behance.net",
        },
      },
    ],
  },
];
