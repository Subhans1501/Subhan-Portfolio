import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onOpenContact, onNotify }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (onNotify) onNotify(`Copied ${PROFILE.email} to clipboard`);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="contact-footer-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="cta-banner-card"
        >
          <div className="cta-banner-copy">
            <span className="section-kicker">
              <Sparkles size={14} />
              <span>OPPORTUNITIES & RESEARCH COLLABORATION</span>
            </span>
            <h2>Let’s Build Production AI or Push Bare-Metal Research Further.</h2>
            <p>
              Actively open to <strong>AI / Machine Learning Engineering</strong> roles,{' '}
              <strong>TinyML / Systems ML research collaborations</strong>, graduate lab
              opportunities, and high-impact technical consulting. High-level research summaries
              are available privately during interviews or academic discussions.
            </p>

            <div className="cta-intent-pills">
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  onOpenContact({
                    preset: 'hiring',
                    subject: 'AI / ML Engineering Opportunity',
                    note: 'Hi Subhan, I reviewed your portfolio and would love to discuss an AI/ML engineering opportunity.',
                  })
                }
              >
                <Mail size={16} />
                <span>Discuss a Role</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() =>
                  onOpenContact({
                    preset: 'research',
                    subject: 'Research Collaboration Inquiry (TinyML NAS)',
                    note: 'Hi Subhan, reaching out regarding your ongoing bare-metal TinyML NAS research.',
                  })
                }
              >
                <span>Discuss Research / Collaborate</span>
              </button>

              <button
                type="button"
                className="btn-outline"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} className="meta-icon-emerald" /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied!' : PROFILE.email}</span>
              </button>
            </div>
          </div>

          <div className="cta-banner-details">
            <div className="contact-detail-item">
              <MapPin size={16} className="meta-icon-cyan" />
              <div>
                <span>Location</span>
                <strong>{PROFILE.location} ({PROFILE.locationNote})</strong>
              </div>
            </div>

            <div className="contact-detail-item">
              <Phone size={16} className="meta-icon-amber" />
              <div>
                <span>Direct Phone</span>
                <strong>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
                </strong>
              </div>
            </div>

            <div className="contact-detail-item">
              <FileText size={16} className="meta-icon-emerald" />
              <div>
                <span>Curriculum Vitae</span>
                <strong>
                  <a href={PROFILE.links.cv} target="_blank" rel="noopener noreferrer">
                    Download Latest CV (PDF) <ArrowUpRight size={13} style={{ display: 'inline' }} />
                  </a>
                </strong>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer Row */}
        <div className="footer-bottom-row">
          <div className="footer-brand-note">
            <span className="brand-badge small">{PROFILE.monogram}</span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · Engineered with React & Vite
            </span>
          </div>

          <div className="footer-links-row">
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.links.huggingface} target="_blank" rel="noopener noreferrer">
              Hugging Face <ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              Email <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              className="back-to-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={13} />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
