import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export default function ProjectModal({ project, onSelectProject, onClose }) {
  const currentIdx = project
    ? FEATURED_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;

  const goPrev = () => {
    if (currentIdx < 0 || !onSelectProject) return;
    const prev = (currentIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    onSelectProject(FEATURED_PROJECTS[prev]);
  };

  const goNext = () => {
    if (currentIdx < 0 || !onSelectProject) return;
    const next = (currentIdx + 1) % FEATURED_PROJECTS.length;
    onSelectProject(FEATURED_PROJECTS[next]);
  };

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        const idx = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
        if (idx >= 0 && onSelectProject) {
          onSelectProject(
            FEATURED_PROJECTS[(idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length]
          );
        }
      }
      if (e.key === 'ArrowRight') {
        const idx = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
        if (idx >= 0 && onSelectProject) {
          onSelectProject(FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <div className="modal-root" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={onClose}
          />

          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.2 }}
            className="modal-sheet project-modal-sheet"
          >
            <div className="modal-header">
              <div>
                <div className="modal-eyebrow-row">
                  <span className="project-category">{project.category}</span>
                  <span className={`project-metric-pill pill-${project.accent}`}>
                    {project.badge}
                  </span>
                  {currentIdx >= 0 && (
                    <span className="modal-deck-counter">
                      {currentIdx + 1} / {FEATURED_PROJECTS.length}
                    </span>
                  )}
                </div>
                <h3 id="project-modal-title" className="modal-title">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-lead">{project.summary}</p>

              {/* Verified Benchmarks */}
              <div className="modal-metrics-grid">
                {project.metrics.map((m) => (
                  <div key={m.label} className="modal-metric-box">
                    <span>{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                ))}
              </div>

              {/* Engineering Context */}
              <div className="modal-section">
                <h4>
                  <Layers size={14} />
                  <span>Problem &amp; Engineering Motivation</span>
                </h4>
                <p>{project.problem}</p>
              </div>

              {/* Architecture Steps */}
              <div className="modal-section">
                <h4>
                  <CheckCircle2 size={14} />
                  <span>System Architecture &amp; Implementation</span>
                </h4>
                <ul className="modal-arch-list">
                  {project.architecture.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="modal-section">
                <h4>Technologies Used</h4>
                <div className="tag-list">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer modal-footer-split">
              <div className="modal-footer-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-sm"
                >
                  <span>View GitHub Repo</span>
                  <ArrowUpRight size={15} />
                </a>

                {project.huggingface && (
                  <a
                    href={project.huggingface}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-sm"
                  >
                    <span>Hugging Face Weights</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}

                {project.secondaryLinks &&
                  project.secondaryLinks.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost-sm"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
              </div>

              {onSelectProject && (
                <div className="modal-deck-nav" aria-label="Navigate projects">
                  <button
                    type="button"
                    className="btn-ghost-sm"
                    onClick={goPrev}
                    title="Previous project (←)"
                  >
                    <ArrowLeft size={14} />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost-sm"
                    onClick={goNext}
                    title="Next project (→)"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
