import { useState, useEffect, useCallback } from 'react';
import { getRandomWord } from '../data/words';
import RandomWord from './RandomWord';

export default function SpeakingSession({ topic, duration, onComplete }) {
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [currentWord, setCurrentWord] = useState(null);
  const [wordHistory, setWordHistory] = useState([]);
  const [usedWords, setUsedWords] = useState([]);

  const injectNewWord = useCallback(() => {
    const newWord = getRandomWord(usedWords);
    setCurrentWord(newWord);
    setUsedWords(prev => [...prev, newWord]);
    setWordHistory(prev => [...prev, newWord]);
  }, [usedWords]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle session completion
  useEffect(() => {
    if (timeRemaining === 0) {
      onComplete(wordHistory);
    }
  }, [timeRemaining, onComplete, wordHistory]);

  // Word injection every 5 seconds
  useEffect(() => {
    // Inject first word immediately
    injectNewWord();

    const wordTimer = setInterval(() => {
      injectNewWord();
    }, 5000);

    return () => clearInterval(wordTimer);
  }, []); // Only run on mount

  const handleEndEarly = () => {
    onComplete(wordHistory);
  };

  const progressPercentage = (timeRemaining / duration) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col">
      {/* Header with topic */}
      <div className="p-4 text-center border-b border-slate-700">
        <p className="text-sm text-slate-400 uppercase tracking-wide">Speaking on:</p>
        <p className="text-xl font-semibold text-slate-200">"{topic}"</p>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Timer display */}
        <div className="mb-8">
          <div className="text-8xl md:text-9xl font-bold tabular-nums">
            {timeRemaining}
          </div>
          <p className="text-slate-400 text-center">seconds remaining</p>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-md h-2 bg-slate-700 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Random word display */}
        <RandomWord word={currentWord} />

        {/* Word history */}
        {wordHistory.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-400 mb-2">Words to integrate:</p>
            <div className="flex flex-wrap justify-center gap-2 max-w-md">
              {wordHistory.map((word, index) => (
                <span
                  key={index}
                  className={`px-3 py-1 rounded-full text-sm ${
                    word === currentWord
                      ? 'bg-amber-500 text-white font-medium'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* End early button */}
      <div className="p-4 text-center">
        <button
          onClick={handleEndEarly}
          className="px-6 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
        >
          End Session Early
        </button>
      </div>
    </div>
  );
}
