import { useState, useCallback } from 'react';
import { getRandomTopic } from './data/topics';
import TopicSelector from './components/TopicSelector';
import TimerSelector from './components/TimerSelector';
import SpeakingSession from './components/SpeakingSession';
import SessionComplete from './components/SessionComplete';

const SCREENS = {
  SETUP: 'setup',
  SPEAKING: 'speaking',
  COMPLETE: 'complete',
};

function App() {
  const [screen, setScreen] = useState(SCREENS.SETUP);
  const [topic, setTopic] = useState(getRandomTopic());
  const [duration, setDuration] = useState(30);
  const [wordHistory, setWordHistory] = useState([]);

  const handleStart = () => {
    setScreen(SCREENS.SPEAKING);
  };

  const handleComplete = useCallback((words) => {
    setWordHistory(words);
    setScreen(SCREENS.COMPLETE);
  }, []);

  const handlePracticeAgain = () => {
    setWordHistory([]);
    setScreen(SCREENS.SETUP);
  };

  const handleNewTopic = () => {
    setTopic(getRandomTopic(topic));
    setWordHistory([]);
    setScreen(SCREENS.SETUP);
  };

  if (screen === SCREENS.SPEAKING) {
    return (
      <SpeakingSession
        topic={topic}
        duration={duration}
        onComplete={handleComplete}
      />
    );
  }

  if (screen === SCREENS.COMPLETE) {
    return (
      <SessionComplete
        topic={topic}
        duration={duration}
        wordHistory={wordHistory}
        onPracticeAgain={handlePracticeAgain}
        onNewTopic={handleNewTopic}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
            Parli Practice
          </h1>
          <p className="text-slate-600">
            Practice impromptu speaking for parliamentary debates
          </p>
        </div>

        {/* Topic selector */}
        <TopicSelector topic={topic} onNewTopic={setTopic} />

        {/* Timer selector */}
        <TimerSelector
          duration={duration}
          onDurationChange={setDuration}
          onStart={handleStart}
        />

        {/* Instructions */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p className="mb-2">How it works:</p>
          <ol className="space-y-1">
            <li>1. Speak on your topic continuously</li>
            <li>2. Every 5 seconds, a new word appears</li>
            <li>3. Weave each word into your argument</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default App;
