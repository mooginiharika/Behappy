import React, { useState, useEffect } from 'react';
import type { Page, UserCategory, TrackerData, Activity, TodoItem } from './types';

import LoginPage from './pages/Login';
import SurveyPage from './pages/Survey';
import HomePage from './pages/Home';
import IssuesPage from './pages/Issues';
import FindHelpPage from './pages/FindHelpPage';
import CommunityPage from './pages/Community';
import TrackerPage from './pages/TrackerPage';
import EmergencyPage from './pages/Emergency';
import MeditationPage from './pages/Meditation';
import MedicationReminderPage from './pages/MedicationReminder';

import Navbar from './components/Navbar';
import BottomNavbar from './components/BottomNavbar';
import SOSButton from './components/SOSButton';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>('home');
  const [userCategory, setUserCategory] = useState<UserCategory>('normal');
  const [trackerData, setTrackerData] = useState<TrackerData | null>(null);
  const [surveyTaken, setSurveyTaken] = useState<boolean>(false);

  const getTodayDateString = () => new Date().toISOString().split('T')[0];

  // Initialize or update tracker data daily
  useEffect(() => {
    if (isLoggedIn) {
      const today = getTodayDateString();
      if (!trackerData || trackerData.lastVisited !== today) {
        // New day or first login
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toISOString().split('T')[0];

        const isConsecutive = trackerData?.lastVisited === yesterdayString;
        const currentStreak = trackerData ? trackerData.streak : 0;

        const incompleteTodos = trackerData?.todos.filter(t => !t.completed) || [];
        
        setTrackerData({
          streak: isConsecutive ? currentStreak + 1 : 1,
          lastVisited: today,
          activities: [
            { name: 'Meditation', description: '5 minutes of quiet reflection.', completed: false },
            { name: 'Journaling', description: 'Write down one positive thought.', completed: false },
            { name: 'Exercise', description: 'A 10-minute walk or stretch.', completed: false },
          ],
          todos: incompleteTodos,
        });
      }
    }
  }, [isLoggedIn, page]); // Reruns on page change to capture day change

  const handleLogin = () => {
    setIsLoggedIn(true);
    setSurveyTaken(false); // Reset survey status on new login
    setPage('survey');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage('login'); 
    setUserCategory('normal');
    setTrackerData(null);
    setSurveyTaken(false);
  };

  const handleSurveyComplete = (category: UserCategory) => {
    setUserCategory(category);
    setSurveyTaken(true); // Mark survey as taken
    setPage('home');
  };

  const handleSurveySkip = () => {
    setUserCategory('normal'); // Default category on skip
    setSurveyTaken(false); // It wasn't taken, so they can take it later
    setPage('home');
  };


  const updateTrackerData = (newData: Partial<TrackerData>) => {
    setTrackerData(prev => prev ? { ...prev, ...newData } : null);
  };
  
  const resetToHome = () => setPage('home');

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage userCategory={userCategory} setPage={setPage} surveyTaken={surveyTaken} />;
      case 'issues':
        return <IssuesPage onReset={resetToHome} />;
      case 'find-help':
        return <FindHelpPage />;
      case 'community':
        return <CommunityPage onReset={resetToHome} />;
      case 'tracker':
        return <TrackerPage onReset={resetToHome} trackerData={trackerData} onUpdate={updateTrackerData} />;
      case 'emergency':
        return <EmergencyPage />;
      case 'survey':
        return <SurveyPage onComplete={handleSurveyComplete} onSkip={handleSurveySkip} />;
      case 'meditation':
        return <MeditationPage onReset={resetToHome} />;
      case 'medication-reminder':
        return <MedicationReminderPage onReset={resetToHome} />;
      default:
        return <HomePage userCategory={userCategory} setPage={setPage} surveyTaken={surveyTaken} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const pagesWithNav = ['home', 'issues', 'find-help', 'community', 'tracker', 'meditation', 'medication-reminder'];
  const showNav = pagesWithNav.includes(page);

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {showNav && <Navbar page={page} setPage={setPage} onLogout={handleLogout} />}
      <main className={`pb-20 md:pb-0 ${showNav ? 'pt-16' : ''}`}>
        {renderPage()}
      </main>
      {isLoggedIn && page !== 'emergency' && <SOSButton setPage={setPage} />}
      {showNav && <BottomNavbar page={page} setPage={setPage} />}
    </div>
  );
};

export default App;