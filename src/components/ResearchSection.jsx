import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  FlaskConical,
  Layers,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  HARDWARE_TARGETS,
  RESEARCH_PROGRAM_BRANCHES,
  RESEARCH_TRACKS,
} from '../data/portfolioData';
import ClosedLoopNasDiagram from './ClosedLoopNasDiagram';
import SpotlightCard from './SpotlightCard';

function ResearchTrackCard({ track, onRequestAccess }) {
  const glow =
    track.accent === 'amber'
      ? 'rgba(245, 158, 11, 0.14)'
      : 'rgba(56, 189, 248, 0.14)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
    >
      <SpotlightCard
        as="article"
        spotlightColor={glow}
        className={`research-paper-card paper-accent-${track.accent}`}
      >
      {/* Top Metadata Header */}
      <div className="paper-header">
        <div className="paper-badges">
          <span className={`venue-badge venue-${track.accent}`}>{track.stage}</span>
          {track.role && <span className="role-badge">{track.role}</span>}
          <span
            className="private-badge"
            title="Working manuscript in preparation (unpublished); algorithmic details, exact benchmark tables, and private codebases are withheld prior to submission."
          >
            <Lock size={12} />
            <span>{track.status}</span>
          </span>
        </div>
        <span className="paper-code-tag">{track.code}</span>
      </div>

      {/* Title, Authors & Summary */}
      <h3 className="paper-title">{track.title}</h3>
      {track.authors && (
        <div className="paper-authors">
          {track.authors.map((a, idx) => (
            <React.Fragment key={a.name}>
              <span className={a.highlight ? 'author-me' : 'author-co'}>{a.name}</span>
              {idx < track.authors.length - 1 && <span className="author-sep">, </span>}
            </React.Fragment>
          ))}
        </div>
      )}
      <p className="paper-summary">{track.summary}</p>

      {/* 4 High-Level Scope Callouts (Zero Unpublished Numbers) */}
      <div className="paper-kpi-grid">
        {track.highlights.map((m) => (
          <div key={m.label} className="paper-kpi-box">
            <span className="paper-kpi-label">{m.label}</span>
            <strong className="paper-kpi-value compact-val">{m.value}</strong>
            <span className="paper-kpi-detail">{m.detail}</span>
          </div>
        ))}
      </div>

      {/* High-Level Research Focus */}
      <div className="track-focus-block">
        <div className="track-focus-head">
          <FlaskConical size={14} />
          <span>Research Scope &amp; Systems Focus</span>
        </div>
        <ul className="paper-contrib-list">
          {track.focusAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Footer Tags + Private Inquiry CTA */}
      <div className="paper-footer">
        <div className="tag-list">
          {track.tags.map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="paper-actions">
          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() =>
              onRequestAccess({
                preset: 'research',
                subject: `Research Discussion: ${track.title}`,
                note: `Hi Subhan, I saw your ongoing TinyML NAS research (${track.code}) and would love to discuss your work or collaboration opportunities.`,
              })
            }
          >
            <Mail size={14} />
            <span>Discuss Research Privately</span>
          </button>
        </div>
      </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function ResearchSection({ onOpenContact }) {
  return (
    <section id="research" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              <Cpu size={14} />
              <span>ONGOING RESEARCH · BARE-METAL TINYML &amp; HARDWARE-AWARE NAS</span>
            </span>
            <h2 className="section-heading">Hardware-Aware Architecture Search for Microcontrollers</h2>
            <p className="section-desc">
              Leading an ongoing undergraduate research program at <strong>FAST-NUCES</strong>{' '}
              (Advisor: Dr. Anwar Shah) focused on closed-loop neural architecture search,
              compiler-aware quantization, and physical ARM Cortex-M7 microcontroller deployment,
              with two first-author manuscripts currently in preparation.
            </p>
          </div>
        </div>

        {/* Pre-Publication Integrity Notice */}
        <div className="prepub-notice">
          <ShieldAlert size={16} className="meta-icon-amber" />
          <p>
            <strong>Pre-Publication Note:</strong> Because this research is actively ongoing and
            unpublished, exact algorithmic formulations, quantitative benchmark tables, and private
            codebases are intentionally omitted here to protect ongoing work and preserve
            double-blind review eligibility. High-level summaries can be discussed privately during
            interviews or academic collaborations.
          </p>
        </div>

        {/* Two Primary Ongoing Research Tracks */}
        <div className="research-papers-stack">
          {RESEARCH_TRACKS.map((track) => (
            <ResearchTrackCard key={track.id} track={track} onRequestAccess={onOpenContact} />
          ))}
        </div>

        {/* Generalized Closed-Loop Hardware-in-the-Loop Architecture Diagram */}
        <ClosedLoopNasDiagram />

        {/* 4-Branch Research Program Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="lab-program-panel"
        >
          <div className="lab-program-head">
            <div>
              <span className="lab-kicker">
                <Layers size={14} />
                <span>UNDERGRADUATE AI RESEARCH LEAD · FAST-NUCES (ADVISOR: DR. ANWAR SHAH)</span>
              </span>
              <h3>4-Branch Ongoing Bare-Metal TinyML Research Program</h3>
            </div>
            <span className="lab-pill">
              <span className="status-dot" />
              <span>Ongoing R&amp;D · Multi-GPU Slurm HPC → STM32 Cortex-M7</span>
            </span>
          </div>

          <div className="lab-branches-grid">
            {RESEARCH_PROGRAM_BRANCHES.map((branch) => (
              <SpotlightCard
                key={branch.code}
                className={`branch-card branch-${branch.accent}`}
                spotlightColor="rgba(56, 189, 248, 0.12)"
              >
                <div className="branch-top">
                  <span className="branch-code">{branch.code}</span>
                  <span className="branch-vis">
                    <Lock size={11} />
                    {branch.visibility}
                  </span>
                </div>
                <h4>{branch.family}</h4>
                <p>{branch.summary}</p>
                <div className="branch-footer">
                  <span className="branch-status">{branch.status}</span>
                  <span className="branch-hw">{branch.hardware}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Physical Hardware & HPC Infrastructure Strip */}
          <div className="hardware-strip">
            {HARDWARE_TARGETS.map((hw) => (
              <div key={hw.board} className="hardware-tile">
                <div className="hardware-tile-top">
                  <ShieldCheck size={14} className="meta-icon-emerald" />
                  <strong>{hw.board}</strong>
                </div>
                <span className="hardware-spec">{hw.spec}</span>
                <p className="hardware-proof">{hw.proof}</p>
              </div>
            ))}
          </div>

          {/* End-to-End Silicon Pipeline Strip */}
          <div className="pipeline-strip">
            {[
              { step: '01', title: 'Multi-GPU Slurm HPC', sub: 'PyTorch DDP · AMP FP16 · Differentiable Search' },
              { step: '02', title: 'Quantization Engine', sub: 'STE INT8 QAT · Static & Mixed ONNX QDQ' },
              { step: '03', title: 'Compiler Lowering', sub: 'ST Edge AI Core · CMSIS-NN C Firmware' },
              { step: '04', title: 'Physical Silicon Profiling', sub: 'STM32H747I / F769I Flash, SRAM & Per-Op Latency' },
            ].map((node, idx) => (
              <div key={node.step} className="pipeline-node">
                <div className="pipeline-step">
                  <Zap size={12} />
                  <span>STAGE {node.step}</span>
                </div>
                <strong>{node.title}</strong>
                <span>{node.sub}</span>
                {idx < 3 && <span className="pipeline-arrow" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
