import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { syllabus } from '../data/pucMathSyllabus';
import { generateFormulaSheet } from '../services/geminiService';
import { FormulaDisplay } from './FormulaDisplay';
import { LoaderIcon } from './icons/LoaderIcon';
import { UserFocus } from '../App';

type Step = 'SELECTION' | 'DISPLAYING';

export const FormulaScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
    const [step, setStep] = useState<Step>('SELECTION');
    const classLevel = '11'; // Hardcoded
    const [chapters, setChapters] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [formulaSheet, setFormulaSheet] = useState<string>('');
    const [currentTopic, setCurrentTopic] = useState<string>('');

    useEffect(() => {
        setChapters(Object.keys(syllabus[classLevel]));
    }, []);

    const handleFetchFormulas = async (chapter: string) => {
        setCurrentTopic(chapter);
        setIsLoading(true);
        setError(null);
        setFormulaSheet('');
        setStep('DISPLAYING');
        
        if (chapter !== 'All Chapters') {
            onUpdateFocus({ classLevel, chapter, topic: '' });
        }

        try {
            const sheet = await generateFormulaSheet(classLevel, chapter);
            setFormulaSheet(sheet);
        } catch (err) {
            setError('Sorry, something went wrong while generating the formula sheet. Please try again.');
            // Go back to selection on error
            setStep('SELECTION');
        } finally {
            setIsLoading(false);
        }
    };

    const renderContent = () => {
        switch (step) {
            case 'SELECTION':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">Select Topic</label>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                             <button type="button" onClick={() => handleFetchFormulas('All Chapters')} className="selection-card selected col-span-2 md:col-span-3">All Chapters</button>
                            {chapters.map(chap => <button type="button" key={chap} onClick={() => handleFetchFormulas(chap)} className={`selection-card ${chap === initialFocus?.chapter ? 'selected' : ''}`}>{chap}</button>)}
                        </div>
                    </div>
                );
            case 'DISPLAYING':
                return (
                     <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400">{currentTopic} Formulas</h3>
                            <button type="button" onClick={() => { setFormulaSheet(''); setStep('SELECTION'); }} className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors">‹ Back to Selection</button>
                        </div>
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 min-h-[300px]">
                                <LoaderIcon />
                                <p className="mt-2 text-sm">Generating formulas...</p>
                            </div>
                        ) : error ? (
                             <p className="text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-200 dark:border-red-500/30">{error}</p>
                        ) : (
                           <div className="bg-slate-50 dark:bg-slate-900/70 p-4 rounded-lg border border-violet-200 dark:border-violet-500/30">
                                <FormulaDisplay sheet={formulaSheet} />
                           </div>
                        )}
                    </div>
                )
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24">
            <Header />
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 p-[1.5px] shadow-2xl shadow-violet-500/20 animated-gradient-border">
                <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px]">
                    <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Formula Sheets</h2>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};