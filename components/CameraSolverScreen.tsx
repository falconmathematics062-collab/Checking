import React, { useState, useRef, useEffect } from 'react';
import { Header } from './Header';
import { solveQuestionFromImage, findMistakeInImage } from '../services/geminiService';
import { LoaderIcon } from './icons/LoaderIcon';
import { CameraIcon } from './icons/CameraIcon';
import { MistakeIcon } from './icons/MistakeIcon';
import { ResponseDisplay } from './ResponseDisplay';
import { UserFocus } from '../App';

interface CameraSolverScreenProps {
    userFocus: UserFocus | null;
    mode: 'SOLVER' | 'MISTAKE';
}

export const CameraSolverScreen: React.FC<CameraSolverScreenProps> = ({ userFocus, mode }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [solution, setSolution] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Default to class 11
  const classLevel = '11';

  // Reset state when mode changes
  useEffect(() => {
      handleReset();
  }, [mode]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setFile(f);
      const reader = new FileReader();
      reader.onload = (e) => setSelectedImage(e.target?.result as string);
      reader.readAsDataURL(f);
      setSolution('');
      setError(null);
    }
  };

  const handleProcess = async () => {
    if (!file) return;
    setIsLoading(true);
    setError(null);
    try {
      let result = '';
      if (mode === 'SOLVER') {
          result = await solveQuestionFromImage(file, classLevel);
      } else {
          result = await findMistakeInImage(file, classLevel);
      }
      setSolution(result);
    } catch (err) {
      setError("Could not process the image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setSelectedImage(null);
    setFile(null);
    setSolution('');
    setError(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const isSolver = mode === 'SOLVER';

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 pb-24">
      <Header />
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 p-[1.5px] shadow-2xl shadow-violet-500/20 animated-gradient-border">
        <main className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-[22px]">
          <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-2">
              {isSolver ? 'Camera Solver' : 'Mistake Finder'}
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-8 text-sm">
            {isSolver 
                ? "Snap a photo of a question from your 1st PUC textbook, and get an instant solution." 
                : "Upload a picture of a solved problem to check for mistakes."}
          </p>

          {!selectedImage ? (
            <div 
                onClick={triggerFileInput}
                className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors min-h-[200px]"
            >
                {isSolver ? <CameraIcon className="w-12 h-12 text-sky-500 dark:text-sky-400 mb-4" /> : <MistakeIcon className="w-12 h-12 text-pink-500 dark:text-pink-400 mb-4" />}
                <p className="text-slate-700 dark:text-slate-300 font-medium">Tap to take a photo or upload</p>
                <p className="text-slate-500 text-xs mt-2">Supports JPG, PNG</p>
                <input 
                    type="file" 
                    accept="image/*" 
                    capture="environment"
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleFileChange}
                />
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
                <div className="relative rounded-xl overflow-hidden border border-slate-300 dark:border-slate-600 shadow-lg">
                    <img src={selectedImage} alt="Problem" className="w-full h-auto max-h-[300px] object-contain bg-slate-100 dark:bg-black/50" />
                    <button 
                        onClick={handleReset}
                        className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full hover:bg-black/80 transition-colors"
                        title="Remove image"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                {!solution && (
                     <button
                        onClick={handleProcess}
                        disabled={isLoading}
                        className={`w-full flex items-center justify-center px-4 py-3 font-bold rounded-full text-white candy-button disabled:opacity-70 disabled:cursor-not-allowed ${isSolver ? 'bg-gradient-to-r from-sky-500 to-violet-600' : 'bg-gradient-to-r from-pink-500 to-rose-600'}`}
                    >
                        {isLoading ? (
                        <>
                            <LoaderIcon />
                            {isSolver ? 'Solving...' : 'Checking...'}
                        </>
                        ) : (
                        <>
                            <span className="mr-2">{isSolver ? '✨' : '🔍'}</span> {isSolver ? 'Solve this Question' : 'Find Mistakes'}
                        </>
                        )}
                    </button>
                )}
            </div>
          )}

          <ResponseDisplay response={solution} isLoading={isLoading} error={error} />
          
        </main>
      </div>
    </div>
  );
};