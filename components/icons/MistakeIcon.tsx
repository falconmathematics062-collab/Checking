import React from 'react';

export const MistakeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"></path>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        <line x1="11" y1="8" x2="11" y2="12"></line>
        <line x1="11" y1="14" x2="11.01" y2="14"></line>
    </svg>
);