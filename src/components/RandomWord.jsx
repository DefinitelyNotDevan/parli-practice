import { useEffect, useState } from 'react';

export default function RandomWord({ word }) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (word) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [word]);

  if (!word) return null;

  return (
    <div className="text-center py-8">
      <p className="text-sm font-medium text-amber-600 uppercase tracking-wide mb-2">
        Work This Word Into Your Speech
      </p>
      <div
        className={`inline-block px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl shadow-lg transition-all duration-300 ${
          isAnimating ? 'scale-110 shadow-xl' : 'scale-100'
        }`}
      >
        <span className="text-3xl md:text-4xl font-bold text-white">
          {word}
        </span>
      </div>
    </div>
  );
}
