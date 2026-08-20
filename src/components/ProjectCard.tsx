import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Generate abstract pattern for card visual
  const renderPattern = () => {
    switch (project.pattern) {
      case 'radial':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            {[...Array(6)].map((_, i) => (
              <circle
                key={i}
                cx={`${50 + (i % 3) * 15 - 15}%`}
                cy={`${40 + Math.floor(i / 3) * 25}%`}
                r={12 + i * 4}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
                fill="none"
              />
            ))}
            <circle cx="50%" cy="50%" r="6" fill="rgba(255,255,255,0.15)" />
          </svg>
        );
      case 'lines':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            {[...Array(8)].map((_, i) => (
              <line
                key={i}
                x1={`${10 + i * 12}%`}
                y1="80%"
                x2={`${20 + i * 12}%`}
                y2={`${20 + Math.sin(i) * 15}%`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        );
      case 'dots':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            {[...Array(20)].map((_, i) => (
              <circle
                key={i}
                cx={`${15 + (i % 5) * 18}%`}
                cy={`${20 + Math.floor(i / 5) * 18}%`}
                r="2.5"
                fill="rgba(255,255,255,0.1)"
              />
            ))}
          </svg>
        );
      case 'grid':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            {[...Array(5)].map((_, i) => (
              <g key={i}>
                <line
                  x1={`${20 + i * 15}%`}
                  y1="15%"
                  x2={`${20 + i * 15}%`}
                  y2="85%"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <line
                  x1="15%"
                  y1={`${20 + i * 15}%`}
                  x2="85%"
                  y2={`${20 + i * 15}%`}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
              </g>
            ))}
          </svg>
        );
      case 'organic':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            <path
              d="M20,80 Q35,20 50,50 T80,30"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M10,60 Q40,10 70,40 T95,25"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="50" cy="45" r="4" fill="rgba(255,255,255,0.1)" />
          </svg>
        );
      case 'waves':
        return (
          <svg width="100%" height="100%" className="project-pattern">
            {[...Array(4)].map((_, i) => (
              <path
                key={i}
                d={`M0,${40 + i * 12} Q25,${30 + i * 12} 50,${40 + i * 12} T100,${40 + i * 12}`}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
                fill="none"
              />
            ))}
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className="project-card"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      <div className="project-card-visual" style={{ background: project.gradient }}>
        {renderPattern()}
        <div className="project-card-icon">{project.icon}</div>
        <span className="project-card-category">{project.category}</span>
        {project.status !== 'Completed' && (
          <span className="project-card-status">{project.status}</span>
        )}
      </div>

      <div className="project-card-content">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>

        <div className="project-card-details">
          <p>{project.details}</p>
        </div>

        <div className="project-card-tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
