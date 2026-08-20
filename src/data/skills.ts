export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    icon: '⌨️',
    skills: ['Python', 'JavaScript', 'SQL', 'C'],
  },
  {
    id: 'ai-ml',
    name: 'AI / Machine Learning',
    icon: '🧠',
    skills: [
      'TensorFlow',
      'Scikit-learn',
      'OpenAI API',
      'Hugging Face',
      'SentenceTransformers',
      'ChromaDB',
      'AutoGen',
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: '⚙️',
    skills: ['FastAPI', 'REST APIs', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    icon: '🎨',
    skills: ['React.js', 'HTML/CSS', 'Shopify', 'Liquid'],
  },
  {
    id: 'tools',
    name: 'Tools & Testing',
    icon: '🔧',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Pytest', 'Jupyter'],
  },
];
