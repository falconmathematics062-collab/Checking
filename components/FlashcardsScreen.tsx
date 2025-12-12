import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { syllabus } from '../data/pucMathSyllabus';
import { generateFlashcards, Flashcard } from '../services/geminiService';
import { LoaderIcon } from './icons/LoaderIcon';
import { UserFocus } from '../App';
import { renderWithSuperscripts } from '../utils/textUtils';

type Step = 'CHAPTER' | 'PLAYING';

const FlipIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 4h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <path d="m12 12 4-4"></path>
        <path d="M8 12h8"></path>
        <path d="m12 12-4 4"></path>
    </svg>
);

const FlashcardComponent: React.FC<{ card: Flashcard }> = ({ card }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const [hasFlippedOnce, setHasFlippedOnce] = useState(false);
    
    useEffect(() => {
        setIsFlipped(false); // Reset flip on new card
    }, [card]);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
        if (!hasFlippedOnce) {
            setHasFlippedOnce(true);
        }
    };

    return (
        <div className="w-full h-64 relative cursor-pointer" onClick={handleFlip}>
            <div className="w-full h-full [perspective:1000px]">
                <div
                    className={`relative w-full h-full transform-preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
                >
                    {/* Front */}
                    <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 border-2 border-sky-200 dark:border-sky-500/50 rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-xl shadow-sky-200/50 dark:shadow-sky-500/20">
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{renderWithSuperscripts(card.front)}</p>
                    </div>
                    {/* Back */}
                    <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 border-2 border-violet-200 dark:border-violet-500/50 rounded-2xl flex flex-col items-center justify-center p-6 text-center transform rotate-y-180 shadow-xl shadow-violet-200/50 dark:shadow-violet-500/20">
                        <p className="text-xl text-slate-700 dark:text-slate-200 leading-relaxed">{renderWithSuperscripts(card.back)}</p>
                    </div>
                </div>
            </div>
            
            {!hasFlippedOnce && !isFlipped && (
                <div className="absolute bottom-4 right-4 flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs animate-pulse pointer-events-none">
                    <FlipIcon className="w-3 h-3" />
                    Tap to flip
                </div>
            )}
        </div>
    );
};


export const FlashcardsScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
    const [step, setStep] = useState<Step>('CHAPTER');
    const classLevel = '11';
    const [chapters, setChapters] = useState<string[]>([]);
    const [selectedChapter, setSelectedChapter] = useState<string>('');
    
    const [cards, setCards] = useState<Flashcard[]>([]);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setChapters(Object.keys(syllabus[classLevel]));
        setSelectedChapter('');
        setCards([]);
    }, []);
    
    const handleFetchCards = async (chapter: string) => {
        setSelectedChapter(chapter);
        setIsLoading(true);
        setError(null);
        setCards([]);
        setStep('PLAYING');
        onUpdateFocus({ classLevel, chapter, topic: '' });

        try {
            const fetchedCards = await generateFlashcards(classLevel, chapter);
            setCards(fetchedCards);
            setCurrentCardIndex(0);
        } catch (err) {
            setError('Sorry, something went wrong while fetching the flashcards. Please try again.');
            setStep('CHAPTER');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePrevCard = () => {
        setCurrentCardIndex(prev => Math.max(0, prev - 1));
    };

    const handleNextCard = () => {
        setCurrentCardIndex(prev => Math.min(cards.length - 1, prev + 1));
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
                            {chapters.map(chap => <button type="button" key={chap} onClick={() => handleFetchCards(chap)} className={`selection-card ${chap === initialFocus?.chapter ? 'selected' : ''}`}>{chap}</button>)}
                        </div>
                    </div>
                );
            case 'PLAYING':
                if (isLoading) {
                    return <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 py-20"><LoaderIcon /><p className="mt-2 text-sm">Building your deck...</p></div>;
                }
                if (error) {
                    return <p className="text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-200 dark:border-red-500/30">{error}</p>;
                }
                if (cards.length === 0) {
                     return <p className="text-center text-slate-500 dark:text-slate-400 py-8">No flashcards found for this chapter.</p>;
                }
                return (
                    <div className="animate-fade-in flex flex-col items-center">
                         <div className="flex justify-between items-center mb-4 w-full">
                            <h3 className="text-lg font-bold text-sky-600 dark:text-sky-400">{selectedChapter}</h3>
                            <button type="button" onClick={() => setStep('CHAPTER')} className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300">‹ Back</button>
                        </div>
                        
                        <FlashcardComponent card={cards[currentCardIndex]} />
                        
                        <div className="mt-6 w-full text-center text-slate-500 dark:text-slate-400">{currentCardIndex + 1} / {cards.length}</div>
                        <div className="mt-4 w-full flex justify-between gap-4">
                            <button onClick={handlePrevCard} disabled={currentCardIndex === 0} className="flex-1 px-4 py-3 text-sm font-bold bg-sky-200 dark:bg-sky-200 text-slate-800 rounded-full candy-button-pastel disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
                            <button onClick={handleNextCard} disabled={currentCardIndex === cards.length - 1} className="flex-1 px-4 py-3 text-sm font-bold bg-gradient-to-r from-sky-500 to-violet-600 text-white rounded-full candy-button disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24">
            <Header />
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 p-[1.5px] shadow-2xl shadow-violet-500/20 animated-gradient-border">
                <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px]">
                    <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Flashcards</h2>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};