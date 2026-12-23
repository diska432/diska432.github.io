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
      "Developed core evaluation tooling, including agent skills and a harness, for state-of-the-art voice agents on the Applied AI FDE team, cutting manual engineering and QA effort by 60%.",
      "Architected an automated evaluation pipeline in Python for ad-hoc and scheduled runs with GCS, reducing request latency from 1 minute to 20 seconds.",
      "Built a Gemini Enterprise dashboard in HTML, CSS, and TypeScript to show evaluation telemetry for 120+ daily runs, used by 20+ engineers.",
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
      "Built a high-throughput multimodal generation engine in Go on the request path, generating 1K+ cybersecurity training assets concurrently.",
      "Designed Terraform infrastructure on AWS and Cloudflare, plus API authorization with Redis rate limiting and tenant isolation, at 99.9% gateway uptime.",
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
      "Implemented C# algorithms that render 2D drawings of 3D parts for 1M+ CAD models, cutting generation from 1 hour to 30 seconds in Inventor and SolidWorks.",
      "Measured similarity between drawings with point clouds and a dynamic graph convolutional network.",
      "Built CI/CD on GitHub Actions and AWS Lambda so end-to-end drawing tests run unattended, saving about 4 hours of engineering time a day.",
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
      "Optimized C# search so people can narrow results with finer criteria across 1,000+ pages.",
      "Implemented logistics agents in an MVC architecture to keep 200+ buyers and suppliers consistent.",
      "Built a daily email pipeline so 110+ users get updates without asking for them.",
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
      "Built a configuration manager for registration, authentication, and token reconfiguration, talking to a scanner that checks PCI-DSS 4.0, HIPAA, CCPA, and SOC 2.",
      "Built a ChatGPT-powered search across 250+ insurance and security services.",
      "Built dashboards hardened against XSS and CSRF to show threat intelligence across 1,000+ pages.",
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
      "Automated a 250GB+ move from SFTP to S3 to Google Drive with rclone and EC2, from 70 hours down to 5.",
      "Cut page load time by 35% with code-splitting and lazy loading.",
      "Wrote 50+ Jest suites and brought them to 100% coverage.",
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
      "Wrote a Python graph algorithm for shortest delivery paths on an NP-hard routing problem.",
      "Validated hundreds of addresses and rendered them on Google Maps with Django.",
    ],
  },
].sort((a, b) => a.order - b.order);
