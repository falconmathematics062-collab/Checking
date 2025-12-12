
import React from 'react';

export const PaperIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 10.5v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h8"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <path d="M12 12h-1"></path>
        <path d="M12 16h-1"></path>
        <path d="M9 12h1"></path>
        <path d="M9 16h1"></path>
    </svg>
);
