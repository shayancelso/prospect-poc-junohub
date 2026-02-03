import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Users,
  Heart,
  MapPin,
  Video,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onStartTour: () => void;
}

const features = [
  {
    icon: LayoutDashboard,
    title: 'Network Overview',
    description: 'Real-time status across all 11 locations',
  },
  {
    icon: Users,
    title: 'Member Health',
    description: 'Engagement scoring & churn prediction',
  },
  {
    icon: Heart,
    title: 'Staff Wellbeing',
    description: 'Job Love Scores & burnout risk tracking',
  },
  {
    icon: Video,
    title: 'Virtual Care',
    description: '24/7 telemedicine analytics',
  },
  {
    icon: TrendingUp,
    title: 'Growth Planning',
    description: 'Data-driven expansion insights',
  },
];

export function WelcomeModal({ open, onClose, onStartTour }: WelcomeModalProps) {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step === 0) {
      setStep(1);
    } else {
      onClose();
      onStartTour();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-juno-green to-teal-500 flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <DialogTitle className="text-2xl">Welcome to JunoHub</DialogTitle>
                <DialogDescription className="text-base mt-2">
                  Your command center for network operations, member health, and staff wellbeing across all Juno locations.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-3 py-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-juno-green-light flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-juno-green" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900">{feature.title}</p>
                      <p className="text-xs text-zinc-500">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" onClick={handleSkip} className="flex-1">
                  Skip
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="tour"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-juno-peach to-amber-400 flex items-center justify-center mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <DialogTitle className="text-2xl">Take a Quick Tour?</DialogTitle>
                <DialogDescription className="text-base mt-2">
                  We'll walk you through the key features in under 2 minutes. You can always replay the tour using the "?" button in the sidebar.
                </DialogDescription>
              </DialogHeader>

              <div className="flex gap-3 pt-6">
                <Button variant="outline" onClick={handleSkip} className="flex-1">
                  Explore on My Own
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Start Tour
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
