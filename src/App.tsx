import { useEffect, useState, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FluidWaveFeatures from './components/FluidWaveFeatures';
import InteractiveTestimonials from './components/InteractiveTestimonials';
import PricingSection from './components/PricingSection';
import FunkyCtaAndFooter from './components/FunkyCtaAndFooter';
import {
  InteractiveDemoModal,
  ActionFormModal,
  type PlanSelectionPayload,
} from './components/InteractiveModals';

const SECTION_IDS = ['beranda', 'keunggulan', 'testimoni', 'harga', 'kontak'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [transitionBanner, setTransitionBanner] = useState<boolean>(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [formModal, setFormModal] = useState<{
    open: boolean;
    mode: 'trial' | 'contact' | 'plan';
    plan: PlanSelectionPayload | null;
  }>({
    open: false,
    mode: 'trial',
    plan: null,
  });

  // Track visible section cleanly for top navigation indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Fluid smooth page navigation with subtle liquid wave transition sweep
  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    setTransitionBanner(true);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      setTransitionBanner(false);
    }, 340);
  }, []);

  const openTrialModal = () =>
    setFormModal({ open: true, mode: 'trial', plan: null });

  const openContactModal = () =>
    setFormModal({ open: true, mode: 'contact', plan: null });

  const handleSelectPlan = (payload: PlanSelectionPayload) =>
    setFormModal({ open: true, mode: 'plan', plan: payload });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FDF8EC] text-[#1E1B18]">
        {/* Subtle fluid wave sweep overlay during section transitions */}
        <AnimatePresence>
          {transitionBanner && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0, opacity: 0.9 }}
              animate={{ scaleY: 1, opacity: 0.22 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none fixed inset-x-0 top-0 z-50 h-24 origin-top bg-gradient-to-b from-[#3A1078] via-[#FF2D95]/60 to-transparent"
            />
          )}
        </AnimatePresence>

        <Navbar
          onOpenStartModal={openTrialModal}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <main>
          <HeroSection
            onOpenStartModal={openTrialModal}
            onOpenDemoModal={() => setDemoOpen(true)}
          />
          <FluidWaveFeatures />
          <InteractiveTestimonials />
          <PricingSection onSelectPlan={handleSelectPlan} />
          <FunkyCtaAndFooter
            onOpenContactModal={openContactModal}
            onNavigate={handleNavigate}
          />
        </main>

        <InteractiveDemoModal
          open={demoOpen}
          onClose={() => setDemoOpen(false)}
          onStartTrial={openTrialModal}
        />

        <ActionFormModal
          open={formModal.open}
          mode={formModal.mode}
          selectedPlan={formModal.plan}
          onClose={() =>
            setFormModal((prev) => ({ ...prev, open: false }))
          }
        />
      </div>
    </MotionConfig>
  );
}
