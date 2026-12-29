import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers } from 'lucide-react';
import { STACK_LAYERS } from '../data/portfolioData';

export default function StackArchitectureSection() {
  return (
    <section id="stack" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              <Layers size={14} />
              <span>FULL-STACK AI CAPABILITY MATRIX</span>
            </span>
            <h2 className="section-heading">Vertical Depth: Bare-Metal Silicon to Multi-Agent Cloud</h2>
            <p className="section-desc">
              Rare end-to-end engineering ownership spanning ARM Cortex-M7 firmware & compiler
              quantization, first-principles PyTorch algorithms, LLM/agentic systems, and CI/CD
              cloud deployment.
            </p>
          </div>
        </div>

        <div className="stack-layers-grid">
          {STACK_LAYERS.map((layer, idx) => (
            <motion.div
              key={layer.layer}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className={`stack-layer-card layer-${layer.accent}`}
            >
              <div className="stack-layer-head">
                <span className="stack-layer-num">LAYER {layer.layer}</span>
                <Cpu size={16} className={`icon-accent-${layer.accent}`} />
              </div>

              <h3>{layer.title}</h3>
              <p className="stack-layer-sub">{layer.subtitle}</p>

              <div className="stack-skills-wrap">
                {layer.skills.map((skill) => (
                  <span key={skill} className="stack-skill-chip">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="stack-proof-line">
                <span>VERIFIED IN:</span> {layer.proof}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
