import { SectionReveal } from './SectionReveal';
import { ProjectCard } from './ProjectCard';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionReveal>
          <span className="section-label">Projects</span>
          <h2 className="section-heading">
            Selected <em>Work</em>
          </h2>
          <p className="section-subtitle">
            A curated selection of projects spanning computer vision, ML forecasting,
            NLP, explainable AI, and full-stack product development.
          </p>
        </SectionReveal>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
