
import React from 'react';
import type { Scene } from '../types';

interface SceneSelectorProps {
  scenes: Scene[];
  selectedSceneId: string | null;
  onSelectScene: (id: string) => void;
}

const SceneSelector: React.FC<SceneSelectorProps> = ({ scenes, selectedSceneId, onSelectScene }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {scenes.map((scene) => (
        <div
          key={scene.id}
          onClick={() => onSelectScene(scene.id)}
          className={`relative rounded-lg overflow-hidden cursor-pointer transform transition-transform duration-300 hover:scale-105 group border-4
            ${selectedSceneId === scene.id ? 'border-cyan-500' : 'border-transparent hover:border-cyan-700'}`}
        >
          <img src={scene.thumbnail} alt={scene.name} className="w-full h-32 object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-end p-2">
            <h4 className="text-white font-semibold text-sm">{scene.name}</h4>
          </div>
          {selectedSceneId === scene.id && (
            <div className="absolute top-2 right-2 bg-cyan-500 rounded-full h-6 w-6 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SceneSelector;
