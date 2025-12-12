import React from 'react';
import { syllabus } from '../data/pucMathSyllabus';

// --- Components ---

// A simple placeholder for a user avatar
const UserAvatar: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 dark:text-slate-400">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

const StatCard: React.FC<{ label: string; value: string; colorClass: string }> = ({ label, value, colorClass }) => (
    <div className={`stat-card ${colorClass}`}>
        <p className="text-sm text-slate-700 dark:text-slate-300">{label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
    </div>
);

const ProgressRing: React.FC<{ percentage: number; colorId: string }> = ({ percentage, colorId }) => {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
            <defs>
                <linearGradient id="progressGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="progressGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#4ade80" />
                </linearGradient>
            </defs>
            <circle
                className="text-slate-300 dark:text-slate-700"
                strokeWidth="10"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="60"
                cy="60"
            />
            <circle
                className="progress-ring__circle"
                strokeWidth="10"
                stroke={`url(#${colorId})`}
                fill="transparent"
                r={radius}
                cx="60"
                cy="60"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />
        </svg>
    );
};


// --- Main Profile Screen ---

export const ProfileScreen: React.FC = () => {
    // --- Data Calculation (placeholders for real user data) ---
    const totalClass11Topics = Object.values(syllabus['11']).flat().length;
    const completedClass11Topics = 35; // Placeholder
    const progress11 = Math.round((completedClass11Topics / totalClass11Topics) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24 animate-fade-in">
      <header className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400 text-transparent bg-clip-text [text-shadow:0_0_15px_theme(colors.violet.500/20)] dark:[text-shadow:0_0_15px_theme(colors.violet.500/50)]">
          Your Profile
        </h1>
      </header>
      
      <main className="flex flex-col items-center gap-10">
        {/* Profile Picture */}
        <div className="p-1.5 rounded-full animated-pastel-border">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-full">
            <UserAvatar />
          </div>
        </div>

        {/* Stats */}
        <div className="w-full grid grid-cols-3 gap-3 text-center">
            <StatCard label="Current XP" value="1,250" colorClass="bg-violet-100 dark:bg-violet-500/10" />
            <StatCard label="Streak" value="12 Days" colorClass="bg-sky-100 dark:bg-sky-500/10" />
            <StatCard label="Mastered" value="57 Topics" colorClass="bg-emerald-100 dark:bg-emerald-500/10" />
        </div>
        
        {/* Progress Dashboard */}
        <div className="w-full">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">Syllabus Progress</h2>
            <div className="flex justify-center">
                
                {/* Class 11 Progress */}
                <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center text-center max-w-xs w-full shadow-lg">
                    <div className="relative">
                        <ProgressRing percentage={progress11} colorId="progressGradient1" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-bold text-slate-800 dark:text-white">{progress11}%</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mt-4">Class 11</h3>
                    <p className="text-slate-500 dark:text-slate-400">{completedClass11Topics} / {totalClass11Topics} Topics</p>
                </div>

            </div>
        </div>

        {/* Button */}
        <button
            className="w-full max-w-sm flex items-center justify-center px-4 py-3 font-bold rounded-full text-white bg-gradient-to-r from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 candy-button"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M12 2.69l.34 2.03 2.03.34-2.03.34-.34 2.03-.34-2.03-2.03-.34 2.03.34L12 2.69zM21.12 15.65l-2.03.34-1.02 1.7-1.02-1.7-2.03-.34 2.03-.34 1.02-1.7 1.02 1.7 2.03.34zM2.88 15.65l2.03.34 1.02 1.7 1.02-1.7 2.03-.34-2.03-.34-1.02-1.7-1.02 1.7-2.03.34z"></path><path d="m12 18.97-.34-2.03-2.03-.34 2.03-.34.34-2.03.34 2.03 2.03.34-2.03.34-.34 2.03z"></path></svg>
            Customise Theme
        </button>
      </main>
    </div>
  );
};