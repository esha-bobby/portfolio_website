export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  year: string;
  description: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: 'litmus7-2026',
    company: 'Litmus7',
    role: 'Backend & Microservices Intern',
    period: 'Apr 2026 – May 2026',
    year: '2026',
    description: [
      'Developed 10 REST APIs using FastAPI and PostgreSQL for a habit-tracking application, following team coding standards for user management, habit logging, streak computation, and productivity analytics.',
      'Designed a normalised PostgreSQL database with validation, business rules, and exception handling while collaborating with team members to refine requirements.',
      'Wrote unit tests using pytest and validated APIs using Postman across functional and edge-case scenarios.',
    ],
    tech: ['FastAPI', 'PostgreSQL', 'REST APIs', 'Pytest', 'Postman', 'Git'],
  },
  {
    id: 'litmus7-2025',
    company: 'Litmus7',
    role: 'Backend & Microservices Intern',
    period: 'Apr 2025 – May 2025',
    year: '2025',
    description: [
      'Built Python data pipelines to generate synthetic e-commerce datasets for AI-powered retail analytics.',
      'Implemented semantic search using SentenceTransformers and ChromaDB vector store for natural-language querying of retail data.',
      'Built AutoGen-based AI agents to automatically answer business questions and generate insights without manual SQL.',
    ],
    tech: ['Python', 'PostgreSQL', 'ChromaDB', 'SentenceTransformers', 'AutoGen', 'Docker'],
  },
];
