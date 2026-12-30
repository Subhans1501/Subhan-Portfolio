import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="toast-banner"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={16} className="meta-icon-emerald" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
