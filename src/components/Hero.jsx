import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import AnimatedCounter from './AnimatedCounter';

const STAT_META = {
  amber: { Icon: BookOpen, glow: 'rgba(245, 158, 11, 0.16)' },
  emerald: { Icon: Cpu, glow: 'rgba(16, 185, 129, 0.16)' },
  cyan: { Icon: Box, glow: 'rgba(56, 189, 248, 0.16)' },
  violet: { Icon: GitBranch, glow: 'rgba(167, 139, 250, 0.16)' },
};

export default function Hero({ onOpenContact, liveStats, onNotify }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleQuickCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (onNotify) onNotify(`Copied ${PROFILE.email} to clipboard`);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onOpenContact();
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const dynamicStats = PROFILE.heroStats.map((stat) => {
    if (stat.label === 'Hugging Face Releases' && liveStats?.hfCount) {
      return {
        ...stat,
        value: `${liveStats.hfCount}`,
        sublabel:
          liveStats.totalHfDownloads > 0
            ? `${liveStats.totalHfDownloads}+ downloads · GGUF, Vision & RAG`
            : stat.sublabel,
      };
    }
    if (stat.label === 'Open-Source Repositories' && liveStats?.githubRepoCount) {
      return {
        ...stat,
        value: `${liveStats.githubRepoCount}+`,
      };
    }
    return stat;
  });

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="hero-copy"
          >
            <div className="status-pill">
              <span className="status-dot" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="hero-eyebrow">
              <span>{PROFILE.name}</span>
              <span className="eyebrow-sep">·</span>
              <span className="eyebrow-role">{PROFILE.role}</span>
            </div>

            <h1 className="hero-title">
              Building AI from <span className="text-accent-amber">Bare-Metal Silicon</span> to{' '}
              <span className="text-accent-cyan">Autonomous LLM Agents</span>.
            </h1>

            <p className="hero-subtitle">{PROFILE.subheadline}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo('research')}
              >
                <span>Explore Research</span>
                <ArrowRight size={16} />
              </button>

              <a
                href={PROFILE.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={16} />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                className="btn-outline"
                onClick={() => onOpenContact()}
              >
                <span>Contact / Collaborate</span>
              </button>
            </div>

            <div className="hero-social-strip">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <span>GitHub</span>
                <span className="mono-muted">@Subhans1501</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={PROFILE.links.huggingface}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <span>Hugging Face</span>
                <span className="mono-muted">subhan1501</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <span>LinkedIn</span>
                <span className="mono-muted">/in/subhan-shahid</span>
                <ExternalLink size={12} />
              </a>
              <button
                type="button"
                onClick={handleQuickCopy}
                className="social-pill social-pill-btn"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={12} className="meta-icon-emerald" />
                    <span className="copied-text">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span className="mono-muted">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Portrait & Hardware Credential Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <SpotlightCard
              className="hero-profile-card"
              spotlightColor="rgba(56, 189, 248, 0.15)"
            >
              <div className="profile-photo-frame">
                <img
                  src="/profile.png"
                  alt="Muhammad Subhan Shahid"
                  className="profile-photo"
                />
                <div className="profile-photo-gradient" />
                <div className="profile-floating-tag">
                  <Cpu size={13} />
                  <span>STM32 Cortex-M7 Verified</span>
                </div>
              </div>

              <div className="profile-card-meta">
                <div className="profile-meta-row">
                  <GraduationCap size={15} className="meta-icon-cyan" />
                  <div>
                    <strong>B.S. Artificial Intelligence (BSAI)</strong>
                    <span>FAST-NUCES · Expected Jun 2027</span>
                  </div>
                </div>

                <div className="profile-meta-row">
                  <Sparkles size={15} className="meta-icon-amber" />
                  <div>
                    <strong>AI/ML Intern · Research Lead · DSA TA</strong>
                    <span>ML Bench · FAST-NUCES TinyML Lab &amp; DSA TA</span>
                  </div>
                </div>

                <div className="profile-meta-row">
                  <MapPin size={15} className="meta-icon-emerald" />
                  <div>
                    <strong>{PROFILE.location}</strong>
                    <span>{PROFILE.locationNote}</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Verified Hero KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="hero-stats-grid"
        >
          {dynamicStats.map((stat) => {
            const meta = STAT_META[stat.accent] || STAT_META.cyan;
            const Icon = meta.Icon;
            return (
              <SpotlightCard
                key={stat.label}
                className={`stat-card stat-accent-${stat.accent}`}
                spotlightColor={meta.glow}
              >
                <div className="stat-top-row">
                  <div className="stat-value">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <span className={`stat-icon-badge icon-bg-${stat.accent}`}>
                    <Icon size={16} />
                  </span>
                </div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sublabel">{stat.sublabel}</div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
