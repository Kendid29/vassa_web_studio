
export type TeamMember = {
    id: string;
    name: string;
    role: string;
    bio: string;
    image: string;
    skills: string[];
    links: {
        github: string;
        linkedin: string;
        portfolio: string;
    };
};

export const teamMembers: TeamMember[] = [
    {
        id: "hadid",
        name: "Hadid Rayyan Nandana",
        role: "Founder & Fullstack Developer",
        bio: "Founder VASSA Web Studio yang berfokus pada desain dan pengembangan website, menggabungkan kreativitas visual dengan teknologi untuk menghadirkan solusi digital yang fungsional.",
        image: "/team/hadid.jpeg",
        skills: [
            "Fullstack Development",
            "Frontend Development",
            "Web Design",
        ],
        links: {
            github: "https://github.com/Kendid29",
            linkedin: "",
            portfolio: "https://hadid.my.id",
        },
    },
    {
        id: "aziz",
        name: "Muhammad Aziz Farhan Nur Rohim",
        role: "Partner & Backend Developer",
        bio: "Partner VASSA Web Studio yang berfokus pada pengembangan backend, pengelolaan database, integrasi API, dan pengujian sistem untuk membangun website yang andal dan fungsional.",
        image: "/team/aziz.webp",
        skills: [
            "Backend Development",
            "Database Management",
            "REST API",
        ],
        links: {
            github: "https://github.com/mazizfarhan6-del",
            linkedin: "",
            portfolio: "https://portfolio-aziz-six.vercel.app",
        },
    },
];
