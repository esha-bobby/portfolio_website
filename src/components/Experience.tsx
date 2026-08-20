import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionReveal } from './SectionReveal';
import { experiences } from '../data/experience';
import { Briefcase } from 'lucide-react';

export function Experience() {
  const timelineRef = useRef(null);
  const isInView = useInView(timelineRef, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionReveal>
          <span className="section-label">Experience</span>
          <h2 className="section-heading">
            Where I've <em>Worked</em>
          </h2>
        </SectionReveal>

        <div className="timeline" ref={timelineRef}>
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="timeline-entry"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.3 + i * 0.25,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <div className="timeline-dot">
                <Briefcase size={14} />
              </div>

              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3>{exp.company}</h3>
                    <span className="timeline-role">{exp.role}</span>
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>

                <ul className="timeline-bullets">
                  {exp.description.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>

                <div className="timeline-tech">
                  {exp.tech.map((t) => (
                    <span key={t} className="tech-tag tech-tag-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
