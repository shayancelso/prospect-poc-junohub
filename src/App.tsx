import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { WelcomeModal } from '@/components/shared/WelcomeModal';
import { OnboardingTour } from '@/components/shared/OnboardingTour';
import { TooltipProvider } from '@/components/ui/tooltip';
import { NetworkOverview } from '@/pages/NetworkOverview';
import { Members } from '@/pages/Members';
import { StaffWellbeing } from '@/pages/StaffWellbeing';
import { Locations } from '@/pages/Locations';
import { VirtualCare } from '@/pages/VirtualCare';
import { GrowthPlanning } from '@/pages/GrowthPlanning';

const STORAGE_KEY = 'junohub-onboarding-complete';

function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    const onboardingComplete = localStorage.getItem(STORAGE_KEY);
    if (!onboardingComplete) {
      setShowWelcome(true);
    }
  }, []);

  const handleCloseWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem(STORAGE_KEY, 'true');
  };

  const handleStartTour = () => {
    setShowTour(true);
  };

  const handleCompleteTour = () => {
    setShowTour(false);
    localStorage.setItem(STORAGE_KEY, 'true');
  };

  const handleReplayTour = () => {
    setShowWelcome(true);
  };

  return (
    <TooltipProvider delayDuration={200}>
      <BrowserRouter>
        <div className="flex h-screen overflow-hidden bg-[#FAFAF8]">
          <div data-tour="sidebar">
            <Sidebar onHelpClick={handleReplayTour} />
          </div>
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<NetworkOverview />} />
              <Route path="/members" element={<Members />} />
              <Route path="/staff" element={<StaffWellbeing />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/virtual-care" element={<VirtualCare />} />
              <Route path="/growth" element={<GrowthPlanning />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>

        <WelcomeModal
          open={showWelcome}
          onClose={handleCloseWelcome}
          onStartTour={handleStartTour}
        />

        <OnboardingTour active={showTour} onComplete={handleCompleteTour} />
      </BrowserRouter>
    </TooltipProvider>
  );
}

export default App;
