import React from 'react';
import ProfileDropdown from './ProfileDropdown';
import type { Page } from '../types';

interface NavbarProps {
  onLogout: () => void;
  page: Page;
  setPage: (page: Page) => void;
}

const NavLink: React.FC<{
  targetPage: Page;
  currentPage: Page;
  setPage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ targetPage, currentPage, setPage, children }) => {
  const isActive = currentPage === targetPage;
  return (
    <button
      onClick={() => setPage(targetPage)}
      className={`px-3 py-2 rounded-md text-sm font-medium ${
        isActive
          ? 'bg-blue-100 text-blue-700'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {children}
    </button>
  );
};

const Navbar: React.FC<NavbarProps> = ({ onLogout, page, setPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => setPage('home')} className="flex-shrink-0">
              <span className="text-2xl font-bold text-slate-800">Aura</span>
            </button>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <NavLink targetPage="home" currentPage={page} setPage={setPage}>Home</NavLink>
                <NavLink targetPage="tracker" currentPage={page} setPage={setPage}>Tracker</NavLink>
                <NavLink targetPage="issues" currentPage={page} setPage={setPage}>Learn</NavLink>
                <NavLink targetPage="find-help" currentPage={page} setPage={setPage}>Find Help</NavLink>
                <NavLink targetPage="community" currentPage={page} setPage={setPage}>Community</NavLink>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <ProfileDropdown onLogout={onLogout} />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
