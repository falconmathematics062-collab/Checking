import React from 'react';

export const FormulaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <path d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.2 3.2-3.2"></path>
        <path d="M9 11h4"></path>
    </svg>
);