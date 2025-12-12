import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { syllabus } from '../data/pucMathSyllabus';
import { generatePreviousYearQuestions, PreviousYearQuestion } from '../services/geminiService';
import { LoaderIcon } from './icons/LoaderIcon';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { UserFocus } from '../App';
import { renderWithSuperscripts } from '../utils/textUtils';

type Step = 'CHAPTER' | 'DISPLAYING';

const getInitialState = (initialFocus: UserFocus | null) => {
    // Force Class 11
    if (initialFocus) {
        return {
            step: 'CHAPTER' as Step,
            chapters: Object.keys(syllabus['11']),
        };
    }
    return {
        step: 'CHAPTER' as Step,
        chapters: Object.keys(syllabus['11']),
    };
};

const QuestionCard: React.FC<{ question: PreviousYearQuestion; index: number; total: number }> = ({ question, index, total }) => {
    const [showSolution, setShowSolution] = useState(false);
    const [hintLevel, setHintLevel] = useState(0);
    const solutionSteps = question.solution.split('\n').filter(step => step.trim() !== '');

    const hintLabels = ["Very Light Hint", "Medium Hint", "Strong Hint", "Full Step"];
    const hintColors = ["text-sky-600 dark:text-sky-300", "text-blue-600 dark:text-blue-300", "text-violet-600 dark:text-violet-300", "text-emerald-600 dark:text-emerald-300"];

    const handleRevealHint = () => {
        if (hintLevel < 4) {
            setHintLevel(prev => prev + 1);
        }
    };

    return (
        <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span>Question {index + 1}</span>
                <div className="flex gap-2">
                    <span className="font-semibold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded-full">{question.marks} Mark{question.marks > 1 ? 's' : ''}</span>
                    <span className="font-semibold bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 px-2 py-0.5 rounded-full">{question.year}</span>
                </div>
            </div>
            <p className="text-slate-800 dark:text-slate-300 whitespace-pre-wrap">{renderWithSuperscripts(question.question)}</p>
            
            {/* Hint Section */}
            {!showSolution && (
                <div className="my-3">
                    {hintLevel > 0 && (
                        <div className="flex flex-col gap-2 mb-3">
                            {Array.from({ length: hintLevel }).map((_, idx) => (
                                <div key={idx} className="bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 p-2.5 rounded-md text-sm animate-fade-in">
                                    <span className={`font-semibold block mb-0.5 text-xs ${hintColors[idx]}`}>{hintLabels[idx]}</span>
                                    <p className="text-slate-600 dark:text-slate-300 text-xs">{renderWithSuperscripts(question.hints?.[idx])}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {hintLevel < 4 && (
                        <button 
                            onClick={handleRevealHint}
                            className="flex items-center gap-2 text-xs font-medium text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300 transition-colors"
                        >
                            <LightbulbIcon className="w-3.5 h-3.5" />
                            {hintLevel === 0 ? "Need a Hint?" : "Show Next Hint"}
                        </button>
                    )}
                </div>
            )}

            <div className="mt-4 pt-2 border-t border-slate-200 dark:border-slate-700/50">
                <button
                    onClick={() => setShowSolution(!showSolution)}
                    className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors"
                >
                    {showSolution ? 'Hide' : 'Show'} Full Solution
                </button>
                {showSolution && (
                    <div className="mt-3 p-3 bg-slate-100 dark:bg-slate-900/70 rounded border border-slate-200 dark:border-slate-600 animate-fade-in">
                        <p className="text-sm font-semibold text-sky-600 dark:text-sky-300 mb-2">Solution:</p>
                        <div className="space-y-2">
                            {solutionSteps.map((step, i, arr) => (
                                <div key={i} className="flex items-start gap-2">
                                    <span className="text-violet-500 dark:text-violet-300 font-medium pt-1">{arr.length > 1 ? `${i + 1}.` : '•'}</span>
                                    <p className="text-slate-700 dark:text-slate-300 flex-1">{renderWithSuperscripts(step)}</p>
                                </div>
                            ))}
                        </div>
                        {question.finalAnswer && (
                            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700">
                                <p className="text-sm font-semibold text-violet-600 dark:text-violet-300 mb-1">Final Answer:</p>
                                <div className="bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/30 rounded p-2 text-green-700 dark:text-green-300 font-semibold">
                                    {renderWithSuperscripts(question.finalAnswer)}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export const PreviousPapersScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
    const [initialState] = useState(() => getInitialState(initialFocus));
    const [classLevel] = useState<string>('11'); // Hardcoded
    const [step, setStep] = useState<Step>(initialState.step);
    const [chapters, setChapters] = useState<string[]>(initialState.chapters);
    const [selectedChapter, setSelectedChapter] = useState<string>('');
    
    const [questions, setQuestions] = useState<PreviousYearQuestion[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setChapters(Object.keys(syllabus[classLevel]));
    }, []);

    const handleFetchQuestions = async (chapter: string) => {
        setSelectedChapter(chapter);
        setIsLoading(true);
        setError(null);
        setQuestions([]);
        setStep('DISPLAYING');
        onUpdateFocus({ classLevel, chapter, topic: '' });

        try {
            const fetchedQuestions = await generatePreviousYearQuestions(classLevel, chapter);
            setQuestions(fetchedQuestions);
        } catch (err) {
            setError('Sorry, something went wrong while fetching the questions. Please try again.');
            setStep('CHAPTER'); // Go back to chapter selection on error
        } finally {
            setIsLoading(false);
        }
    };

    const renderContent = () => {
        switch (step) {
            case 'CHAPTER':
                return (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">Select Chapter</label>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {chapters.map(chap => <button type="button" key={chap} onClick={() => handleFetchQuestions(chap)} className={`selection-card ${chap === initialFocus?.chapter ? 'selected' : ''}`}>{chap}</button>)}
                        </div>
                    </div>
                );
            case 'DISPLAYING':
                return (
                     <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400">{selectedChapter}</h3>
                            <button type="button" onClick={() => { setQuestions([]); setStep('CHAPTER'); }} className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors">‹ Back to Chapters</button>
                        </div>
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 min-h-[300px]">
                                <LoaderIcon />
                                <p className="mt-2 text-sm">Searching the archives...</p>
                            </div>
                        ) : error ? (
                             <p className="text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-200 dark:border-red-500/30">{error}</p>
                        ) : (
                           <div className="bg-slate-50 dark:bg-slate-900/70 p-4 rounded-lg border border-violet-200 dark:border-violet-500/30 space-y-4">
                                {questions.length > 0 ? questions.map((q, index) => (
                                    <QuestionCard key={index} question={q} index={index} total={questions.length} />
                                )) : (
                                    <p className="text-center text-slate-500 dark:text-slate-400 py-8">No specific questions found for this topic in the recent archives matching the current syllabus.</p>
                                )}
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
                    <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Previous Year Papers</h2>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};