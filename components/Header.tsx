import React from 'react';
import { NewLogoIcon } from './icons/NewLogoIcon';

export const Header: React.FC = () => (
  <header className="text-center">
    <div className="flex items-center justify-center gap-2 mb-1">
      <NewLogoIcon className="w-12 h-12" />
      <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400 text-transparent bg-clip-text [text-shadow:0_0_15px_theme(colors.violet.500/20)] dark:[text-shadow:0_0_15px_theme(colors.violet.500/50)]">
        BrainBites
      </h1>
    </div>
    <p className="text-lg text-slate-600 dark:text-slate-400">
      Small Bites of Maths, Big Brain Power
    </p>
  </header>
);