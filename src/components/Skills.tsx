import { motion } from 'framer-motion';
import { SectionReveal } from './SectionReveal';
import { skillCategories } from '../data/skills';

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionReveal>
          <span className="section-label">Skills</span>
          <h2 className="section-heading">
            Technologies & <em>Tools</em>
          </h2>
        </SectionReveal>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: catIndex * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <div className="skill-category-header">
                <span className="skill-category-icon">{category.icon}</span>
                <h3>{category.name}</h3>
              </div>

              <div className="skill-chips">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="skill-chip"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: catIndex * 0.1 + skillIndex * 0.05,
                    }}
                    whileHover={{
                      scale: 1.08,
                      y: -2,
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
