
import React from 'react';

const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0110 14.07a5 5 0 01-2.43.995c-.346.034-.682.055-1.01.07A7 7 0 0010 21h3a7 7 0 00-2.93-3.93zM6.61 11.23c.87-.49 1.91-.73 2.99-.73s2.12.24 2.99.73A3 3 0 0114 14v1a3 3 0 01-3 3H5a3 3 0 01-3-3v-1a3 3 0 011.61-2.77z" />
  </svg>
);

const CommunityPlaceholder: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg">
        <UsersIcon className="w-16 h-16 mx-auto text-emerald-500 mb-4" />
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome to the Community Space</h1>
        <p className="text-slate-600 mb-6">
          You're on the path to general wellness. This is where you would connect with others who share your goals, join group sessions, and find supportive resources.
        </p>
        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
          <p className="font-semibold text-emerald-800">Feature Under Development</p>
          <p className="text-sm text-emerald-700">Our community matching feature is being carefully crafted to ensure a safe and positive experience for everyone.</p>
        </div>
         <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">
          &larr; Back to start
        </button>
      </div>
    </div>
  );
};

export default CommunityPlaceholder;
