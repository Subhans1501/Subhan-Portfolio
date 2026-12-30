import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResearchSection from './components/ResearchSection';
import ProjectsSection from './components/ProjectsSection';
import ModelsSection from './components/ModelsSection';
import ExperienceSection from './components/ExperienceSection';
import StackArchitectureSection from './components/StackArchitectureSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';
import usePortfolioLiveStats from './hooks/usePortfolioLiveStats';

const Background3D = lazy(() => import('./components/Background3D'));

export default function App() {
  const liveStats = usePortfolioLiveStats();
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactContext, setContactContext] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const notify = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openContact = (ctx = null) => {
    setContactContext(ctx);
    setContactOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="portfolio-app">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-glow ambient-glow-cyan" />
        <div className="ambient-glow ambient-glow-amber" />
        <Suspense fallback={null}>
          <Background3D />
        </Suspense>
      </div>

      <Navbar
        onOpenContact={() => openContact()}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="portfolio-main">
        <Hero onOpenContact={openContact} liveStats={liveStats} onNotify={notify} />
        <ResearchSection onOpenContact={openContact} />
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
          liveStats={liveStats}
        />
        <ModelsSection liveStats={liveStats} />
        <ExperienceSection />
        <StackArchitectureSection />
      </main>

      <ContactSection onOpenContact={openContact} onNotify={notify} />

      <ProjectModal
        project={selectedProject}
        onSelectProject={(project) => setSelectedProject(project)}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        context={contactContext}
        onClose={() => setContactOpen(false)}
        onNotify={notify}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenContact={openContact}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
