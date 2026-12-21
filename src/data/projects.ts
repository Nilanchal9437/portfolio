import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Six Flags – Scalable Web Application",
    description: "A MERN-based web platform for Six Flags and Cedar Fair, built to handle high traffic and heavy user interaction with Node.js microservices, CI/CD and GCP hosting.",
    technologies: ["React.js", "Node.js", "Docker", "GCP", "CI/CD"],
    accent: "#62a7ff",
  },
  {
    title: "Agorae",
    description: "Complete management software for educational institutes. I built the inventory-management micro-frontend and the full admin panel with Next.js 14 and the App Router.",
    technologies: ["Next.js", "Redux Toolkit", "REST APIs", "JavaScript"],
    liveUrl: "https://agorae.app",
    accent: "#9a78ff",
  },
  {
    title: "Jobs in Education",
    description: "A premier platform for the latest teaching jobs and vacancies in India, giving job seekers and educational institutions a tailored recruitment experience.",
    technologies: ["Next.js", "React.js", "REST APIs", "JavaScript"],
    liveUrl: "https://jobsineducation.net",
    accent: "#43e7ff",
  },
  {
    title: "ImGrows",
    description: "An ESG assessment and sustainability reporting tool. I built a Node.js micro-service that generates Excel reports and the authenticated React and Redux front-end.",
    technologies: ["React.js", "Redux Toolkit", "Node.js", "Express.js"],
    accent: "#4ade80",
  },
  {
    title: "DrSignet",
    description: "One app for all medical needs: book doctors, schedule diagnostic tests and order medicines from a single application.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    accent: "#f472b6",
  },
  {
    title: "Nextstacks",
    description: "An e-learning and upskilling platform offering online training and mentorship to advance programming skills and prepare for a technology career.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    accent: "#fbbf24",
  },
];
