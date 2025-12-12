import React, { useState, useEffect } from 'react';
import { syllabus } from '../data/pucMathSyllabus';
import { NewLogoIcon } from './icons/NewLogoIcon';

interface InitialSetupScreenProps {
  onComplete: (classLevel: string, chapter: string, topic: string) => void;
}

type Step = 'CHAPTER' | 'TOPIC';

export const InitialSetupScreen: React.FC<InitialSetupScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState<Step>('CHAPTER');
  const classLevel = '11'; // Hardcoded to Class 11
  const [chapters, setChapters] = useState<string[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<string>('');
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  useEffect(() => {
    // Load chapters for Class 11 immediately
    setChapters(Object.keys(syllabus[classLevel]));
  }, []);

  useEffect(() => {
    if (selectedChapter) {
      setTopics(syllabus[classLevel][selectedChapter] || []);
      setSelectedTopic('');
    } else {
      setTopics([]);
    }
  }, [selectedChapter]);

  const handleSelectChapter = (chapter: string) => {
    setSelectedChapter(chapter);
    setStep('TOPIC');
  };
  
  const handleBackToChapter = () => {
    setSelectedChapter('');
    setStep('CHAPTER');
  };

  const handleComplete = () => {
    if (selectedChapter && selectedTopic) {
      onComplete(classLevel, selectedChapter, selectedTopic);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 'CHAPTER':
        return (
          <div className="animate-fade-in space-y-3">
            <div className="flex justify-between items-center">
              <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">
                Step 1: Choose a Chapter
              </label>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto no-scrollbar">
              {chapters.map((chap) => (
                <button
                  type="button"
                  key={chap}
                  onClick={() => handleSelectChapter(chap)}
                  className="selection-card"
                >
                  {chap}
                </button>
              ))}
            </div>
          </div>
        );
      case 'TOPIC':
        return (
          <div className="animate-fade-in space-y-3">
            <div className="flex justify-between items-center">
              <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">
                Step 2: Pick a Topic
              </label>
              <button type="button" onClick={handleBackToChapter} className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors">
                Back
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto no-scrollbar">
              {topics.map((topicName) => (
                <button
                  type="button"
                  key={topicName}
                  onClick={() => setSelectedTopic(topicName)}
                  className={`selection-card text-left ${selectedTopic === topicName ? 'selected' : ''}`}
                >
                  {topicName}
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center p-4 sm:p-6 text-center animate-fade-in">
        <NewLogoIcon className="w-20 h-20" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400 text-transparent bg-clip-text mt-2">
            BrainBites
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-2 max-w-md mx-auto">
            Your 1st PUC Maths Companion
        </p>
        
        <div className="mt-8 w-full max-w-3xl bg-white/50 dark:bg-slate-900/50 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-700/50 space-y-8 backdrop-blur-sm">
            {renderStepContent()}
            <button
                type="button"
                disabled={!selectedTopic}
                onClick={handleComplete}
                className="w-full flex items-center justify-center px-4 py-3 font-bold rounded-full text-white bg-gradient-to-r from-sky-500 to-violet-600 candy-button disabled:from-slate-400 disabled:to-slate-500 disabled:text-slate-200 dark:disabled:from-slate-700 dark:disabled:to-slate-700 dark:disabled:text-slate-400 disabled:cursor-not-allowed"
            >
                Get Started
            </button>
        </div>
    </div>
  );
};