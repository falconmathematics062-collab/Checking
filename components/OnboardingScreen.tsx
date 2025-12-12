import React, { useState } from 'react';
import { LearnIcon } from './icons/LearnIcon';
import { PracticeIcon } from './icons/PracticeIcon';
import { TrackIcon } from './icons/TrackIcon';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: <LearnIcon />,
    title: 'Learn Fast with BrainBites',
    description: 'Get complex math concepts explained in simple, bite-sized lessons.',
  },
  {
    icon: <PracticeIcon />,
    title: 'Practice Anytime, Anywhere',
    description: 'Access explanations on your phone, tablet, or computer.',
  },
  {
    icon: <TrackIcon />,
    title: 'Master Concepts Step-by-Step',
    description: 'Navigate topics chapter by chapter and build your confidence.',
  },
];

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center p-4 text-center animate-fade-in">
      <div className="w-full max-w-sm mx-auto">
        <div key={currentIndex} className="animate-slide-in">
          <div className="flex items-center justify-center h-40 w-40 mx-auto bg-slate-800/50 rounded-full mb-8">
            {currentSlide.icon}
          </div>
          <h2 className="text-3xl font-bold text-slate-100">{currentSlide.title}</h2>
          <p className="text-slate-400 mt-4 text-lg">{currentSlide.description}</p>
        </div>

        <div className="mt-12 flex items-center justify-center space-x-3">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-violet-500' : 'bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col space-y-4">
           <button
            onClick={handleNext}
            className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-lg text-white bg-gradient-to-r from-sky-500 to-violet-600 hover:from-sky-600 hover:to-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-violet-500 transition-all duration-300 transform hover:scale-[1.02]"
          >
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </button>
           <button
            onClick={onComplete}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;