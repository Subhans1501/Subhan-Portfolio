import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE, RESEARCH_INTERESTS } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const ACCENT_GLOW = {
  violet: 'rgba(167, 139, 250, 0.14)',
  cyan: 'rgba(56, 189, 248, 0.14)',
  amber: 'rgba(245, 158, 11, 0.14)',
  emerald: 'rgba(16, 185, 129, 0.14)',
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              <Briefcase size={14} />
              <span>EXPERIENCE, TEACHING &amp; EDUCATION</span>
            </span>
            <h2 className="section-heading">Industry Delivery, Teaching, Research &amp; Academic Foundation</h2>
          </div>
        </div>

        <div className="exp-layout-grid">
          {/* Left Column: Connected Visual Timeline Rail */}
          <div className="timeline-column timeline-rail">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="timeline-entry"
              >
                <span className={`timeline-node-dot dot-${item.accent}`} aria-hidden="true" />
                <SpotlightCard
                  as="article"
                  spotlightColor={ACCENT_GLOW[item.accent] || ACCENT_GLOW.cyan}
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
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Education + Research Interests */}
          <div className="edu-side-column">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <SpotlightCard className="side-card" spotlightColor="rgba(56, 189, 248, 0.12)">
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
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <SpotlightCard className="side-card" spotlightColor="rgba(245, 158, 11, 0.12)">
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
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
