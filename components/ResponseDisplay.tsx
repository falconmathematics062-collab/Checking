import React from 'react';
import { renderWithSuperscripts } from '../utils/textUtils';

interface ResponseDisplayProps {
  response: string;
  isLoading: boolean;
  error: string | null;
}

export const FormattedResponse: React.FC<{ text: string }> = ({ text }) => {
    // Split by the bold markdown, but keep the delimiters
    const parts = text.split(/(\*\*.*?\*\*)/g).filter(part => part.trim() !== '');

    return (
        <div className="text-slate-700 dark:text-slate-300 space-y-4 whitespace-pre-wrap leading-relaxed">
            {parts.map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    const label = part.slice(2, -2);
                    return (
                        <div key={index}>
                            <strong className="text-violet-600 dark:text-violet-400 font-semibold block mb-1 [text-shadow:0_0_8px_theme(colors.violet.500/20)] dark:[text-shadow:0_0_8px_theme(colors.violet.500/50)]">
                                {label}
                            </strong>
                        </div>
                    );
                }
                // Handle the text that comes after a bold label
                return <p key={index} className="pl-4 border-l-2 border-violet-400/30 dark:border-violet-500/30">{renderWithSuperscripts(part.trim())}</p>;
            })}
        </div>
    );
};


export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, isLoading, error }) => {
  return (
    <div 
      className="mt-6 border-t border-violet-200 dark:border-violet-500/30 pt-6 min-h-[150px]"
      aria-live="polite" 
      aria-atomic="true"
    >
      {isLoading && (
        <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
          <svg className="animate-spin h-8 w-8 text-violet-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-2 text-sm">Generating explanation...</p>
        </div>
      )}
      {error && <p className="text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-200 dark:border-red-500/30">{error}</p>}
      {!isLoading && !error && !response && (
         <div className="text-center text-slate-500 space-y-2 animate-fade-in">
          <h2 className="text-xl font-medium text-slate-700 dark:text-slate-300">Welcome to BrainBites!</h2>
          <p>Begin by selecting your class to see available chapters.</p>
          <p className="text-xs">Let's decode complexity, one bite at a time.</p>
        </div>
      )}
      {response && (
        <div className="bg-slate-50 dark:bg-slate-900/70 p-4 rounded-lg border border-violet-200 dark:border-violet-500/30 animate-fade-in">
            <FormattedResponse text={response} />
        </div>
      )}
    </div>
  );
};