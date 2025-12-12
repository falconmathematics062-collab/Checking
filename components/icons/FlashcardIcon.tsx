import React from 'react';

export const FlashcardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="5" width="14" height="16" rx="2" ry="2"></rect>
        <path d="M6 3h12a2 2 0 0 1 2 2v12"></path>
    </svg>
);