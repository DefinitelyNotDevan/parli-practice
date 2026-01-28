export default function SessionComplete({ topic, duration, wordHistory, onPracticeAgain, onNewTopic }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-emerald-800 text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold mb-2">Session Complete!</h1>
        <p className="text-green-200 mb-8">Great job practicing your impromptu speaking skills.</p>

        {/* Session summary */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Session Summary</h2>

          <div className="space-y-4 text-left">
            <div>
              <p className="text-sm text-green-200">Topic</p>
              <p className="font-medium">"{topic}"</p>
            </div>

            <div>
              <p className="text-sm text-green-200">Duration</p>
              <p className="font-medium">{duration} seconds</p>
            </div>

            <div>
              <p className="text-sm text-green-200">Words Integrated ({wordHistory.length})</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {wordHistory.map((word, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/20 rounded-full text-sm"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onPracticeAgain}
            className="px-6 py-3 bg-white text-green-800 font-semibold rounded-xl hover:bg-green-50 transition-colors"
          >
            Practice Again
          </button>
          <button
            onClick={onNewTopic}
            className="px-6 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors"
          >
            New Topic
          </button>
        </div>
      </div>
    </div>
  );
}
