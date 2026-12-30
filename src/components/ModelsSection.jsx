import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Box, ChevronDown, ChevronUp, DownloadCloud } from 'lucide-react';
import { HF_MODELS, PROFILE } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function ModelsSection({ liveStats }) {
  const [showAllModels, setShowAllModels] = useState(false);

  const flagshipModels = HF_MODELS.filter((m) => m.flagship);
  const additionalModels = HF_MODELS.filter((m) => !m.flagship);

  const getDownloads = (model) => {
    if (liveStats?.hfDownloads && typeof liveStats.hfDownloads[model.id] === 'number') {
      return liveStats.hfDownloads[model.id];
    }
    return model.defaultDownloads || 0;
  };

  return (
    <section id="models" className="section-block">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <span className="section-kicker">
              <Box size={14} />
              <span>OPEN-SOURCE WEIGHTS · HUGGING FACE HUB</span>
            </span>
            <h2 className="section-heading">Published Pretrained Models &amp; Indices</h2>
            <p className="section-desc">
              Publicly reproducible quantized LLMs, aligned SmolLM2 checkpoints, multimodal
              generative weights, and clinical chest X-ray fusion backbones hosted at{' '}
              <code>huggingface.co/subhan1501</code>.
            </p>
          </div>

          <a
            href={PROFILE.links.huggingface}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-sm"
          >
            <span>Open HF Profile ({liveStats?.hfCount || HF_MODELS.length})</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* 3 Flagship Highlighted Releases */}
        <div className="hf-flagship-grid">
          {flagshipModels.map((model, idx) => {
            const dl = getDownloads(model);
            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  as="a"
                  href={model.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  spotlightColor="rgba(245, 158, 11, 0.16)"
                  className="hf-card"
                >
                  <div className="hf-card-top">
                    <span className="hf-category-pill">{model.category}</span>
                    {dl > 0 ? (
                      <span className="hf-dl-badge">
                        <DownloadCloud size={13} />
                        <span>{dl} downloads</span>
                      </span>
                    ) : (
                      <span className="hf-open-badge">Open Weights</span>
                    )}
                  </div>

                  <h3 className="hf-model-id">{model.id}</h3>
                  <div className="hf-model-tag">{model.tag}</div>
                  <p className="hf-model-desc">{model.summary}</p>

                  <div className="hf-card-footer">
                    <span>Inspect Model Card</span>
                    <ArrowUpRight size={15} />
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Toggle for remaining 11 models */}
        <div className="hf-more-wrap">
          <button
            type="button"
            className="btn-outline"
            onClick={() => setShowAllModels((prev) => !prev)}
          >
            {showAllModels ? (
              <>
                <ChevronUp size={16} />
                <span>Hide Additional {additionalModels.length} Published Checkpoints</span>
              </>
            ) : (
              <>
                <ChevronDown size={16} />
                <span>View All {HF_MODELS.length} Published Hugging Face Models</span>
              </>
            )}
          </button>

          {showAllModels && (
            <div className="hf-compact-grid">
              {additionalModels.map((model) => {
                const dl = getDownloads(model);
                return (
                  <a
                    key={model.id}
                    href={model.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hf-compact-card"
                  >
                    <div className="hf-compact-top">
                      <strong>{model.name}</strong>
                      <ArrowUpRight size={14} />
                    </div>
                    <div className="hf-compact-meta">
                      <span>{model.tag}</span>
                      {dl > 0 && <span className="hf-compact-dl">{dl} dl</span>}
                    </div>
                    <p>{model.summary}</p>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
