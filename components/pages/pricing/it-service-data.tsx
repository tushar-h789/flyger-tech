export interface ServiceData {
    id: number;
    title: string;
    modules: string[];
    price: string;
}

export const itServices: ServiceData[] = [
    {
        id: 1,
        title: "Web Application Development",
        modules: ["Frontend (React/Next.js)", "Backend (Node/Python)", "Database Design", "API Integration"],
        price: "Starts at $999",
    },
    {
        id: 2,
        title: "Mobile App Development",
        modules: ["iOS & Android (Flutter/React Native)", "UI/UX Implementation", "App Store Deployment"],
        price: "Starts at $1,499",
    },
    {
        id: 3,
        title: "UI/UX Design",
        modules: ["User Research", "Wireframing & Prototyping", "High-Fidelity Design", "Design System"],
        price: "Starts at $499",
    },
    {
        id: 4,
        title: "DevOps & Cloud",
        modules: ["CI/CD Pipelines", "AWS/Azure/GCP Setup", "Containerization (Docker/K8s)", "Security Audits"],
        price: "Starts at $799",
    },
    {
        id: 5,
        title: "Quality Assurance (QA)",
        modules: ["Manual Testing", "Automated Testing", "Performance Testing", "Bug Reporting"],
        price: "Starts at $399",
    },
];

