const base = import.meta.env.BASE_URL;
const withSlash = base.endsWith('/') ? base : `${base}/`;

export const site = {
  name: 'Iskander Dauletov',
  role: 'Software Engineer',
  email: 'idauleto@uwaterloo.ca',
  description:
    'Software engineer. Most recently at Google on voice-agent evaluation, after Cimento AI and DraftAid. University of Waterloo CS, seeking full-time roles for 2027.',
  url: 'https://diska432.github.io/portfolio/',
  availability: 'Seeking full-time roles for 2027',
  resume: `${withSlash}Resume.pdf`,
  ogImage: `${withSlash}og.png`,
  education: {
    school: 'University of Waterloo',
    credential: 'Bachelor of Computer Science',
    years: '2022–2027',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/iskander-dauletov/',
    github: 'https://github.com/diska432',
    draftaid: 'https://draftaid.io/',
  },
  now: ['Climbing', 'The gym'],
  materials: [
    {
      group: 'Languages',
      items: ['Python', 'C', 'C++', 'C#', 'TypeScript', 'JavaScript', 'Java', 'Rust', 'SQL'],
    },
    {
      group: 'Stack',
      items: ['.NET', 'Node.js', 'React', 'AWS', 'Docker', 'PostgreSQL', 'Redis', 'Jest'],
    },
    {
      group: 'Focus',
      items: ['Full-stack', 'Testing', 'ETL', 'Relational data'],
    },
  ],
} as const;

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.links.linkedin, site.links.github],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: site.education.school,
  },
  worksFor: {
    '@type': 'Organization',
    name: 'DraftAid',
  },
};
