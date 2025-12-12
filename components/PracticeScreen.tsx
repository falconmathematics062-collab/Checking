import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Header } from './Header';
import { InputForm } from './InputForm';
import { generatePracticeQuestions, PracticeQuestion } from '../services/geminiService';
import { syllabus } from '../data/pucMathSyllabus';
import { LoaderIcon } from './icons/LoaderIcon';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { UserFocus } from '../App';
import { renderWithSuperscripts } from '../utils/textUtils';

type PracticeState = 'SELECTING' | 'PRACTICING' | 'RESULTS';
const CHALLENGE_LENGTH = 5; 

const pastelColors = ['pastel-blue', 'pastel-violet', 'pastel-purple', 'pastel-green'];

const Confetti: React.FC = () => {
    const confettiPieces = useMemo(() => Array.from({ length: 30 }).map((_, i) => ({
        style: {
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 0.5}s`,
            backgroundColor: ['#38bdf8', '#8b5cf6', '#a78bfa', '#fde047', '#4ade80'][Math.floor(Math.random() * 5)],
        }
    })), []);
    return <div className="confetti-container">{confettiPieces.map((p, i) => <div key={i} className="confetti-piece" style={p.style}></div>)}</div>;
};

export const PracticeScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
  const [practiceState, setPracticeState] = useState<PracticeState>('SELECTING');
  
  // Topic selection
  const classLevel = '11';
  const [chapters, setChapters] = useState<string[]>([]);
  const [selectedChapter, setSelectedChapter] = useState(initialFocus?.chapter || '');
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState(initialFocus?.topic || '');
  
  // Challenge state
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Answering state
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  
  // Hint state: Maps question index to the number of hints revealed (0-4)
  const [hintsRevealed, setHintsRevealed] = useState<Record<number, number>>({});

  useEffect(() => {
    setChapters(Object.keys(syllabus[classLevel]));
  }, []);

  useEffect(() => {
    if (selectedChapter) {
      setTopics(syllabus[classLevel][selectedChapter] || []);
    } else { setTopics([]); }
  }, [selectedChapter]);
  
  const startChallenge = async () => {
    if (!selectedTopic.trim()) {
      setError('Please select a topic to practice.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setHintsRevealed({});
    
    try {
      const fetchedQuestions = await generatePracticeQuestions(selectedTopic, classLevel, CHALLENGE_LENGTH);
      if (fetchedQuestions.length < 1) throw new Error("Not enough questions could be generated.");
      setQuestions(fetchedQuestions);
      setPracticeState('PRACTICING');
      onUpdateFocus({ classLevel, chapter: selectedChapter, topic: selectedTopic });
    } catch (err) {
      setError('Sorry, something went wrong while generating the challenge. Please try again.');
      setPracticeState('SELECTING');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (option: string) => {
    // Only allow answering if not already answered
    if (userAnswers[currentQuestionIndex]) return;
    
    setUserAnswers(prev => ({
        ...prev,
        [currentQuestionIndex]: option
    }));
  };
  
  const handleRevealHint = () => {
    setHintsRevealed(prev => {
        const currentLevel = prev[currentQuestionIndex] || 0;
        if (currentLevel < 4) {
            return { ...prev, [currentQuestionIndex]: currentLevel + 1 };
        }
        return prev;
    });
  };

  const handleNext = () => {
      if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
      } else {
          setPracticeState('RESULTS');
      }
  };

  const handlePrevious = () => {
      if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex(prev => prev - 1);
      }
  };

  const calculateScore = () => {
      let score = 0;
      questions.forEach((q, idx) => {
          if (userAnswers[idx] === q.answer) score++;
      });
      return score;
  };

  const currentQuestion = questions[currentQuestionIndex];
  const cardColor = useMemo(() => pastelColors[Math.floor(Math.random() * pastelColors.length)], [currentQuestionIndex, questions]);
  const stableCardColor = pastelColors[currentQuestionIndex % pastelColors.length];

  // Derived state for current question
  const selectedOption = userAnswers[currentQuestionIndex];
  const isAnswered = !!selectedOption;
  const isCorrect = isAnswered && selectedOption === currentQuestion?.answer;
  const currentHintLevel = hintsRevealed[currentQuestionIndex] || 0;

  const hintLabels = ["Very Light Hint", "Medium Hint", "Strong Hint", "Full Step"];
  const hintColors = ["text-sky-600 dark:text-sky-300", "text-blue-600 dark:text-blue-300", "text-violet-600 dark:text-violet-300", "text-emerald-600 dark:text-emerald-300"];

  const renderContent = () => {
      if (isLoading) {
        return <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 py-20"><LoaderIcon /><p className="mt-2 text-sm">Generating challenge...</p></div>;
      }
      
      switch (practiceState) {
          case 'SELECTING':
              return (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-2">Topic Quiz</h2>
                  <p className="text-center text-slate-600 dark:text-slate-400 mb-8">Take a quick {CHALLENGE_LENGTH}-question quiz to test your knowledge.</p>
                  <InputForm
                    setClassLevel={() => {}} chapters={chapters} selectedChapter={selectedChapter} setSelectedChapter={setSelectedChapter}
                    topics={topics} selectedTopic={selectedTopic} setSelectedTopic={setSelectedTopic} isLoading={isLoading} onSubmit={startChallenge}
                    submitButtonContent={<><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>Start Quiz</>}
                  />
                  {error && <p className="mt-4 text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-200 dark:border-red-500/30">{error}</p>}
                </div>
              );
          case 'PRACTICING':
              if (!currentQuestion) return null;
              return (
                  <div className={`animate-fade-in pastel-card ${stableCardColor} flex flex-col h-full`}>
                      <div className="flex justify-between items-center mb-4 text-slate-800 dark:text-slate-200">
                          <span className="font-bold">Question {currentQuestionIndex + 1}/{questions.length}</span>
                      </div>
                      
                      <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-2 min-h-[60px]">{renderWithSuperscripts(currentQuestion.question)}</p>
                      
                      {/* Hint Section */}
                      {!isAnswered && (
                          <div className="my-4">
                              <div className="flex flex-col gap-2">
                                  {Array.from({ length: currentHintLevel }).map((_, idx) => (
                                      <div key={idx} className="bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 rounded-lg text-sm animate-fade-in">
                                          <span className={`font-bold block mb-1 ${hintColors[idx]}`}>{hintLabels[idx]}:</span>
                                          <p className="text-slate-700 dark:text-slate-300">{renderWithSuperscripts(currentQuestion.hints?.[idx])}</p>
                                      </div>
                                  ))}
                              </div>
                              
                              {currentHintLevel < 4 && (
                                  <button 
                                      onClick={handleRevealHint}
                                      className="mt-3 flex items-center gap-2 text-sm font-medium text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300 transition-colors"
                                  >
                                      <LightbulbIcon className="w-4 h-4" />
                                      {currentHintLevel === 0 ? "Need a Hint?" : "Show Next Hint"}
                                  </button>
                              )}
                          </div>
                      )}

                      <div className="mt-2 space-y-3 mb-6">
                          {currentQuestion.options.map((option, index) => {
                              const isSelected = selectedOption === option;
                              const isThisCorrect = option === currentQuestion.answer;
                              
                              let buttonStyle = 'bg-white/80 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600/70 text-slate-800 dark:text-slate-200';
                              let icon = null;

                              if (isAnswered) {
                                  if (isSelected && isThisCorrect) {
                                      buttonStyle = 'bg-green-100 dark:bg-green-500/20 border-green-500 text-green-800 dark:text-green-100';
                                      icon = <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
                                  } else if (isSelected && !isThisCorrect) {
                                      buttonStyle = 'bg-red-100 dark:bg-red-500/20 border-red-500 text-red-800 dark:text-red-100';
                                      icon = <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
                                  } else if (isThisCorrect) {
                                      buttonStyle = 'bg-green-50 dark:bg-green-500/10 border-green-400 dark:border-green-500/50 text-green-800 dark:text-green-200';
                                       icon = <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
                                  } else {
                                      buttonStyle = 'opacity-50 border-transparent';
                                  }
                              }

                              return (
                                <button 
                                    key={index} 
                                    onClick={() => handleAnswer(option)} 
                                    disabled={isAnswered} 
                                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                                >
                                    <span>{renderWithSuperscripts(option)}</span>
                                    {icon}
                                </button>
                              );
                          })}
                      </div>

                      {/* Step-by-Step Solution Display */}
                      {isAnswered && (
                          <div className="mb-6 bg-white/70 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-white/10 animate-fade-in">
                              <h4 className="text-sm font-bold text-sky-600 dark:text-sky-300 mb-2 flex items-center gap-2">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                  Step-by-Step Solution
                              </h4>
                              <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                                  {renderWithSuperscripts(currentQuestion.explanation)}
                              </p>
                          </div>
                      )}

                      {/* Navigation Footer */}
                      <div className="mt-auto pt-4 flex justify-between gap-4">
                          <button 
                            onClick={handlePrevious} 
                            disabled={currentQuestionIndex === 0}
                            className="px-6 py-2.5 rounded-full bg-slate-200 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
                          >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                              Previous
                          </button>
                          
                          <button 
                            onClick={handleNext}
                            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 text-white font-bold text-sm shadow-lg hover:shadow-sky-500/25 transition-all flex items-center gap-2"
                          >
                              {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'}
                              {currentQuestionIndex < questions.length - 1 && <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>}
                          </button>
                      </div>
                  </div>
              );
          case 'RESULTS':
              const score = calculateScore();
              const percentage = (score / questions.length) * 100;
              return (
                  <div className="animate-fade-in text-center flex flex-col items-center justify-center py-10">
                      {percentage >= 60 && <Confetti />}
                      <h2 className="text-3xl font-bold text-sky-600 dark:text-sky-400">Quiz Complete!</h2>
                      <p className="mt-4 text-slate-600 dark:text-slate-300 text-lg">You scored</p>
                      <p className="my-2 text-6xl font-bold bg-gradient-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400 text-transparent bg-clip-text">{score} / {questions.length}</p>
                      <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xs">{percentage >= 80 ? "Outstanding! You've mastered this topic." : percentage >= 60 ? "Great job! Keep it up." : "Good effort. Review the solutions to improve."}</p>
                      
                      <div className="flex flex-col w-full max-w-xs gap-3">
                          <button onClick={startChallenge} className="w-full px-6 py-3 text-sm font-bold bg-gradient-to-r from-sky-500 to-violet-600 text-white rounded-full candy-button">
                              Retake Quiz
                          </button>
                          <button onClick={() => setPracticeState('SELECTING')} className="w-full px-6 py-3 text-sm font-bold bg-slate-200 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                              Choose New Topic
                          </button>
                      </div>
                  </div>
              )
      }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24 relative">
      <Header />
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 p-[1.5px] shadow-2xl shadow-violet-500/20 animated-gradient-border">
        <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px] min-h-[400px]">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};