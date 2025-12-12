import React, { useState } from 'react';
import { LoaderIcon } from './icons/LoaderIcon';

interface InputFormProps {
  // classLevel prop removed as it's implied
  setClassLevel: (classLevel: string) => void; // Kept for compatibility but unused
  chapters: string[];
  selectedChapter: string;
  setSelectedChapter: (chapter: string) => void;
  topics: string[];
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
  isLoading: boolean;
  onSubmit: () => void;
  submitButtonContent: React.ReactNode;
}

type FormStep = 'CHAPTER' | 'TOPIC';

export const InputForm: React.FC<InputFormProps> = ({
  chapters,
  selectedChapter,
  setSelectedChapter,
  topics,
  selectedTopic,
  setSelectedTopic,
  isLoading,
  onSubmit,
  submitButtonContent
}) => {
  const [formStep, setFormStep] = useState<FormStep>('CHAPTER');

  const handleSelectChapter = (chapter: string) => {
    setSelectedChapter(chapter);
    setFormStep('TOPIC');
  };

  const handleBackToChapter = () => {
    setSelectedChapter(''); // This will reset topic state
    setFormStep('CHAPTER');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {formStep === 'CHAPTER' && (
        <div className="animate-fade-in space-y-3">
          <div className="flex justify-between items-center">
            <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">
              Select Chapter
            </label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto no-scrollbar">
            {chapters.map((chap) => (
              <button
                type="button"
                key={chap}
                onClick={() => handleSelectChapter(chap)}
                className={`selection-card ${selectedChapter === chap ? 'selected' : ''}`}
              >
                {chap}
              </button>
            ))}
          </div>
        </div>
      )}

      {formStep === 'TOPIC' && (
        <div className="animate-fade-in space-y-3">
           <div className="flex justify-between items-center">
            <label className="block text-lg font-medium text-sky-600 dark:text-sky-400">
              Select Topic
            </label>
            <button type="button" onClick={handleBackToChapter} className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors">
              Back to Chapters
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto no-scrollbar">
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
      )}

      <button
        type="submit"
        disabled={isLoading || !selectedTopic}
        className="w-full flex items-center justify-center px-4 py-3 font-bold rounded-full text-white bg-gradient-to-r from-sky-500 to-violet-600 candy-button disabled:from-slate-400 disabled:to-slate-500 disabled:text-slate-200 dark:disabled:from-slate-700 dark:disabled:to-slate-700 dark:disabled:text-slate-400 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <LoaderIcon />
            Generating...
          </>
        ) : (
          submitButtonContent
        )}
      </button>
    </form>
  );
};