import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE, RESEARCH_INTERESTS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              <Briefcase size={14} />
              <span>EXPERIENCE, LEADERSHIP & EDUCATION</span>
            </span>
            <h2 className="section-heading">Industry Delivery, Research Leadership & Academic Foundation</h2>
          </div>
        </div>

        <div className="exp-layout-grid">
          {/* Left Column: Experience Timeline */}
          <div className="timeline-column">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`timeline-card timeline-${item.accent}`}
              >
                <div className="timeline-top">
                  <span className={`exp-type-badge badge-${item.accent}`}>{item.type}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <h3>{item.role}</h3>
                <div className="timeline-org">
                  <strong>{item.org}</strong>
                  {item.location && <span>· {item.location}</span>}
                </div>
                <ul className="timeline-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          {/* Right Column: Education + Research Interests */}
          <div className="edu-side-column">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="side-card"
            >
              <div className="side-card-head">
                <GraduationCap size={18} className="meta-icon-cyan" />
                <h3>Education</h3>
              </div>

              <div className="edu-list">
                {EDUCATION.map((ed) => (
                  <div key={ed.degree} className="edu-item">
                    <div className="edu-item-top">
                      <strong>{ed.school}</strong>
                      <span>{ed.period}</span>
                    </div>
                    <div className="edu-degree">{ed.degree}</div>
                    <p>{ed.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="side-card"
            >
              <div className="side-card-head">
                <Compass size={18} className="meta-icon-amber" />
                <h3>Research Interests</h3>
              </div>

              <div className="interests-list">
                {RESEARCH_INTERESTS.map((interest) => (
                  <div key={interest} className="interest-row">
                    <span className="interest-dot" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
