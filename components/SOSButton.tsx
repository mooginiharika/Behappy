
import React from 'react';
import type { Page } from '../types';

interface SOSButtonProps {
    setPage: (page: Page) => void;
}

const SOSButton: React.FC<SOSButtonProps> = ({ setPage }) => {
  return (
    <button
      onClick={() => setPage('emergency')}
      className="fixed bottom-6 right-6 z-40 bg-red-500 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-red-600 transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-red-300"
      aria-label="Emergency SOS"
    >
      <span className="font-bold text-xl">SOS</span>
    </button>
  );
};

export default SOSButton;
