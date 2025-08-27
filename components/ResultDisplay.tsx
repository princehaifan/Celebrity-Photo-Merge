
import React from 'react';

interface ResultDisplayProps {
  isLoading: boolean;
  imageUrl: string | null;
  sceneName: string;
}

const LoadingSpinner: React.FC = () => (
  <div className="text-center p-8">
    <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-cyan-500"></div>
    <p className="mt-4 text-lg text-gray-400">Generating your masterpiece...</p>
    <p className="text-sm text-gray-500">This may take a moment. The AI is working hard!</p>
  </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, imageUrl, sceneName }) => {
  if (isLoading) {
    return (
      <div className="mt-8 bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <LoadingSpinner />
      </div>
    );
  }

  if (!imageUrl) {
    return null;
  }

  return (
    <div className="mt-8 bg-gray-800 rounded-lg shadow-xl p-6 md:p-8 border border-gray-700">
      <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
        Your Unseen Reality!
      </h2>
      <div className="max-w-2xl mx-auto">
        <img src={imageUrl} alt={`AI generated image in scene: ${sceneName}`} className="rounded-lg shadow-2xl w-full" />
      </div>
      <div className="text-center mt-6">
        <a
          href={imageUrl}
          download={`celebrity-merge-${sceneName.toLowerCase().replace(/\s+/g, '-')}.png`}
          className="inline-block px-6 py-3 text-md font-bold rounded-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-green-400 to-teal-500 text-white shadow-lg hover:shadow-green-500/50"
        >
          Download Image
        </a>
      </div>
    </div>
  );
};

export default ResultDisplay;
