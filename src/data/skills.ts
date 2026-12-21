import type { Skill } from "@/types";

// Skills and years are taken from the resume timeline (hands-on since 2021).
// `level` is a self-assessed proficiency - adjust it as you see fit.
export const skills: Skill[] = [
  { name: "React.js", category: "Frontend", description: "Hooks, state management and component-driven interfaces.", level: 92, years: 5, color: "#61dafb", icon: "react" },
  { name: "Next.js", category: "Frontend", description: "SSR, SSG, ISR and App Router applications built for speed.", level: 92, years: 4, color: "#e8edf7", icon: "next" },
  { name: "React Native", category: "Frontend", description: "Cross-platform mobile experiences built with React.", level: 75, years: null, color: "#61dafb", icon: "react" },
  { name: "JavaScript", category: "Frontend", description: "Modern, maintainable web application logic.", level: 93, years: 5, color: "#f7df1e", icon: "javascript" },
  { name: "TypeScript", category: "Frontend", description: "Type-safe, scalable front-end and back-end code.", level: 88, years: 2, color: "#3178c6", icon: "typescript" },
  { name: "HTML5", category: "Frontend", description: "Semantic and accessible document structure.", level: 95, years: 5, color: "#e34f26", icon: "html" },
  { name: "CSS3", category: "Frontend", description: "Responsive, fluid and expressive interfaces.", level: 92, years: 5, color: "#2965f1", icon: "css" },
  { name: "Redux Toolkit", category: "Frontend", description: "Predictable global state shared across the whole app.", level: 86, years: 4, color: "#a46cff", icon: "redux" },
  { name: "Node.js", category: "Backend", description: "Scalable server-side JavaScript and microservices.", level: 88, years: 5, color: "#68a063", icon: "node" },
  { name: "Express.js", category: "Backend", description: "Flexible REST API and middleware architecture.", level: 87, years: 5, color: "#a6a8b1", icon: "express" },
  { name: "REST APIs", category: "Backend", description: "Reliable API design, integration and error handling.", level: 90, years: 5, color: "#7c83fd", icon: "api" },
  { name: "Sanity CMS", category: "Backend", description: "Dynamic, scalable content management for multiple projects.", level: 78, years: 2, color: "#f2603c", icon: "sanity" },
  { name: "MongoDB", category: "Database", description: "Flexible document data modeling.", level: 86, years: 5, color: "#47a248", icon: "mongodb" },
  { name: "PostgreSQL", category: "Database", description: "Relational data, queries and administration.", level: 78, years: 2, color: "#5b9bd5", icon: "postgresql" },
  { name: "MySQL", category: "Database", description: "Relational data and query optimization.", level: 80, years: 2, color: "#4479a1", icon: "mysql" },
  { name: "Redis", category: "Database", description: "Fast caching and in-memory data structures.", level: 76, years: 2, color: "#dc382d", icon: "redis" },
  { name: "Jest", category: "Other", description: "Test-driven development with comprehensive unit tests.", level: 85, years: 2, color: "#e8505b", icon: "jest" },
  { name: "Git", category: "Other", description: "Reliable version control and GitHub collaboration.", level: 92, years: 5, color: "#f05032", icon: "git" },
  { name: "Docker", category: "Other", description: "Portable, containerized deployments.", level: 76, years: 1, color: "#2496ed", icon: "docker" },
  { name: "AWS", category: "Other", description: "Cloud infrastructure, scalability and security.", level: 72, years: 2, color: "#ff9900", icon: "aws" },
  { name: "GCP", category: "Other", description: "Google Cloud hosting and infrastructure automation with Pulumi.", level: 74, years: 1, color: "#4c8bf5", icon: "gcp" },
  { name: "CI/CD", category: "Other", description: "Automated pipelines with GitHub Actions and Jenkins.", level: 78, years: 2, color: "#2dd4bf", icon: "cicd" },
  { name: "AI Integration", category: "AI", description: "Product features powered by AI systems.", level: 84, years: null, color: "#b66cff", icon: "ai" },
  { name: "AI Chatbots", category: "AI", description: "Context-aware conversational experiences.", level: 80, years: null, color: "#43e7ff", icon: "chat" },
  { name: "LLM APIs", category: "AI", description: "Secure and practical language model integration.", level: 83, years: null, color: "#6d5dfc", icon: "llm" },
  { name: "AI Agent Development", category: "AI", description: "Tool-using, goal-oriented intelligent workflows.", level: 78, years: null, color: "#ea88ff", icon: "agent" },
  { name: "Automation Workflows", category: "AI", description: "Reliable business process automation.", level: 82, years: null, color: "#00d4aa", icon: "automation" },
];
