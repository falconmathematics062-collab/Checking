
import React from 'react';

export const NewLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="math-logo-gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38bdf8"/>
        <stop offset="0.5" stopColor="#8b5cf6"/>
        <stop offset="1" stopColor="#d946ef"/>
      </linearGradient>
    </defs>
    
    {/* Cube Frame (Hexagon) */}
    <path 
        d="M12 2L21 7V17L12 22L3 17V7L12 2Z" 
        stroke="url(#math-logo-gradient)" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
    
    {/* Inner Y (Cube Edges) */}
    <path 
        d="M12 12V22 M12 12L3 7 M12 12L21 7" 
        stroke="url(#math-logo-gradient)" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
    
    {/* Pi Symbol (Top Face) - Yellow */}
    <path 
        d="M9 5.5H15 M10.5 5.5V9 M13.5 5.5V9" 
        stroke="#fbbf24" 
        strokeWidth="1.8" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
    
    {/* Check Mark (Left Face) - Green */}
    <path 
        d="M5.5 14.5L7.5 16.5L10.5 12" 
        stroke="#4ade80" 
        strokeWidth="1.8" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
    
    {/* Sigma Symbol (Right Face) - Pink */}
    <path 
        d="M15.5 12.5H18.5L16 14.5L18.5 16.5H15.5" 
        stroke="#f472b6" 
        strokeWidth="1.8" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />

  </svg>
);
