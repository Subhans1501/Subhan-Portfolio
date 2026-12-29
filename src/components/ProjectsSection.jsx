import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  GITHUB_ARCHIVE,
  PROFILE,
  PROJECT_CATEGORIES,
} from '../data/portfolioData';

const ARCHIVE_DOMAINS = [
  'All',
  'LLMs & Agents',
  'Vision & Medical',
  'Generative & NLP',
  'Robotics & MLOps',
  'Systems & Web',
  'Classical ML & AI',
];

export default function ProjectsSection({ onSelectProject, liveStats }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAllFeatured, setShowAllFeatured] = useState(false);

  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveQuery, setArchiveQuery] = useState('');
  const [archiveDomain, setArchiveDomain] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return showAllFeatured
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((p) => p.featured);
    }
    return FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, showAllFeatured]);

  const categoryCounts = useMemo(() => {
    const counts = { All: FEATURED_PROJECTS.length };
    PROJECT_CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = FEATURED_PROJECTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredArchive = useMemo(() => {
    const q = archiveQuery.trim().toLowerCase();
    return GITHUB_ARCHIVE.filter((repo) => {
      const matchDomain = archiveDomain === 'All' || repo.domain === archiveDomain;
      const matchQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.desc.toLowerCase().includes(q) ||
        repo.lang.toLowerCase().includes(q);
      return matchDomain && matchQuery;
    });
  }, [archiveQuery, archiveDomain]);

  const totalRepos = liveStats?.githubRepoCount || 62;

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              <Code2 size={14} />
              <span>SELECTED AI, LLM, VISION & SYSTEMS ENGINEERING</span>
            </span>
            <h2 className="section-heading">Production Systems & First-Principles Builds</h2>
            <p className="section-desc">
              From pure-PyTorch RLHF and offline quantized Llama-3 agents to clinical radiograph
              fusion, closed-loop Sim2Real robotics, AWS MLOps pipelines, and bare-metal C/x86
              systems. Click any project for an architecture & benchmark breakdown.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                <span>{cat}</span>
                <span className="filter-count">{categoryCounts[cat]}</span>
              </button>
            );
          })}
        </div>

        {/* Flagship Case Study Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
              className={`project-card card-accent-${project.accent}`}
              onClick={() => onSelectProject(project)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
            >
              <div className="project-card-top">
                <span className="project-category">{project.category}</span>
                <span className={`project-metric-pill pill-${project.accent}`}>
                  {project.badge}
                </span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <div className="project-stack-list">
                {project.stack.slice(0, 5).map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-card-footer">
                <span className="deep-dive-link">
                  <Sparkles size={13} />
                  <span>Inspect Architecture</span>
                </span>

                <div
                  className="project-ext-links"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.huggingface && (
                    <a
                      href={project.huggingface}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip ext-chip-hf"
                      title="Open Hugging Face Release"
                    >
                      HF
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ext-chip"
                    title="Open GitHub Repository"
                  >
                    GitHub
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Expand Remaining Featured Projects (when viewing All) */}
        {selectedCategory === 'All' && FEATURED_PROJECTS.length > 9 && (
          <div className="section-center-action">
            <button
              type="button"
              className="btn-outline"
              onClick={() => setShowAllFeatured((prev) => !prev)}
            >
              {showAllFeatured ? (
                <>
                  <ChevronUp size={16} />
                  <span>Show Top 9 Highlights</span>
                </>
              ) : (
                <>
                  <ChevronDown size={16} />
                  <span>Show All {FEATURED_PROJECTS.length} Flagship Projects</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Complete Open-Source GitHub Archive Explorer */}
        <div className="archive-panel">
          <div className="archive-header">
            <div className="archive-header-copy">
              <div className="archive-title-row">
                <FolderGit2 size={18} className="meta-icon-cyan" />
                <h3>Complete Open-Source Repository Index</h3>
                <span className="archive-count-badge">{totalRepos}+ Public Repos</span>
              </div>
              <p>
                Explore the full breadth across LLMs, computer vision, classical ML, MLOps, parallel
                computing, C OS internals, x86 Assembly, and full-stack engineering.
              </p>
            </div>

            <div className="archive-header-actions">
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => setArchiveOpen((prev) => !prev)}
              >
                <Layers size={14} />
                <span>{archiveOpen ? 'Collapse Archive' : `Browse ${GITHUB_ARCHIVE.length} Indexed Repos`}</span>
                {archiveOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              <a
                href={`${PROFILE.links.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-sm"
              >
                <span>All on GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {archiveOpen && (
            <div className="archive-body">
              <div className="archive-controls">
                <div className="archive-search-wrap">
                  <Search size={15} />
                  <input
                    type="text"
                    value={archiveQuery}
                    onChange={(e) => setArchiveQuery(e.target.value)}
                    placeholder="Search repositories, stacks, or topics (e.g. YOLOv8, DSPy, x86, MLOps)..."
                    className="archive-search-input"
                  />
                </div>

                <div className="archive-domain-pills">
                  {ARCHIVE_DOMAINS.map((dom) => (
                    <button
                      key={dom}
                      type="button"
                      className={`mini-pill ${archiveDomain === dom ? 'is-active' : ''}`}
                      onClick={() => setArchiveDomain(dom)}
                    >
                      {dom}
                    </button>
                  ))}
                </div>
              </div>

              <div className="archive-list">
                {filteredArchive.map((repo) => (
                  <a
                    key={repo.name}
                    href={`https://github.com/Subhans1501/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="archive-row"
                  >
                    <div className="archive-row-main">
                      <div className="archive-row-title">
                        <strong>{repo.name}</strong>
                        <span className="archive-domain-tag">{repo.domain}</span>
                      </div>
                      <p>{repo.desc}</p>
                    </div>
                    <div className="archive-row-meta">
                      <span className="lang-badge">{repo.lang}</span>
                      <ArrowUpRight size={15} />
                    </div>
                  </a>
                ))}
                {filteredArchive.length === 0 && (
                  <div className="archive-empty">
                    No indexed repositories match “{archiveQuery}”.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
