import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';

const STAGES = [
  {
    id: 'supernet',
    short: '01 Supernet',
    title: '01 · Differentiable Supernet Search',
    tag: 'Slurm Multi-GPU DDP · AMP FP16',
    accent: '#38bdf8',
    desc: 'Explores continuous architecture search spaces across embedded CNNs, compact micro-Transformers, recurrent/state-space models, and MLP-Mixers on multi-GPU Slurm clusters.',
  },
  {
    id: 'discretize',
    short: '02 Discretize',
    title: '02 · Feasibility-Aware Discretization',
    tag: 'Strict On-Chip SRAM & Flash Budgets',
    accent: '#38bdf8',
    desc: 'Extracts discrete deployable sub-networks strictly respecting peak activation SRAM and internal on-chip Flash budgets so candidates compile cleanly without external memory spill.',
  },
  {
    id: 'quantize',
    short: '03 Quant & Compile',
    title: '03 · Compiler-Aware Quantization & Lowering',
    tag: 'STE INT8 QAT · Static/Mixed ONNX QDQ · CMSIS-NN',
    accent: '#f59e0b',
    desc: 'Applies quantization-aware training and static/mixed-precision ONNX QDQ lowering through ST Edge AI Core into bare-metal C / CMSIS-NN microcontroller firmware.',
  },
  {
    id: 'silicon',
    short: '04 STM32 Silicon',
    title: '04 · Physical ARM Cortex-M7 Verification',
    tag: 'STM32H747I-DISCO & STM32F769I-DISCO',
    accent: '#10b981',
    desc: 'Flashes compiled binaries directly onto physical STM32 Cortex-M7 boards to validate numerical equivalence, memory residency, and real end-to-end execution.',
  },
  {
    id: 'profiling',
    short: '05 Profiling',
    title: '05 · Per-Operator On-Device Telemetry',
    tag: 'Real Hardware Latency · Peak SRAM · Flash',
    accent: '#f59e0b',
    desc: 'Measures operator-level execution latency, peak working RAM, and Flash footprint directly on silicon to surface compiler bottlenecks invisible to theoretical FLOPs.',
  },
  {
    id: 'controller',
    short: '06 RL Control',
    title: '06 · Closed-Loop Adaptive RL Hardware Controller',
    tag: 'Hardware-in-the-Loop Feedback',
    accent: '#38bdf8',
    desc: 'Feeds measured on-device hardware telemetry back into the search objective via an adaptive RL controller, dynamically steering architecture search toward feasible silicon targets.',
  },
];

export default function ClosedLoopNasDiagram() {
  const [activeId, setActiveId] = useState('supernet');
  const activeStage = STAGES.find((s) => s.id === activeId) || STAGES[0];

  const nodeProps = (id) => ({
    onMouseEnter: () => setActiveId(id),
    onClick: () => setActiveId(id),
    style: { cursor: 'pointer' },
    role: 'button',
    tabIndex: 0,
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActiveId(id);
      }
    },
  });

  const isSelected = (id) => activeId === id;

  return (
    <div className="nas-diagram-card">
      <div className="nas-diagram-header">
        <div>
          <span className="nas-diagram-kicker">
            INTERACTIVE WORKFLOW · CLICK OR HOVER ANY STAGE
          </span>
          <h4>High-Level Closed-Loop Architecture Search &amp; On-Device Profiling Flow</h4>
        </div>
        <span className="nas-diagram-metric">Multi-GPU HPC → Physical ARM Cortex-M7</span>
      </div>

      {/* Stage Pill Selector (especially convenient on mobile/touch) */}
      <div className="nas-stage-pills" role="tablist" aria-label="Pipeline stages">
        {STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={activeId === stage.id}
            className={`nas-stage-pill ${activeId === stage.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(stage.id)}
          >
            {stage.short}
          </button>
        ))}
      </div>

      <div className="nas-svg-scroll">
        <svg
          viewBox="0 0 920 265"
          className="nas-svg"
          role="img"
          aria-label="Interactive closed-loop TinyML architecture search workflow"
        >
          <defs>
            <linearGradient id="flowCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="flowAmber" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
            </linearGradient>
            <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>
            <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* Forward Arrows */}
          <line x1="205" y1="68" x2="245" y2="68" stroke="url(#flowCyan)" strokeWidth="2" markerEnd="url(#arrowCyan)" />
          <line x1="435" y1="68" x2="475" y2="68" stroke="url(#flowCyan)" strokeWidth="2" markerEnd="url(#arrowCyan)" />
          <line x1="665" y1="68" x2="705" y2="68" stroke="url(#flowCyan)" strokeWidth="2" markerEnd="url(#arrowCyan)" />

          {/* Animated Forward Pulses */}
          <motion.circle
            r="3.2"
            fill="#38bdf8"
            animate={{ cx: [206, 244], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            cy="68"
          />
          <motion.circle
            r="3.2"
            fill="#38bdf8"
            animate={{ cx: [436, 474], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.8, delay: 0.6, repeat: Infinity, ease: 'linear' }}
            cy="68"
          />
          <motion.circle
            r="3.2"
            fill="#10b981"
            animate={{ cx: [666, 704], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.8, delay: 1.2, repeat: Infinity, ease: 'linear' }}
            cy="68"
          />

          {/* Closed Feedback Path */}
          <path
            d="M 805 112 L 805 198 L 620 198"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="6 5"
            markerEnd="url(#arrowAmber)"
          />
          <line
            x1="400"
            y1="198"
            x2="352"
            y2="198"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="6 5"
            markerEnd="url(#arrowAmber)"
          />
          <path
            d="M 118 198 L 110 198 L 110 116"
            fill="none"
            stroke="url(#flowAmber)"
            strokeWidth="2"
            strokeDasharray="6 5"
            markerEnd="url(#arrowCyan)"
          />

          {/* Stage 1 */}
          <g transform="translate(20, 24)" {...nodeProps('supernet')}>
            <rect
              width="185"
              height="88"
              rx="12"
              fill={isSelected('supernet') ? '#122238' : '#0d1524'}
              stroke={isSelected('supernet') ? '#38bdf8' : 'rgba(56,189,248,0.4)'}
              strokeWidth={isSelected('supernet') ? '2.2' : '1.4'}
            />
            <text x="14" y="24" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">01 · SUPERNET SEARCH</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Differentiable NAS</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">CNNs · Transformers · SSMs</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Slurm DDP · AMP FP16</text>
          </g>

          {/* Stage 2 */}
          <g transform="translate(250, 24)" {...nodeProps('discretize')}>
            <rect
              width="185"
              height="88"
              rx="12"
              fill={isSelected('discretize') ? '#122238' : '#0d1524'}
              stroke={isSelected('discretize') ? '#38bdf8' : 'rgba(56,189,248,0.38)'}
              strokeWidth={isSelected('discretize') ? '2.2' : '1.4'}
            />
            <text x="14" y="24" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">02 · DISCRETIZATION</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Feasible Architecture</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">SRAM &amp; Flash Budgeted</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">On-Chip Constraint Aware</text>
          </g>

          {/* Stage 3 */}
          <g transform="translate(480, 24)" {...nodeProps('quantize')}>
            <rect
              width="185"
              height="88"
              rx="12"
              fill={isSelected('quantize') ? '#20180d' : '#0d1524'}
              stroke={isSelected('quantize') ? '#f59e0b' : 'rgba(245,158,11,0.42)'}
              strokeWidth={isSelected('quantize') ? '2.2' : '1.4'}
            />
            <text x="14" y="24" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">03 · QUANT &amp; COMPILE</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">INT8 QAT &amp; ONNX QDQ</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">ST Edge AI Core Lowering</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CMSIS-NN C Firmware</text>
          </g>

          {/* Stage 4 */}
          <g transform="translate(710, 24)" {...nodeProps('silicon')}>
            <rect
              width="190"
              height="88"
              rx="12"
              fill={isSelected('silicon') ? '#0d2625' : '#0b1a1d'}
              stroke={isSelected('silicon') ? '#10b981' : 'rgba(16,185,129,0.5)'}
              strokeWidth={isSelected('silicon') ? '2.2' : '1.5'}
            />
            <text x="14" y="24" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">04 · PHYSICAL SILICON</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">STM32 Cortex-M7</text>
            <text x="14" y="64" fill="#a7f3d0" fontSize="10.5" fontFamily="Inter, sans-serif">H747I &amp; F769I Hardware</text>
            <text x="14" y="78" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bare-Metal Verification</text>
          </g>

          {/* Feedback Node A */}
          <g transform="translate(405, 160)" {...nodeProps('profiling')}>
            <rect
              width="212"
              height="76"
              rx="12"
              fill={isSelected('profiling') ? '#221a0d' : '#14110b'}
              stroke={isSelected('profiling') ? '#f59e0b' : 'rgba(245,158,11,0.42)'}
              strokeWidth={isSelected('profiling') ? '2.2' : '1.4'}
            />
            <text x="14" y="23" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">05 · ON-DEVICE PROFILING</text>
            <text x="14" y="44" fill="#f8fafc" fontSize="12.5" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Per-Operator Telemetry</text>
            <text x="14" y="62" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono, monospace">Latency · Peak SRAM · Flash</text>
          </g>

          {/* Feedback Node B */}
          <g transform="translate(122, 160)" {...nodeProps('controller')}>
            <rect
              width="226"
              height="76"
              rx="12"
              fill={isSelected('controller') ? '#122238' : '#0d1524'}
              stroke={isSelected('controller') ? '#38bdf8' : 'rgba(56,189,248,0.45)'}
              strokeWidth={isSelected('controller') ? '2.2' : '1.4'}
            />
            <text x="14" y="23" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">06 · HARDWARE-IN-THE-LOOP</text>
            <text x="14" y="44" fill="#f8fafc" fontSize="12.5" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Adaptive RL Controller</text>
            <text x="14" y="62" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">Steers Search Toward Feasibility</text>
          </g>

          {/* Feedback Label */}
          <text x="712" y="189" fill="#fbbf24" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            Silicon Feedback
          </text>
        </svg>
      </div>

      {/* Live Interactive Stage Inspector Caption */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="nas-stage-inspector"
          style={{ borderLeftColor: activeStage.accent }}
        >
          <div className="nas-inspector-top">
            <Info size={14} style={{ color: activeStage.accent, flexShrink: 0 }} />
            <strong>{activeStage.title}</strong>
            <span className="nas-inspector-tag">{activeStage.tag}</span>
          </div>
          <p>{activeStage.desc}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
