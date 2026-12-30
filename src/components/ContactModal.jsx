import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PRESETS = [
  {
    id: 'hiring',
    label: 'AI / ML Role',
    subject: 'AI / ML Engineering Opportunity',
    note: 'Hi Subhan, I reviewed your portfolio and CV and would like to discuss an AI/ML engineering role.',
  },
  {
    id: 'research',
    label: 'Research Discussion',
    subject: 'Research Collaboration Inquiry (TinyML & Hardware-Aware NAS)',
    note: 'Hi Subhan, I saw your ongoing bare-metal TinyML NAS research and would love to discuss your work or collaboration opportunities.',
  },
  {
    id: 'project',
    label: 'Consulting / Build',
    subject: 'AI Systems & Engineering Collaboration',
    note: 'Hi Subhan, reaching out to explore an LLM, Agentic AI, Computer Vision, or MLOps collaboration.',
  },
];

function ContactModalSheet({ context, onClose, onNotify }) {
  const [selectedPreset, setSelectedPreset] = useState(
    context?.subject ? context.preset || 'research' : 'hiring'
  );
  const [subject, setSubject] = useState(context?.subject || PRESETS[0].subject);
  const [note, setNote] = useState(context?.subject ? context.note || '' : PRESETS[0].note);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const applyPreset = (p) => {
    setSelectedPreset(p.id);
    setSubject(p.subject);
    setNote(p.note);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(note)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (onNotify) onNotify(`Copied ${PROFILE.email} to clipboard`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-backdrop"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.22 }}
        className="modal-sheet contact-modal-sheet"
      >
        <div className="modal-header">
          <div>
            <span className="modal-kicker">DIRECT CONTACT</span>
            <h3 id="contact-modal-title" className="modal-title">
              Connect with {PROFILE.shortName}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close contact dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="preset-row">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`mini-pill ${selectedPreset === p.id ? 'is-active' : ''}`}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="contact-compose-box">
            <label className="compose-field">
              <span>Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </label>
            <label className="compose-field">
              <span>Message Preview</span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>

            <div className="compose-actions">
              <a href={mailtoHref} className="btn-primary-sm">
                <Send size={14} />
                <span>Open Email Draft</span>
              </a>
              <button type="button" className="btn-ghost-sm" onClick={copyEmail}>
                {copied ? <Check size={14} className="meta-icon-emerald" /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy Address'}</span>
              </button>
            </div>
          </div>

          <div className="contact-quick-grid">
            <a href={`mailto:${PROFILE.email}`} className="contact-quick-card">
              <Mail size={15} className="meta-icon-cyan" />
              <div>
                <span>Email</span>
                <strong>{PROFILE.email}</strong>
              </div>
            </a>

            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-quick-card">
              <Phone size={15} className="meta-icon-amber" />
              <div>
                <span>Phone</span>
                <strong>{PROFILE.phone}</strong>
              </div>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-quick-card"
            >
              <ArrowUpRight size={15} className="meta-icon-cyan" />
              <div>
                <span>LinkedIn</span>
                <strong>/in/subhan-shahid</strong>
              </div>
            </a>

            <a
              href={PROFILE.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-quick-card"
            >
              <FileText size={15} className="meta-icon-emerald" />
              <div>
                <span>Resume / CV</span>
                <strong>Download PDF</strong>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ContactModal({ isOpen, context, onClose, onNotify }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <ContactModalSheet
          key={context?.subject || 'default'}
          context={context}
          onClose={onClose}
          onNotify={onNotify}
        />
      )}
    </AnimatePresence>
  );
}
