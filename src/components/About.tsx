import { SectionReveal } from './SectionReveal';

import { GraduationCap, MapPin } from 'lucide-react';

export function About() {

  return (

    <section id="about" className="section about">

      <div className="container">

        <SectionReveal>

          <span className="section-label">About</span>

          <h2 className="section-heading">

            Building at the intersection of

            <br />

            <em>AI and Software Engineering</em>

          </h2>

        </SectionReveal>

        <div className="about-grid">

          <SectionReveal delay={0.2} className="about-text">

            <p>

              I'm Esha, a B.Tech Computer Science student specialising in AI &

              Machine Learning (Honours in Data Analytics) at Christ University, Bengaluru, graduating in 2027.

            </p>

            <p>

              I like building things that actually work, from NLP and deep learning

              systems to backend APIs, data pipelines, and full-stack applications.

              Most of my projects are between AI and software engineering,

              where the goal is to create something useful.

            </p>

            <p>

              I've worked on projects involving computer vision, stock prediction, NLP,

              data analytics, and AI-driven applications, along with hands-on experience

              building production-style APIs and working with databases.

            </p>

            <p>

              My main tools are Python, FastAPI, PostgreSQL, and the modern ML stack.

              I'm still learning, but I'm comfortable figuring things out as I go,

              working through ambiguity, being curious and getting my hands dirty with the actual problem.

            </p>

          </SectionReveal>

          <SectionReveal delay={0.3} className="about-education">

            <div className="education-card">

              <div className="education-card-header">

                <GraduationCap size={20} />

                <span>Education</span>

              </div>

              <div className="education-item">

                <h4>Christ (Deemed to be University)</h4>

                <p className="education-degree">

                  B.Tech Computer Science (AI & ML)

                </p>

                <p className="education-detail">

                  Specialisation in AI & ML · Honours in Data Analytics

                </p>

                <div className="education-meta">

                  <span><MapPin size={14} /> Bengaluru, India</span>

                  <span>June 2023 – May 2027</span>

                </div>

                <div className="education-cgpa">

                  CGPA: <strong>8.2</strong>/10

                </div>

              </div>

              <div className="education-divider" />

              <div className="education-item">

                <h4>Rajagiri Christu Jayanthi Public School</h4>

                <div className="education-meta">

                  <span><MapPin size={14} /> Kerala, India</span>

                </div>

                <div className="education-scores">

                  <span>Class XII: <strong>84.4%</strong></span>

                  <span>Class X: <strong>92.3%</strong></span>

                </div>

              </div>

            </div>

          </SectionReveal>

        </div>

      </div>

    </section>

  );

}