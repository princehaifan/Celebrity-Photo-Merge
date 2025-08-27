import React from 'react';

interface CelebrityInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const CelebrityInput: React.FC<CelebrityInputProps> = ({ value, onChange }) => {
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="e.g., Zendaya"
        className="w-full h-48 text-center text-2xl bg-gray-700 border-2 border-gray-600 rounded-lg transition-all duration-300 placeholder-gray-500 hover:border-cyan-500 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/30"
      />
    </div>
  );
};

export default CelebrityInput;
