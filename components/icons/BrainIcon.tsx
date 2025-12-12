import React from 'react';

export const BrainIcon: React.FC = () => (
  <div className="relative w-32 h-32">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path d="M6.5 11C4.5 12 4.5 13.5 6.5 14.5C8.5 15.5 8 18 6.5 19C5 20 2 21 2 18C2 15 4 13.5 6 12.5" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17.5 11C19.5 12 19.5 13.5 17.5 14.5C15.5 15.5 16 18 17.5 19C19 20 22 21 22 18C22 15 20 13.5 18 12.5" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 4C10.5 4 9 4.5 8.5 6C7.5 8.5 8 11.5 8.5 13C9 14.5 10 16.5 12 16.5C14 16.5 15 14.5 15.5 13C16 11.5 16.5 8.5 15.5 6C15 4.5 13.5 4 12 4Z" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 16.5V20" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 10C8.5 10 8 10.5 8.5 11" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 10C15.5 10 16 10.5 15.5 11" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.5 6C7.5 5 8 2.5 10 3" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.5 6C16.5 5 16 2.5 14 3" stroke="url(#brain-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <defs>
        <linearGradient id="brain-gradient" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8"/>
          <stop offset="1" stopColor="#8b5cf6"/>
        </linearGradient>
      </defs>
    </svg>
    <div className="absolute top-0 right-0 w-8 h-8">
      <svg viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400 sparkle-1 w-full h-full">
        <path d="M12 2L9 9L2 12L9 15L12 22L15 15L22 12L15 9L12 2Z"/>
      </svg>
    </div>
    <div className="absolute bottom-4 left-0 w-6 h-6">
      <svg viewBox="0 0 24 24" fill="currentColor" className="text-sky-400 sparkle-2 w-full h-full">
         <path d="M12 2L9 9L2 12L9 15L12 22L15 15L22 12L15 9L12 2Z"/>
      </svg>
    </div>
     <div className="absolute bottom-8 right-2 w-5 h-5">
      <svg viewBox="0 0 24 24" fill="currentColor" className="text-violet-500 sparkle-3 w-full h-full">
         <path d="M12 2L9 9L2 12L9 15L12 22L15 15L22 12L15 9L12 2Z"/>
      </svg>
    </div>
  </div>
);