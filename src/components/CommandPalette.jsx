import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  Code2,
  Cpu,
  FileText,
  Mail,
  Search,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  HF_MODELS,
  PROFILE,
  RESEARCH_TRACKS,
} from '../data/portfolioData';

function CommandPaletteSheet({ onClose, onSelectProject, onOpenContact }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const list = [
      {
        id: 'action-cv',
        group: 'Quick Actions',
        title: 'Download Latest Curriculum Vitae (PDF)',
        meta: '2-Page Research & Engineering CV',
        icon: FileText,
        run: () => window.open(PROFILE.links.cv, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'action-contact',
        group: 'Quick Actions',
        title: 'Contact Subhan / Discuss Research',
        meta: PROFILE.email,
        icon: Mail,
        run: () => onOpenContact(),
      },
      ...RESEARCH_TRACKS.map((t) => ({
        id: `track-${t.id}`,
        group: 'Ongoing Research',
        title: `${t.code} — ${t.stage}`,
        meta: t.title,
        icon: Cpu,
        run: () => {
          const el = document.getElementById('research');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      })),
      ...FEATURED_PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        group: 'Flagship Projects',
        title: proj.title,
        meta: `${proj.category} · ${proj.badge}`,
        icon: Code2,
        run: () => onSelectProject(proj),
      })),
      ...HF_MODELS.slice(0, 6).map((m) => ({
        id: `hf-${m.id}`,
        group: 'Hugging Face Models',
        title: m.id,
        meta: m.tag,
        icon: Box,
        run: () => window.open(m.url, '_blank', 'noopener,noreferrer'),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return list.slice(0, 12);
    return list.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, onSelectProject, onOpenContact]);

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && items.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowUp' && items.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === 'Enter' && items.length > 0) {
        e.preventDefault();
        const chosen = items[safeIndex];
        if (chosen) {
          onClose();
          chosen.run();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, items, safeIndex]);

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label="Quick navigation">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-backdrop"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -12 }}
        transition={{ duration: 0.16 }}
        className="cmd-palette-sheet"
      >
        <div className="cmd-input-row">
          <Search size={16} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to research tracks, projects, Hugging Face models, or CV..."
          />
          <button
            type="button"
            className="modal-close-btn small"
            onClick={onClose}
            aria-label="Close palette"
          >
            <X size={15} />
          </button>
        </div>

        <div className="cmd-results-list">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const highlighted = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                className={`cmd-result-row ${highlighted ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onClose();
                  item.run();
                }}
              >
                <span className="cmd-result-icon">
                  <Icon size={15} />
                </span>
                <span className="cmd-result-copy">
                  <strong>{item.title}</strong>
                  <small>{item.meta}</small>
                </span>
                <span className="cmd-result-group">{item.group}</span>
                <ArrowRight size={14} className="cmd-result-arrow" />
              </button>
            );
          })}

          {items.length === 0 && (
            <div className="archive-empty">No matches for “{query}”.</div>
          )}
        </div>

        <div className="cmd-footer-hints">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>ESC</kbd> Close</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onOpenContact,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <CommandPaletteSheet
          onClose={onClose}
          onSelectProject={onSelectProject}
          onOpenContact={onOpenContact}
        />
      )}
    </AnimatePresence>
  );
}
