
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
        Celebrity Photo Merge
      </h1>
      <p className="mt-3 text-lg text-gray-400">
        Create realistic photos of you with your favorite stars in unforgettable settings.
      </p>
    </header>
  );
};

export default Header;
