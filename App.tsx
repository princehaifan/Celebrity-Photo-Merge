
import React, { useState, useCallback } from 'react';
import { Scene } from './types';
import { SCENES } from './constants';
import { generateMergedImage } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import CelebrityInput from './components/CelebrityInput';
import SceneSelector from './components/SceneSelector';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [userImage, setUserImage] = useState<{ file: File, previewUrl: string } | null>(null);
  const [celebrityInputMode, setCelebrityInputMode] = useState<'name' | 'upload'>('name');
  const [celebrityName, setCelebrityName] = useState<string>('');
  const [celebrityImage, setCelebrityImage] = useState<{ file: File, previewUrl: string } | null>(null);
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(SCENES[0]?.id || null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUserImage({ file, previewUrl: URL.createObjectURL(file) });
  };

  const handleCelebrityImageUpload = (file: File) => {
    setCelebrityImage({ file, previewUrl: URL.createObjectURL(file) });
  };

  const handleGenerateClick = useCallback(async () => {
    const isCelebrityProvided = celebrityInputMode === 'name' ? celebrityName.trim() !== '' : !!celebrityImage;
    if (!userImage || !isCelebrityProvided || !selectedSceneId) {
      setError("Please provide your photo, the celebrity's details, and select a scene.");
      return;
    }

    const selectedScene = SCENES.find(s => s.id === selectedSceneId);
    if (!selectedScene) {
        setError("Invalid scene selected.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const celebritySource = celebrityInputMode === 'name'
        ? { name: celebrityName }
        : { imageFile: celebrityImage!.file };
      const imageUrl = await generateMergedImage(userImage.file, celebritySource, selectedScene);
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [userImage, celebrityName, celebrityImage, selectedSceneId, celebrityInputMode]);

  const isCelebrityProvided = celebrityInputMode === 'name' ? celebrityName.trim() !== '' : !!celebrityImage;
  const isGenerateDisabled = !userImage || !isCelebrityProvided || !selectedSceneId || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />

        <div className="bg-gray-800 rounded-lg shadow-xl p-6 md:p-8 space-y-8 mt-8 border border-gray-700">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-cyan-400">1. Upload Your Photo</h3>
              <ImageUploader onImageUpload={handleImageUpload} previewUrl={userImage?.previewUrl || null} />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-cyan-400">2. Choose a Star</h3>
              <div className="flex w-full justify-center space-x-2 mb-4 bg-gray-700 p-1 rounded-lg">
                <button
                  onClick={() => setCelebrityInputMode('name')}
                  className={`w-1/2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${celebrityInputMode === 'name' ? 'bg-cyan-500 text-white shadow' : 'text-gray-300 hover:bg-gray-600'}`}
                  aria-pressed={celebrityInputMode === 'name'}
                >
                  Enter Name
                </button>
                <button
                  onClick={() => setCelebrityInputMode('upload')}
                  className={`w-1/2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${celebrityInputMode === 'upload' ? 'bg-cyan-500 text-white shadow' : 'text-gray-300 hover:bg-gray-600'}`}
                  aria-pressed={celebrityInputMode === 'upload'}
                >
                  Upload Photo
                </button>
              </div>
              {celebrityInputMode === 'name' ? (
                <CelebrityInput value={celebrityName} onChange={(e) => setCelebrityName(e.target.value)} />
              ) : (
                <ImageUploader onImageUpload={handleCelebrityImageUpload} previewUrl={celebrityImage?.previewUrl || null} />
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">3. Select a Scene</h3>
            <SceneSelector scenes={SCENES} selectedSceneId={selectedSceneId} onSelectScene={setSelectedSceneId} />
          </div>

          <div className="text-center pt-4">
            <button
              onClick={handleGenerateClick}
              disabled={isGenerateDisabled}
              className={`px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 transform hover:scale-105
                ${isGenerateDisabled
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg hover:shadow-cyan-500/50'
                }`}
            >
              {isLoading ? 'Creating Magic...' : 'Generate Image'}
            </button>
          </div>

        </div>

        {error && (
            <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
                <p>{error}</p>
            </div>
        )}
        
        <ResultDisplay isLoading={isLoading} imageUrl={generatedImageUrl} sceneName={SCENES.find(s => s.id === selectedSceneId)?.name || ''}/>

      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini. All generated images are AI-creations.</p>
      </footer>
    </div>
  );
};

export default App;
