import React from 'react';
import { motion } from 'framer-motion';

export default function ClosedLoopNasDiagram() {
  return (
    <div className="nas-diagram-card">
      <div className="nas-diagram-header">
        <div>
          <span className="nas-diagram-kicker">SYSTEM WORKFLOW · HARDWARE-IN-THE-LOOP TINYML PIPELINE</span>
          <h4>High-Level Closed-Loop Architecture Search &amp; On-Device Profiling Flow</h4>
        </div>
        <span className="nas-diagram-metric">Multi-GPU HPC → Physical ARM Cortex-M7</span>
      </div>

      <div className="nas-svg-scroll">
        <svg
          viewBox="0 0 920 265"
          className="nas-svg"
          role="img"
          aria-label="High-level closed-loop TinyML architecture search workflow from differentiable supernet through constraint discretization and compiler quantization to physical STM32 Cortex-M7 profiling and feedback"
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
          <g transform="translate(20, 24)">
            <rect width="185" height="88" rx="12" fill="#0d1524" stroke="rgba(56,189,248,0.45)" strokeWidth="1.4" />
            <text x="14" y="24" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">01 · SUPERNET SEARCH</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Differentiable NAS</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">CNNs · Transformers · SSMs</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Slurm DDP · AMP FP16</text>
          </g>

          {/* Stage 2 */}
          <g transform="translate(250, 24)">
            <rect width="185" height="88" rx="12" fill="#0d1524" stroke="rgba(56,189,248,0.38)" strokeWidth="1.4" />
            <text x="14" y="24" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">02 · DISCRETIZATION</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Feasible Architecture</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">SRAM &amp; Flash Budgeted</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">On-Chip Constraint Aware</text>
          </g>

          {/* Stage 3 */}
          <g transform="translate(480, 24)">
            <rect width="185" height="88" rx="12" fill="#0d1524" stroke="rgba(245,158,11,0.42)" strokeWidth="1.4" />
            <text x="14" y="24" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">03 · QUANT &amp; COMPILE</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">INT8 QAT &amp; ONNX QDQ</text>
            <text x="14" y="64" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">ST Edge AI Core Lowering</text>
            <text x="14" y="78" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CMSIS-NN C Firmware</text>
          </g>

          {/* Stage 4 */}
          <g transform="translate(710, 24)">
            <rect width="190" height="88" rx="12" fill="#0b1a1d" stroke="rgba(16,185,129,0.55)" strokeWidth="1.6" />
            <text x="14" y="24" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">04 · PHYSICAL SILICON</text>
            <text x="14" y="46" fill="#f8fafc" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700">STM32 Cortex-M7</text>
            <text x="14" y="64" fill="#a7f3d0" fontSize="10.5" fontFamily="Inter, sans-serif">H747I &amp; F769I Hardware</text>
            <text x="14" y="78" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bare-Metal Verification</text>
          </g>

          {/* Feedback Node A */}
          <g transform="translate(405, 160)">
            <rect width="212" height="76" rx="12" fill="#14110b" stroke="rgba(245,158,11,0.45)" strokeWidth="1.4" />
            <text x="14" y="23" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">ON-DEVICE PROFILING</text>
            <text x="14" y="44" fill="#f8fafc" fontSize="12.5" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Per-Operator Telemetry</text>
            <text x="14" y="62" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono, monospace">Latency · Peak SRAM · Flash</text>
          </g>

          {/* Feedback Node B */}
          <g transform="translate(122, 160)">
            <rect width="226" height="76" rx="12" fill="#0d1524" stroke="rgba(56,189,248,0.48)" strokeWidth="1.4" />
            <text x="14" y="23" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">HARDWARE-IN-THE-LOOP</text>
            <text x="14" y="44" fill="#f8fafc" fontSize="12.5" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Adaptive RL Controller</text>
            <text x="14" y="62" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">Steers Search Toward Feasibility</text>
          </g>

          {/* Feedback Label */}
          <text x="712" y="189" fill="#fbbf24" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            Silicon Feedback
          </text>
        </svg>
      </div>
    </div>
  );
}
