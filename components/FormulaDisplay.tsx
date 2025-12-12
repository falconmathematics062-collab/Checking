import React from 'react';
import { renderWithSuperscripts } from '../utils/textUtils';

interface FormulaDisplayProps {
  sheet: string;
}

export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({ sheet }) => {
  const lines = sheet.split('\n');

  return (
    <div className="text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed animate-fade-in">
      {lines.map((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine.startsWith('### ')) {
          return (
            <h3 key={index} className="text-xl font-bold text-sky-600 dark:text-sky-400 pt-4 border-t border-slate-200 dark:border-slate-700 first:pt-0 first:border-t-0">
              {trimmedLine.substring(4)}
            </h3>
          );
        }
        if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
          return (
            <strong key={index} className="text-violet-600 dark:text-violet-400 font-semibold block mt-2">
              {trimmedLine.substring(2, trimmedLine.length - 2)}
            </strong>
          );
        }
        if (trimmedLine.startsWith('- ')) {
           return <p key={index} className="pl-6">{renderWithSuperscripts(trimmedLine)}</p>;
        }
        if (trimmedLine) {
          // Replace backticks with a styled code-like element for better visual distinction
          const parts = trimmedLine.split(/(`[^`]+`)/g);
          return (
            <p key={index} className="pl-4 whitespace-pre-wrap">
              {parts.map((part, i) =>
                part.startsWith('`') && part.endsWith('`') ? (
                  <code key={i} className="bg-slate-100 dark:bg-slate-700/50 text-sky-700 dark:text-sky-300 rounded px-1.5 py-0.5 font-mono text-sm border border-slate-200 dark:border-slate-600">
                    {part.slice(1, -1)}
                  </code>
                ) : (
                  renderWithSuperscripts(part)
                )
              )}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
};