import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { HARDWARE_TARGETS, RESEARCH_PAPERS, RESEARCH_PROGRAM_BRANCHES } from '../data/portfolioData';
import ClosedLoopNasDiagram from './ClosedLoopNasDiagram';

function PaperCard({ paper, onRequestAccess }) {
  const [activeTab, setActiveTab] = useState('benchmarks');

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`research-paper-card paper-accent-${paper.accent}`}
    >
      {/* Top Metadata Header */}
      <div className="paper-header">
        <div className="paper-badges">
          <span className={`venue-badge venue-${paper.accent}`}>{paper.venue}</span>
          <span className="role-badge">{paper.role}</span>
          <span
            className="private-badge"
            title="Research is actively ongoing and repositories are currently private; preprints and silicon reports are available upon request."
          >
            <Lock size={12} />
            <span>{paper.status}</span>
          </span>
        </div>
        <span className="paper-code-tag">{paper.code}</span>
      </div>

      {/* Title & Authors */}
      <h3 className="paper-title">{paper.title}</h3>
      <div className="paper-authors">
        {paper.authors.map((a, idx) => (
          <React.Fragment key={a.name}>
            <span className={a.highlight ? 'author-me' : 'author-co'}>{a.name}</span>
            {idx < paper.authors.length - 1 && <span className="author-sep">, </span>}
          </React.Fragment>
        ))}
        <span className="paper-venue-inline"> — {paper.venueFull}</span>
      </div>

      <p className="paper-summary">{paper.summary}</p>

      {/* 4 Verified Quantitative Metric Callouts */}
      <div className="paper-kpi-grid">
        {paper.keyMetrics.map((m) => (
          <div key={m.label} className="paper-kpi-box">
            <span className="paper-kpi-label">{m.label}</span>
            <strong className="paper-kpi-value">{m.value}</strong>
            <span className="paper-kpi-detail">{m.detail}</span>
          </div>
        ))}
      </div>

      {/* Interactive Tabs: Visual Silicon Telemetry vs Key Contributions */}
      <div className="paper-tabs-bar">
        <button
          type="button"
          className={`paper-tab-btn ${activeTab === 'benchmarks' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('benchmarks')}
        >
          <Activity size={14} />
          <span>
            {paper.compilerBottlenecks
              ? '5 Cortex-M7 Compiler Bottlenecks'
              : 'Silicon Benchmark Profile'}
          </span>
        </button>
        <button
          type="button"
          className={`paper-tab-btn ${activeTab === 'contributions' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('contributions')}
        >
          <FlaskConical size={14} />
          <span>Technical Contributions</span>
        </button>
      </div>

      <div className="paper-tab-content">
        {activeTab === 'benchmarks' ? (
          paper.benchmarkChart ? (
            <div className="benchmark-panel">
              <div className="benchmark-bars-col">
                <div className="benchmark-panel-header">
                  <strong>{paper.benchmarkChart.title}</strong>
                  <span>{paper.benchmarkChart.subtitle}</span>
                </div>
                <div className="benchmark-bars-list">
                  {paper.benchmarkChart.bars.map((bar) => (
                    <div key={bar.label} className="bench-bar-row">
                      <div className="bench-bar-meta">
                        <span>{bar.label}</span>
                        <strong className={`tone-${bar.tone}`}>{bar.display}</strong>
                      </div>
                      <div className="bench-bar-track">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(bar.value / bar.max) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, ease: 'easeOut' }}
                          className={`bench-bar-fill fill-${bar.tone}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="speedup-strip">
                {paper.benchmarkChart.speedups.map((item) => (
                  <div key={item.label} className="speedup-tile">
                    <span className="speedup-label">{item.label}</span>
                    <strong className="speedup-val">{item.multiplier}</strong>
                    <span className="speedup-sub">{item.latency}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bottleneck-panel">
              <div className="benchmark-panel-header">
                <strong>Per-Operator STM32H747I-DISCO Compiler Bottlenecks</strong>
                <span>Bit-exact cos = 1.000 · 112.66 ms Vision · 64.82 ms 1-D Text</span>
              </div>
              <div className="bottleneck-grid">
                {paper.compilerBottlenecks.map((b, i) => (
                  <div key={b.name} className="bottleneck-item">
                    <div className="bottleneck-top">
                      <span className="bottleneck-idx">0{i + 1}</span>
                      <strong>{b.name}</strong>
                      <span className="bottleneck-metric">{b.metric}</span>
                    </div>
                    <p>{b.detail}</p>
                    <div className="bench-bar-track compact">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${b.severity}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.06 }}
                        className="bench-bar-fill fill-amber"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ) : (
          <ul className="paper-contrib-list">
            {paper.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer Tags + Access CTA */}
      <div className="paper-footer">
        <div className="tag-list">
          {paper.tags.map((t) => (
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
                subject: `Preprint & Code Request: ${paper.code}`,
                note: `Hi Subhan, I'd love to request the preprint or discuss "${paper.title}".`,
              })
            }
          >
            <Mail size={14} />
            <span>Request Preprint / Code</span>
          </button>

          {paper.privateRepoUrl && (
            <a
              href={paper.privateRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-sm"
              title="Private GitHub repository (access granted on request)"
            >
              <Lock size={13} />
              <span>Repo</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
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
              <span>ONGOING FIRST-AUTHOR RESEARCH & BARE-METAL TINYML</span>
            </span>
            <h2 className="section-heading">Hardware-Aware NAS Verified on Physical Silicon</h2>
            <p className="section-desc">
              Ongoing undergraduate research program led at <strong>FAST-NUCES</strong> (Advisor: Dr.
              Anwar Shah) spanning four bare-metal TinyML NAS branches, with two finalized
              first-author manuscripts targeting <strong>IEEE TPAMI</strong> and{' '}
              <strong>ICML 2026</strong> validated end-to-end on physical ARM Cortex-M7
              microcontrollers. Repositories remain private while research &amp; submissions are in
              progress; preprints and silicon reports are available upon request.
            </p>
          </div>
        </div>

        {/* Two Flagship Paper Cards */}
        <div className="research-papers-stack">
          {RESEARCH_PAPERS.map((paper) => (
            <PaperCard key={paper.id} paper={paper} onRequestAccess={onOpenContact} />
          ))}
        </div>

        {/* Interactive Closed-Loop Architecture Diagram */}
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
              <h3>4-Branch Ongoing Bare-Metal TinyML NAS Program</h3>
            </div>
            <span className="lab-pill">
              <span className="status-dot" />
              <span>Actively Ongoing · Multi-GPU Slurm HPC → STM32 Cortex-M7</span>
            </span>
          </div>

          <div className="lab-branches-grid">
            {RESEARCH_PROGRAM_BRANCHES.map((branch) => (
              <div key={branch.code} className={`branch-card branch-${branch.accent}`}>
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
              </div>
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
