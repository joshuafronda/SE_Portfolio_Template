import type { Project, SkillCategory, Job, Publication, NavLink } from './types';

export const PROFILE = {
  name: "DevJosh",
  title: "Senior Software Engineer",
  summary: "A passionate Senior Software Engineer with over 8 years of experience in designing, developing, and deploying scalable backend systems and full-stack web applications. My expertise lies in system architecture, distributed systems, and building robust APIs. I thrive on solving complex problems and am committed to writing clean, efficient, and maintainable code.",
  approach: "My problem-solving approach is rooted in first principles thinking. I meticulously break down complex challenges into manageable components, analyze trade-offs, and prioritize solutions that are not only technically sound but also align with business objectives. I believe in collaborative development, continuous learning, and leveraging the right tools for the job to deliver high-quality software."
};

export const PROJECTS: Project[] = [
  {
    title: "Orchestration Platform for a Distributed DB",
    description: "Led the design and implementation of a control plane to manage thousands of database instances. Features included automated provisioning, zero-downtime updates, health monitoring, and self-healing capabilities. The system reduced operational overhead by 80%.",
    tags: ["Go", "Kubernetes", "gRPC", "Prometheus", "System Design"],
    repoUrl: "https://github.com",
  },
  {
    title: "Real-time Data Processing Pipeline",
    description: "Architected and built a high-throughput data pipeline using Kafka and Flink for real-time analytics. It processes over 1 million events per second, enabling live dashboards and anomaly detection for critical business metrics.",
    tags: ["Java", "Apache Kafka", "Apache Flink", "SQL", "Data Engineering"],
    liveUrl: "https://github.com",
  },
  {
    title: "Multi-tenant SaaS E-commerce API",
    description: "Developed a secure, scalable, and resilient RESTful API for a multi-tenant e-commerce platform. Implemented features like role-based access control (RBAC), payment gateway integration, and a flexible product catalog model.",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "AWS"],
    repoUrl: "https://github.com",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Go", "Java", "Python", "TypeScript", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Spring Boot", "Node.js/Express", "React", "gRPC", "Gin"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "Cassandra"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Kubernetes", "Docker", "Terraform", "AWS", "GCP", "Jenkins", "Git"],
  },
  {
    title: "Concepts",
    skills: ["System Design", "Microservices", "Distributed Systems", "CI/CD", "Agile Methodologies"],
  }
];

export const EXPERIENCE: Job[] = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Software Engineer",
    period: "Jan 2020 - Present",
    achievements: [
      "Designed and developed a new microservices architecture, improving system scalability and reducing latency by 40%.",
      "Mentored a team of 4 junior engineers, fostering best practices in code quality and system design.",
      "Led the migration of critical services to a Kubernetes-based infrastructure, enhancing deployment velocity and reliability."
    ]
  },
  {
    company: "Innovate Co.",
    role: "Software Engineer",
    period: "Jun 2017 - Dec 2019",
    achievements: [
      "Built and maintained core backend services for a high-traffic web application, serving over 10 million users.",
      "Implemented a caching layer using Redis that decreased average API response time by 60%.",
      "Contributed to the development of an internal developer platform, streamlining the development and deployment process."
    ]
  },
    {
    company: "Digital Creations",
    role: "Junior Developer",
    period: "Jul 2015 - May 2017",
    achievements: [
      "Developed features for a client-facing content management system using Python and Django.",
      "Wrote and maintained unit and integration tests, increasing code coverage by 30%.",
      "Participated in code reviews and agile ceremonies, contributing to team collaboration and product quality."
    ]
  }
];

export const PUBLICATIONS: Publication[] = [
    {
        title: "Scaling Distributed Systems with Event Sourcing",
        link: "#",
        source: "Tech Journal, 2022"
    },
    {
        title: "Contributor to 'go-cache' library",
        link: "#",
        source: "Open Source Contribution"
    }
];

export const NAV_LINKS: NavLink[] = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" }
];