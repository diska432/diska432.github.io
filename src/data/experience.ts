import { companyLogos } from "./companyLogos";

export type Role = {
  id: string;
  rev: string;
  order: number;
  role: string;
  company: string;
  companyUrl: string;
  color?: string;
  wordmark?: "google";
  badge?: string;
  logo: string;
  logoScale?: number;
  dates: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    id: "google",
    rev: "G",
    order: -2,
    role: "Software Engineer",
    company: "Google",
    companyUrl: "https://about.google/",
    wordmark: "google" as const,
    logo: companyLogos.google,
    logoScale: 0.78,
    dates: "May 2026 – Aug 2026",
    highlights: [
      "Developed core evaluation tooling, including agent skills and a harness, for state-of-the-art voice agents on the Applied AI FDE team, cutting manual engineering and QA effort by 60%",
      "Architected an automated evaluation pipeline in Python for ad-hoc and scheduled runs with GCS, reducing request latency from 1 minute to 20 seconds",
      "Built a Gemini Enterprise dashboard in HTML, CSS, and TypeScript to show evaluation telemetry for 120+ daily runs, used by 20+ engineers",
    ],
  },
  {
    id: "cimento",
    rev: "F",
    order: -1,
    role: "Software Engineer",
    company: "Cimento AI",
    companyUrl: "https://cimento.ai/",
    color: "#F97316",
    logo: companyLogos.cimento,
    logoScale: 0.82,
    dates: "Jan 2026 – Apr 2026",
    highlights: [
      "Architected a multimodal (text/image/voice) generation engine, reducing phishing simulation setup time by 85% and supporting the concurrent generation of 1K+ training assets",
      "Engineered IaC-driven architecture via Terraform (AWS/Cloudflare) and implemented a granular RBAC framework with Redis rate-limiting to ensure tenant isolation and 99.9% platform uptime",
      "Redesigned the AI generation engine schema, migrating from unstructured BLOB storage to a row-based JSONB architecture; improved query performance by 70% and enabled granular metadata indexing",
    ],
  },
  {
    id: "draftaid",
    rev: "A",
    order: 1,
    role: "Software Engineer",
    company: "DraftAid",
    companyUrl: "https://draftaid.io/",
    color: "#2563EB",
    badge: "YC W24",
    logo: companyLogos.draftaid,
    logoScale: 0.8,
    dates: "May 2025 – Present",
    highlights: [
      "Implemented algorithms in C# for rendering 2D drawngs of 3D objects for 1M+ CAD parts to speed up drawing generation latency from 1 hour to 30 seconds for CAD software like Autodesk Inventor and Solidworks",
      "Built a RAG workflow to replace model reference of 2D fabrication drawings to speed up drawing generation by 97% via calculating similarity of drafts using their embeddings for training a custom ML model",
      "Integrated CI/CD automation pipelines for E2E testing using GitHub Actions, AWS Lambda, EC2, and S3, improving operational reliability and saving 4+ hours of engineering time daily",
    ],
  },
  {
    id: "descartes",
    rev: "B",
    order: 2,
    role: "Backend Developer",
    company: "Descartes Systems Group",
    companyUrl: "https://www.descartes.com/home",
    color: "#134169",
    logo: companyLogos.descartes,
    logoScale: 0.72,
    dates: "Sep 2024 – Dec 2024",
    highlights: [
      "Deployed a RAG-based search interface using LLMs to index 250+ services, increasing service discovery engagement by 43%",
      "Maintained backward-compatible API evolution and reliability for logistic agents using MVC architecture, ensuring consistency and low-latency operations between 200+ buyers and wholesale suppliers",
      "Built a daily email pipeline so 1500+ users to receive real-time updates and insights",
    ],
  },
  {
    id: "feroot",
    rev: "C",
    order: 3,
    role: "Full Stack Engineer",
    company: "Feroot Security",
    companyUrl: "https://www.feroot.com/",
    color: "#420BAE",
    badge: "YC W21",
    logo: companyLogos.feroot,
    logoScale: 0.84,
    dates: "Jan 2024 – Apr 2024",
    highlights: [
      "Engineered centralized configuration manager module for registration, authentication, and token reconfiguration to communicate with a scanner that assesses privacy and security compliance (PCI-DSS 4.0, HIPAA, CCPA, SOC 2)",
      "Ideated and built a ChatGPT-powered search bar to query over 250 insurance and security services to enhance service recommendations and personalization",
      "Developed UI for dashboards using Vue and TypeScript with security against XSS and CSRF attacks to visualize threat intelligence on 1K+ pages",
    ],
  },
  {
    id: "manulife",
    rev: "D",
    order: 4,
    role: "Software Engineer",
    company: "Manulife",
    companyUrl: "https://www.manulife.com/ca/en/about-us/who-we-are",
    color: "#00A758",
    logo: companyLogos.manulife,
    logoScale: 0.74,
    dates: "May 2023 – Aug 2023",
    highlights: [
      "Automated a 250GB+ move from SFTP to S3 to Google Drive with rclone and EC2, from 70 hours down to 5",
      "Wrote 50+ Jest testing suites and brought them to 100% coverage to improve code quality and maintainability",
      "Ensured cross-platform compatibility and friendly UI/UX across various devices using Tailwind CSS" ,
      "Cut page load time by 35% with code-splitting and lazy loading",
    ],
  },
  {
    id: "smartnet",
    rev: "E",
    order: 5,
    role: "Research Software Developer",
    company: "Smartnet",
    companyUrl: "https://https://smartnet.kz/en.kz/",
    color: "#61B021",
    logo: companyLogos.smartnet,
    logoScale: 0.8,
    dates: "Jun 2022 – Aug 2022",
    highlights: [
      "Devised and implemented algorithms in Python to find the shortest paths between 100s of different real-world addresses for multiple vehicles using Numpy, Scikit-learn, Pandas, and Selenium ",
      "Validated 100s of addresses and rendered them on Google Maps with Django",
      "Applied Virtualization (Oracle VM VirtualBox) to reduce operating costs and increase storage capacity by 15%",
    ],
  },
].sort((a, b) => a.order - b.order);
