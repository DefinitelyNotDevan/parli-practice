const durations = [
  { value: 15, label: '15s' },
  { value: 30, label: '30s' },
  { value: 45, label: '45s' },
  { value: 60, label: '60s' },
];

export default function TimerSelector({ duration, onDurationChange, onStart }) {
  return (
    <div className="text-center">
      <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
        Speaking Duration
      </h2>
      <div className="flex justify-center gap-2 mb-6">
        {durations.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onDurationChange(value)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              duration === value
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        onClick={onStart}
        className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg"
      >
        Start Speaking
      </button>
    </div>
  );
}
