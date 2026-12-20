import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Preloader } from './components/Preloader';
import { ScrollProgressHUD } from './components/ScrollProgressHUD';
import { ScrollDivider } from './components/ScrollDivider';
import { AmbientScrollOrbs } from './components/ScrollChoreography';
import { KineticMarquee } from './components/KineticMarquee';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { GitHubSection } from './components/GitHubSection';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const handleStartReveal = useCallback(() => setReady(true), []);
  const handleComplete = useCallback(() => setReady(true), []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="ambient-backdrop relative min-h-screen w-full">
        {/* Skip to content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[210] focus:rounded-full focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:bg-indigo-500 focus:text-white"
        >
          Skip to main content
        </a>

        <Preloader onStartReveal={handleStartReveal} onComplete={handleComplete} />

        <AmbientScrollOrbs />
        <ScrollProgressHUD />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <Hero
            theme={theme}
            ready={ready}
            onOpenResume={() => setResumeOpen(true)}
          />
          <KineticMarquee
            label="Core AI and engineering stack"
            items={[
              'Python',
              'FastAPI',
              'RAG Systems',
              'Natural Language Processing',
              'Federated Learning',
              'Flower',
              'SHAP',
              'LIME',
              'Scikit-learn',
              'XGBoost',
              'OpenCV',
              'PostgreSQL',
              'Flask',
              'SQL',
            ]}
          />
          <About />
          <ScrollDivider />
          <Skills />
          <ScrollDivider />
          <Experience />
          <ScrollDivider />
          <Projects />
          <KineticMarquee
            reverse
            baseVelocity={-1.45}
            label="Focus domains"
            items={[
              'FORENSIQ',
              'FedCredit',
              'Multimodal Fake Media Detection',
              'Multi-Cloud File Backup',
              'PECS Assessment Platform',
              'Explainable AI',
              'Data Preprocessing',
              'Fuzzy Logic',
            ]}
          />
          <GitHubSection />
          <ScrollDivider />
          <Education />
          <ScrollDivider />
          <Contact onToast={showToast} />
        </main>

        <Footer onOpenResume={() => setResumeOpen(true)} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <Toast message={toast} />
      </div>
    </MotionConfig>
  );
}
