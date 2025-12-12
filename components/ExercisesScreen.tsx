import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { exercises as exercisesData } from '../data/pucMathExercises';
import { syllabus } from '../data/pucMathSyllabus';
import { UserFocus } from '../App';
import { renderWithSuperscripts } from '../utils/textUtils';
import { generateStepByStepSolution } from '../services/geminiService';
import { SparkleIcon } from './icons/SparkleIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { FormattedResponse } from './ResponseDisplay';

type Step = 'CHAPTER' | 'EXERCISE' | 'QUESTIONS';

interface ExerciseState {
    chapter: string;
    exerciseName: string;
}

export const ExercisesScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
    const [step, setStep] = useState<Step>('CHAPTER');
    const classLevel = '11';
    const [chapters, setChapters] = useState<string[]>([]);
    const [selectedChapter, setSelectedChapter] = useState(initialFocus?.chapter || '');
    const [exercisesList, setExercisesList] = useState<any[]>([]);
    const [selectedExercise, setSelectedExercise] = useState<any>(null);
    
    // AI Solution states
    const [loadingQuestionIndex, setLoadingQuestionIndex] = useState<number | null>(null);
    const [aiSolutions, setAiSolutions] = useState<Record<number, string>>({});
    const [error, setError] = useState<string | null>(null);
    const [expandedSolutions, setExpandedSolutions] = useState<Record<number, boolean>>({});

    useEffect(() => {
        setChapters(Object.keys(syllabus[classLevel]));
    }, []);

    useEffect(() => {
        if (selectedChapter && exercisesData[classLevel][selectedChapter]) {
            setExercisesList(exercisesData[classLevel][selectedChapter]);
        } else {
            setExercisesList([]);
        }
    }, [selectedChapter]);

    const handleSelectChapter = (chapter: string) => {
        setSelectedChapter(chapter);
        if (exercisesData[classLevel][chapter]) {
            setStep('EXERCISE');
        } else {
             // Handle case where no exercises exist for chapter
             // For now, we just stay or show empty
             setStep('EXERCISE');
        }
        onUpdateFocus({ classLevel, chapter, topic: '' });
    };

    const handleSelectExercise = (exercise: any) => {
        setSelectedExercise(exercise);
        setStep('QUESTIONS');
        setAiSolutions({});
        setExpandedSolutions({});
    };

    const handleGenerateSolution = async (questionText: string, index: number) => {
        setLoadingQuestionIndex(index);
        setError(null);
        try {
            const solution = await generateStepByStepSolution(questionText, selectedChapter, classLevel);
            setAiSolutions(prev => ({ ...prev, [index]: solution }));
        } catch (err) {
            setError("Failed to generate solution. Please try again.");
        } finally {
            setLoadingQuestionIndex(null);
        }
    };

    const toggleSolution = (index: number) => {
        setExpandedSolutions(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const renderContent = () => {
        switch (step) {
            case 'CHAPTER':
                return (
                    <div className="animate-fade-in space-y-4">
                        <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400 mb-4">Select Chapter</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {chapters.map(chap => (
                                <button 
                                    key={chap} 
                                    onClick={() => handleSelectChapter(chap)} 
                                    className={`selection-card text-left ${selectedChapter === chap ? 'selected' : ''}`}
                                >
                                    {chap}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'EXERCISE':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400">{selectedChapter}</h3>
                            <button onClick={() => setStep('CHAPTER')} className="text-sm text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300">‹ Back</button>
                        </div>
                        {exercisesList.length > 0 ? (
                            <div className="grid grid-cols-1 gap-3">
                                {exercisesList.map((ex, idx) => (
                                    <button 
                                        key={idx} 
                                        onClick={() => handleSelectExercise(ex)} 
                                        className="selection-card text-left p-4 flex justify-between items-center"
                                    >
                                        <span className="font-medium text-lg">{ex.name}</span>
                                        <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded-full">{ex.questions.length} Qs</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-slate-500 dark:text-slate-400 py-10">No exercises found for this chapter yet.</p>
                        )}
                    </div>
                );
            case 'QUESTIONS':
                return (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-sky-600 dark:text-sky-400">{selectedExercise.name}</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedChapter}</p>
                            </div>
                            <button onClick={() => setStep('EXERCISE')} className="text-sm text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300">‹ Back</button>
                        </div>

                        <div className="space-y-6">
                            {selectedExercise.questions.map((q: any, idx: number) => {
                                const isAiGenerated = !!aiSolutions[idx];
                                const isExpanded = !!expandedSolutions[idx];
                                const solutionToShow = isAiGenerated ? aiSolutions[idx] : q.solution;

                                return (
                                    <div key={idx} className="bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">
                                        <p className="text-slate-800 dark:text-slate-200 font-medium mb-4 whitespace-pre-wrap leading-relaxed">
                                            {renderWithSuperscripts(q.question)}
                                        </p>

                                        <div className="flex gap-3 mb-4">
                                            <button 
                                                onClick={() => toggleSolution(idx)}
                                                className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                                            >
                                                {isExpanded ? 'Hide Answer' : 'View Answer'}
                                            </button>
                                            
                                            {!isAiGenerated && (
                                                <button 
                                                    onClick={() => handleGenerateSolution(q.question, idx)}
                                                    disabled={loadingQuestionIndex === idx}
                                                    className="px-4 py-2 rounded-lg bg-violet-100 dark:bg-violet-600/20 border border-violet-300 dark:border-violet-500/50 text-violet-700 dark:text-violet-300 text-sm font-medium hover:bg-violet-200 dark:hover:bg-violet-600/30 transition-colors flex items-center gap-2"
                                                >
                                                    {loadingQuestionIndex === idx ? <LoaderIcon /> : <SparkleIcon className="w-4 h-4 text-violet-600 dark:text-violet-400" />}
                                                    Step-by-Step Solution
                                                </button>
                                            )}
                                        </div>

                                        {isExpanded && (
                                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/50 animate-fade-in">
                                                {isAiGenerated ? (
                                                     <div className="bg-violet-50 dark:bg-violet-900/10 p-4 rounded-lg border border-violet-200 dark:border-violet-500/20">
                                                        <div className="flex items-center gap-2 mb-2 text-violet-600 dark:text-violet-400 text-sm font-bold">
                                                            <SparkleIcon className="w-4 h-4" />
                                                            AI Explanation
                                                        </div>
                                                        <FormattedResponse text={solutionToShow} />
                                                     </div>
                                                ) : (
                                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-4 rounded-lg text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                                                        {renderWithSuperscripts(solutionToShow)}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        
                                        {/* Auto-expand AI solution when generated */}
                                        {isAiGenerated && !isExpanded && (
                                             <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/50 animate-fade-in">
                                                <div className="bg-violet-50 dark:bg-violet-900/10 p-4 rounded-lg border border-violet-200 dark:border-violet-500/20">
                                                    <div className="flex items-center gap-2 mb-2 text-violet-600 dark:text-violet-400 text-sm font-bold">
                                                        <SparkleIcon className="w-4 h-4" />
                                                        AI Explanation
                                                    </div>
                                                    <FormattedResponse text={solutionToShow} />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24">
            <Header />
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 p-[1.5px] shadow-2xl shadow-emerald-500/20 animated-gradient-border">
                <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px]">
                    <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8 flex items-center justify-center gap-2">
                        Textbook Exercises
                    </h2>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};