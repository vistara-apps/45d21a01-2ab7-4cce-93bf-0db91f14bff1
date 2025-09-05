'use client';

import { useState } from 'react';
import { ChevronRight, Brain, Shield, TrendingUp, Sparkles } from 'lucide-react';

interface OnboardingCarouselProps {
  onComplete: () => void;
}

export function OnboardingCarousel({ onComplete }: OnboardingCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: <Brain className="w-12 h-12 text-white" />,
      title: "Welcome to Dream Weaver",
      description: "Unlock the mysteries of your subconscious mind with AI-powered dream interpretation.",
      gradient: "from-primary to-accent"
    },
    {
      icon: <Shield className="w-12 h-12 text-white" />,
      title: "Privacy First",
      description: "Your dreams are encrypted and stored securely. Only you have access to your personal insights.",
      gradient: "from-accent to-primary"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-white" />,
      title: "Track Patterns",
      description: "Discover recurring themes and connect your dreams to your waking life experiences.",
      gradient: "from-primary to-accent"
    },
    {
      icon: <Sparkles className="w-12 h-12 text-white" />,
      title: "Start Your Journey",
      description: "Begin recording your dreams and unlock insights about your inner world.",
      gradient: "from-accent to-primary"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-sm w-full text-center">
        {/* Icon */}
        <div className={`w-24 h-24 bg-gradient-to-r ${currentSlideData.gradient} rounded-full flex items-center justify-center mx-auto mb-8 animate-float`}>
          {currentSlideData.icon}
        </div>

        {/* Content */}
        <h1 className="text-2xl font-bold text-text-primary mb-4">
          {currentSlideData.title}
        </h1>
        
        <p className="text-text-secondary leading-relaxed mb-8">
          {currentSlideData.description}
        </p>

        {/* Progress Dots */}
        <div className="flex justify-center space-x-2 mb-8">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentSlide 
                  ? 'bg-primary w-6' 
                  : 'bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={nextSlide}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          <span>
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
