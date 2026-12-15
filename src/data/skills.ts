export interface Skill {
  name: string;
  level: number;
  category?: string;
}

export const defaultFrontendSkills: Skill[] = [
  {
    "name": "React / Next.js",
    "level": 90
  },
  {
    "name": "TypeScript",
    "level": 85
  },
  {
    "name": "HTML5 / CSS3",
    "level": 95
  },
  {
    "name": "Tailwind CSS",
    "level": 80
  },
  {
    "name": "MySQL",
    "level": 70
  }
];

export const defaultBackendSkills: Skill[] = [
  { "name": "Python / Django", "level": 85 },
  { "name": "Django REST Framework", "level": 82 },
  { "name": "Node.js / Express", "level": 75 },
  { "name": "PHP / JSP", "level": 65 },
  { "name": "PostgreSQL / MySQL", "level": 75 },
  { "name": "Docker / Kubernetes", "level": 70 }
];

export const defaultTools: string[] = [
  'Git', 'GitHub Actions', 'Docker', 'Kubernetes', 'VS Code', 'Postman',
  'Swagger / OpenAPI', 'Laragon', 'Apache Tomcat', 'React DevTools'
];
