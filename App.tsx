import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { generateExplanation } from './services/geminiService';
import AnimatedBackground from './components/AnimatedBackground';
import { syllabus } from './data/pucMathSyllabus';
import SplashScreen from './components/SplashScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { ExercisesScreen } from './components/ExercisesScreen';
import { FormulaScreen } from './components/FormulaScreen';
import { PreviousPapersScreen } from './components/PreviousPapersScreen';
import { FlashcardsScreen } from './components/FlashcardsScreen';
import { InitialSetupScreen } from './components/InitialSetupScreen';
import { CameraSolverScreen } from './components/CameraSolverScreen';

import { BookPencilIcon } from './components/icons/BookPencilIcon';
import { DumbbellIcon } from './components/icons/DumbbellIcon';
import { FormulaIcon } from './components/icons/FormulaIcon';
import { PaperIcon } from './components/icons/PaperIcon';
import { FlashcardIcon } from './components/icons/FlashcardIcon';
import { IdeaBookIcon } from './components/icons/IdeaBookIcon';
import { ClipboardIcon } from './components/icons/ClipboardIcon';
import { NewLogoIcon } from './components/icons/NewLogoIcon';
import { CameraIcon } from './components/icons/CameraIcon';
import { MistakeIcon } from './components/icons/MistakeIcon';


type AppState = 'SPLASH' | 'INITIAL_SETUP' | 'MAIN_APP';
type AppView = 'HOME' | 'LEARN' | 'PRACTICE' | 'EXERCISES' | 'FORMULAS' | 'PAPERS' | 'FLASHCARDS' | 'CAMERA_SOLVE' | 'MISTAKE_FINDER';
export type UserFocus = { classLevel: string; chapter: string; topic: string };

// --- Icon Components ---
const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);


// --- More Menu (Dropdown) ---
const MoreMenu: React.FC<{ setView: (view: AppView) => void, className?: string }> = ({ setView, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const menuItems = [
     { id: 'FLASHCARDS', label: 'Flashcards', icon: <FlashcardIcon className="w-5 h-5" /> },
     { id: 'FORMULAS', label: 'Formulas', icon: <FormulaIcon className="w-5 h-5" /> },
     { id: 'PAPERS', label: 'Papers', icon: <PaperIcon className="w-5 h-5" /> },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={`z-50 ${className || 'fixed top-4 left-4'}`} ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors shadow-lg"
        aria-label="Menu"
      >
        {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-14 left-0 w-48 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-fade-in">
          <div className="py-1">
             {menuItems.map((item) => (
                <button
                    key={item.id}
                    onClick={() => {
                        setView(item.id as AppView);
                        setIsOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-4 py-3 text-left text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-sky-500 dark:hover:text-sky-400 transition-colors group"
                >
                    <span className="text-slate-400 dark:text-slate-400 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">{item.icon}</span>
                    {item.label}
                </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Search Bar Component ---
const SearchBar: React.FC<{ onSearch: (query: string) => void, onCameraSolve: () => void, onMistakeFinder: () => void }> = ({ onSearch, onCameraSolve, onMistakeFinder }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative mb-6 group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full opacity-30 group-hover:opacity-60 transition duration-500 blur"></div>
        <div className="relative flex items-center w-full h-14 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl px-4 transition-all focus-within:ring-2 focus-within:ring-sky-500/50">
            <div className="text-slate-400 mr-3">
                <SearchIcon className="w-5 h-5" />
            </div>
            <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a question or search a topic..." 
                className="flex-grow bg-transparent border-none outline-none text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 text-base h-full w-full"
            />
            <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-700 ml-2">
                 <button 
                    type="button"
                    onClick={onMistakeFinder}
                    className="p-2 text-slate-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors"
                    aria-label="Mistake Finder"
                    title="Find Mistakes in Solution"
                 >
                    <MistakeIcon className="w-6 h-6" />
                 </button>
                 <button 
                    type="button"
                    onClick={onCameraSolve}
                    className="p-2 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                    aria-label="Camera Search"
                    title="Search with Camera"
                 >
                    <CameraIcon className="w-6 h-6" />
                 </button>
            </div>
        </div>
    </form>
  );
};


// --- Home Screen Components ---
const HomeActionCard: React.FC<{ title: string; description: string; buttonText: string; onClick: () => void; icon: React.ReactNode, color: 'sky' | 'violet' | 'purple' | 'green' }> = ({ title, description, buttonText, onClick, icon, color }) => {
    const colorClasses = {
        sky: {
            bg: 'bg-sky-50/50 dark:bg-sky-500/10',
            border: 'border-sky-200 dark:border-sky-500/30',
            shadow: 'shadow-sky-200/50 dark:shadow-sky-500/20',
            button: 'bg-gradient-to-r from-sky-500 to-sky-400'
        },
        violet: {
            bg: 'bg-violet-50/50 dark:bg-violet-500/10',
            border: 'border-violet-200 dark:border-violet-500/30',
            shadow: 'shadow-violet-200/50 dark:shadow-violet-500/20',
            button: 'bg-violet-600'
        },
        purple: {
            bg: 'bg-purple-50/50 dark:bg-purple-500/10',
            border: 'border-purple-200 dark:border-purple-500/30',
            shadow: 'shadow-purple-200/50 dark:shadow-purple-500/20',
            button: 'bg-gradient-to-r from-purple-600 to-purple-500'
        },
        green: {
            bg: 'bg-emerald-50/50 dark:bg-emerald-500/10',
            border: 'border-emerald-200 dark:border-emerald-500/30',
            shadow: 'shadow-emerald-200/50 dark:shadow-emerald-500/20',
            button: 'bg-emerald-600'
        }
    }
    const selectedColor = colorClasses[color];

    return (
        <div className={`w-full rounded-2xl p-6 text-left ${selectedColor.bg} border ${selectedColor.border} shadow-xl ${selectedColor.shadow} flex flex-col items-start`}>
            <div className="w-12 h-12 bg-white dark:bg-slate-800/50 rounded-lg flex items-center justify-center mb-4 shadow-sm">
                {icon}
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h2>
            <p className="mt-1 text-slate-600 dark:text-slate-400 flex-grow">{description}</p>
            <button
                onClick={onClick}
                className={`mt-6 candy-button flex items-center justify-center px-6 py-2 text-sm font-bold rounded-full text-white ${selectedColor.button}`}
            >
                {buttonText}
            </button>
        </div>
    );
};

const HomeScreen: React.FC<{ setView: (view: AppView) => void, onSearch: (query: string) => void }> = ({ setView, onSearch }) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col justify-center items-center p-4 sm:p-6 text-center animate-fade-in" style={{minHeight: 'calc(100vh - 5rem)'}}>
        <div className="flex items-center justify-center gap-2 mb-2">
            <NewLogoIcon className="w-20 h-20 sm:w-24 sm:h-24" />
            <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400 text-transparent bg-clip-text [text-shadow:0_0_20px_theme(colors.violet.500/20)] dark:[text-shadow:0_0_20px_theme(colors.violet.500/50)]">
                BrainBites
            </h1>
        </div>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-2 mb-8 max-w-md mx-auto">
            Your 1st PUC Maths Companion
        </p>

        {/* Search Bar - Main Feature */}
        <div className="w-full max-w-lg mx-auto mb-6">
            <SearchBar 
                onSearch={onSearch} 
                onCameraSolve={() => setView('CAMERA_SOLVE')}
                onMistakeFinder={() => setView('MISTAKE_FINDER')}
            />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <HomeActionCard 
                title="Learn a Concept"
                description="Choose a topic and get a simple, clear explanation with examples."
                buttonText="Start Learning"
                onClick={() => setView('LEARN')}
                icon={<IdeaBookIcon className="w-6 h-6 text-sky-500 dark:text-sky-400" />}
                color="sky"
            />
            <HomeActionCard 
                title="Textbook Exercises"
                description="Solve problems from your NCERT textbook with step-by-step solutions."
                buttonText="Practice Now"
                onClick={() => setView('EXERCISES')}
                icon={<DumbbellIcon className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />}
                color="green"
            />
        </div>
    </div>
  );
};


// --- Concept Explainer Screen (previously LearnScreen) ---
const ConceptExplainerScreen: React.FC<{ initialFocus: UserFocus | null, onUpdateFocus: (focus: UserFocus) => void }> = ({ initialFocus, onUpdateFocus }) => {
  const [classLevel, setClassLevel] = useState<string>('11'); // Default to 11
  const [chapters, setChapters] = useState<string[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<string>(initialFocus?.chapter || '');
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialFocus?.topic || '');
  
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(!!initialFocus);
  const [error, setError] = useState<string | null>(null);
  const [isEditingFocus, setIsEditingFocus] = useState<boolean>(!initialFocus);
  const lastFetchedTopic = useRef<string | null>(null);

  useEffect(() => {
    setChapters(Object.keys(syllabus[classLevel]));
  }, [classLevel]);

  useEffect(() => {
    if (selectedChapter && syllabus[classLevel][selectedChapter]) {
      setTopics(syllabus[classLevel][selectedChapter] || []);
    } else {
      setTopics([]);
    }
  }, [selectedChapter, classLevel]);
  
   useEffect(() => {
    if (initialFocus && !isEditingFocus) {
      // Prevent refetching if we just fetched this topic
      if (lastFetchedTopic.current === initialFocus.topic && response) return;

      const autoGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setResponse('');
        try {
          const cls = '11';
          const explanation = await generateExplanation(initialFocus.topic, cls);
          setResponse(explanation);
          lastFetchedTopic.current = initialFocus.topic;
        } catch (err) {
          setError('Sorry, something went wrong while generating the explanation. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
      autoGenerate();
    }
  }, [initialFocus, isEditingFocus]);


  const handleGenerate = async () => {
    if (!selectedTopic.trim()) {
      setError('Please select a topic to explain.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResponse('');
    setIsEditingFocus(false);

    try {
      const explanation = await generateExplanation(selectedTopic, classLevel);
      setResponse(explanation);
      lastFetchedTopic.current = selectedTopic;
      // Update global focus so other screens stay in sync
      onUpdateFocus({ classLevel, chapter: selectedChapter, topic: selectedTopic });
    } catch (err)      {
      setError('Sorry, something went wrong while generating the explanation. Please try again.');
      setIsEditingFocus(true); // Show form again on error
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24">
      <Header />
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 p-[1.5px] shadow-2xl shadow-violet-500/20 animated-gradient-border">
        <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px]">
           {isEditingFocus ? (
            <InputForm
                setClassLevel={setClassLevel}
                chapters={chapters}
                selectedChapter={selectedChapter}
                setSelectedChapter={setSelectedChapter}
                topics={topics}
                selectedTopic={selectedTopic}
                setSelectedTopic={setSelectedTopic}
                isLoading={isLoading}
                onSubmit={handleGenerate}
                submitButtonContent={
                <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M12 3L9.5 8.5L4 11L9.5 13.5L12 19L14.5 13.5L20 11L14.5 8.5L12 3Z" /><path d="M5 3L6 5" /><path d="M18 19L19 21" /><path d="M3 17L5 18" /><path d="M21 7L19 6" /></svg>
                    Explain Concept
                </>
                }
            />
          ) : (
            <div className="flex justify-between items-center mb-4 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-sky-600 dark:text-sky-400">{initialFocus?.topic || selectedTopic}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{`${initialFocus?.chapter || selectedChapter}`}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setIsEditingFocus(true)} 
                className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors"
              >
                Change Topic
              </button>
            </div>
          )}
          <ResponseDisplay response={response} isLoading={isLoading} error={error} />
        </main>
      </div>
    </div>
  );
};


// --- Bottom Navigation ---
const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
      isActive ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400'
    }`}
    aria-label={label}
    aria-current={isActive ? 'page' : undefined}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNavBar: React.FC<{ activeView: AppView; setView: (view: AppView) => void }> = ({ activeView, setView }) => {
  const navItems = [
    { id: 'HOME', label: 'Home', icon: <HomeIcon className="w-6 h-6" /> },
    { id: 'PRACTICE', label: 'Quiz', icon: <ClipboardIcon className="w-6 h-6" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-slate-200 dark:border-slate-700/50 flex justify-around items-center z-40">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            isActive={activeView === item.id}
            onClick={() => setView(item.id as AppView)}
          />
        ))}
    </nav>
  );
};


// --- Main App Component ---
export default function App() {
  const [appState, setAppState] = useState<AppState>('SPLASH');
  const [view, setView] = useState<AppView>('HOME');
  const [userFocus, setUserFocus] = useState<UserFocus | null>(null);

  useEffect(() => {
    // Try to load saved focus if available, but don't require it
    const savedFocus = localStorage.getItem('brainbites_user_focus');
    if (savedFocus) {
        try {
            setUserFocus(JSON.parse(savedFocus));
        } catch (e) {
            console.error("Failed to parse user focus from localStorage", e);
        }
    }

    // Always go to MAIN_APP after splash
    const timer = setTimeout(() => {
        setAppState('MAIN_APP');
    }, 2000); // Splash screen duration

    return () => clearTimeout(timer);
  }, []);

  const handleUpdateUserFocus = (newFocus: UserFocus) => {
      setUserFocus(newFocus);
      localStorage.setItem('brainbites_user_focus', JSON.stringify(newFocus));
  };

  const handleSetupComplete = (classLevel: string, chapter: string, topic: string) => {
    const focus = { classLevel, chapter, topic };
    handleUpdateUserFocus(focus);
    setAppState('MAIN_APP');
  };

  const handleSearch = (query: string) => {
    // Default to Class 11 if no user focus
    const currentClass = '11';
    // We update the focus, which triggers the ConceptExplainer to load
    handleUpdateUserFocus({ classLevel: currentClass, chapter: 'General', topic: query });
    setView('LEARN');
  };

  const renderView = () => {
    switch (view) {
      case 'HOME':
        return <HomeScreen setView={setView} onSearch={handleSearch} />;
      case 'LEARN':
        return <ConceptExplainerScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'PRACTICE':
        return <PracticeScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'EXERCISES':
        return <ExercisesScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'FORMULAS':
        return <FormulaScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'PAPERS':
        return <PreviousPapersScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'FLASHCARDS':
        return <FlashcardsScreen initialFocus={userFocus} onUpdateFocus={handleUpdateUserFocus} />;
      case 'CAMERA_SOLVE':
        return <CameraSolverScreen userFocus={userFocus} mode="SOLVER" />;
      case 'MISTAKE_FINDER':
        return <CameraSolverScreen userFocus={userFocus} mode="MISTAKE" />;
      default:
        return <HomeScreen setView={setView} onSearch={handleSearch} />;
    }
  };

  if (appState === 'SPLASH') {
    return <SplashScreen />;
  }

  if (appState === 'INITIAL_SETUP') {
    return (
      <>
        <AnimatedBackground />
        <InitialSetupScreen onComplete={handleSetupComplete} />
      </>
    );
  }

  return (
    <>
      <AnimatedBackground />
      <MoreMenu setView={setView} />
      <div className="relative min-h-screen">
        <div className="pb-20"> {/* Padding to prevent content from being hidden by the nav bar */}
          {renderView()}
        </div>
        <BottomNavBar activeView={view} setView={setView} />
      </div>
    </>
  );
}