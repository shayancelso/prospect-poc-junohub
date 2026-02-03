import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';

interface TourStep {
  target: string;
  title: string;
  content: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const tourSteps: TourStep[] = [
  {
    target: '[data-tour="sidebar"]',
    title: 'Navigation',
    content: 'Access all dashboard sections from the sidebar. Each view gives you deep insights into different aspects of your network.',
    position: 'right',
  },
  {
    target: '[data-tour="kpi-cards"]',
    title: 'Key Metrics',
    content: 'At a glance KPIs show you network health. Green trends are good, watch the amber and red indicators.',
    position: 'bottom',
  },
  {
    target: '[data-tour="location-grid"]',
    title: 'Location Status',
    content: 'Real-time status of all 11 locations. Click any location to drill down into detailed analytics.',
    position: 'top',
  },
  {
    target: '[data-tour="alerts"]',
    title: 'Alerts & Actions',
    content: 'Critical alerts that need your attention. Capacity issues, staff wellbeing concerns, and member churn risks.',
    position: 'left',
  },
];

interface OnboardingTourProps {
  active: boolean;
  onComplete: () => void;
}

export function OnboardingTour({ active, onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!active) return;

    const updatePosition = () => {
      const step = tourSteps[currentStep];
      const element = document.querySelector(step.target);
      if (element) {
        const rect = element.getBoundingClientRect();
        let top = rect.top;
        let left = rect.left;

        switch (step.position) {
          case 'right':
            left = rect.right + 16;
            top = rect.top + rect.height / 2 - 80;
            break;
          case 'bottom':
            top = rect.bottom + 16;
            left = rect.left + rect.width / 2 - 160;
            break;
          case 'top':
            top = rect.top - 180;
            left = rect.left + rect.width / 2 - 160;
            break;
          case 'left':
            left = rect.left - 336;
            top = rect.top + rect.height / 2 - 80;
            break;
        }

        setPosition({ top: Math.max(20, top), left: Math.max(20, left) });
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [active, currentStep]);

  if (!active) return null;

  const step = tourSteps[currentStep];
  const isLast = currentStep === tourSteps.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onComplete} />

      {/* Tooltip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed z-50 w-80 bg-white rounded-2xl shadow-xl border border-zinc-200 p-5"
          style={{ top: position.top, left: position.left }}
        >
          <button
            onClick={onComplete}
            className="absolute top-3 right-3 text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-juno-green bg-juno-green-light px-2 py-0.5 rounded-full">
                {currentStep + 1} of {tourSteps.length}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">{step.title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{step.content}</p>
          </div>

          <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-100">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </Button>
            <Button size="sm" onClick={handleNext} className="gap-1">
              {isLast ? 'Finish' : 'Next'}
              {!isLast && <ArrowRight className="w-3 h-3" />}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
