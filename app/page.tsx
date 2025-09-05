'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { OnboardingCarousel } from '@/components/OnboardingCarousel';
import { DreamEntryForm } from '@/components/DreamEntryForm';
import { DreamList } from '@/components/DreamList';
import { DreamPatterns } from '@/components/DreamPatterns';
import { Settings } from '@/components/Settings';
import { Dream } from '@/lib/types';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState<'dreams' | 'patterns' | 'settings'>('dreams');
  const [dreams, setDreams] = useState<Dream[]>([]);

  useEffect(() => {
    setFrameReady();
    
    // Check if user has been onboarded
    const onboarded = localStorage.getItem('dream-weaver-onboarded');
    if (onboarded) {
      setIsOnboarded(true);
    }

    // Load dreams from localStorage
    const savedDreams = localStorage.getItem('dream-weaver-dreams');
    if (savedDreams) {
      try {
        setDreams(JSON.parse(savedDreams));
      } catch (error) {
        console.error('Error loading dreams:', error);
      }
    }
  }, [setFrameReady]);

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    localStorage.setItem('dream-weaver-onboarded', 'true');
  };

  const handleDreamSubmit = (dream: Dream) => {
    const updatedDreams = [dream, ...dreams];
    setDreams(updatedDreams);
    localStorage.setItem('dream-weaver-dreams', JSON.stringify(updatedDreams));
  };

  if (!isOnboarded) {
    return <OnboardingCarousel onComplete={handleOnboardingComplete} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dreams':
        return (
          <div className="py-6 space-y-6">
            <DreamEntryForm onDreamSubmit={handleDreamSubmit} />
            <DreamList dreams={dreams} />
          </div>
        );
      case 'patterns':
        return (
          <div className="py-6">
            <DreamPatterns />
          </div>
        );
      case 'settings':
        return (
          <div className="py-6">
            <Settings />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}
