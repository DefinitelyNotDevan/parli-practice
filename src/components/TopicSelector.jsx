import { getRandomTopic } from '../data/topics';

export default function TopicSelector({ topic, onNewTopic }) {
  const handleNewTopic = () => {
    onNewTopic(getRandomTopic(topic));
  };

  return (
    <div className="text-center mb-8">
      <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
        Your Topic
      </h2>
      <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 px-4">
        "{topic}"
      </p>
      <button
        onClick={handleNewTopic}
        className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded-lg transition-colors"
      >
        Get New Topic
      </button>
    </div>
  );
}
