
import React from 'react';
import { NewLogoIcon } from './icons/NewLogoIcon';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center animate-fade-in">
      <NewLogoIcon className="w-32 h-32" />
      <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-400 to-violet-400 text-transparent bg-clip-text mt-4 [text-shadow:0_0_15px_theme(colors.violet.500/50)]">
        BrainBites
      </h1>
      <p className="mt-4 text-xl text-slate-400">Welcome to BrainBites</p>
      <p className="mt-2 text-sm text-slate-500">
        developed by <strong>Ayesha Tabani</strong>, <strong>Fariya khanum</strong>, <strong>Mohima khatun</strong>
      </p>
    </div>
  );
};

export default SplashScreen;
