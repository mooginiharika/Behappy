import React from 'react';
import type { Page, UserCategory } from '../types';

interface HomeProps {
  userCategory: UserCategory;
  setPage: (page: Page) => void;
  surveyTaken: boolean;
}

const InfoCard: React.FC<{ title: string; description: string; page: Page; setPage: (page: Page) => void; icon: JSX.Element; isEmergency?: boolean }> = ({ title, description, page, setPage, icon, isEmergency = false }) => (
    <div className={`bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-slate-200 flex flex-col ${isEmergency ? 'border-red-300 hover:border-red-400' : ''}`}>
        <div className={`flex items-center justify-center w-12 h-12 rounded-full mb-4 ${isEmergency ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-slate-800">{title}</h3>
        <p className="text-slate-600 mb-4 flex-grow">{description}</p>
        <button onClick={() => setPage(page)} className={`font-semibold transition-colors self-start ${isEmergency ? 'text-red-600 hover:text-red-800' : 'text-blue-600 hover:text-blue-800'}`}>
            Explore &rarr;
        </button>
    </div>
);

const HomePage: React.FC<HomeProps> = ({ userCategory, setPage, surveyTaken }) => {
  const getWelcomeMessage = () => {
    switch(userCategory) {
      case 'high_support':
        return "It's okay to not be okay. We're glad you're here and there are resources to support you.";
      case 'moderate':
        return "Taking time to check in with yourself is important. Explore resources that can help you on your journey.";
      case 'normal':
      default:
        return "Welcome! We're here to help you maintain your mental wellness and thrive.";
    }
  };
  
  return (
    <div className="container mx-auto max-w-6xl p-4 sm:p-6 md:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">Your Personal Wellness Space</h1>
        <p className="text-lg text-slate-600">{getWelcomeMessage()}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {!surveyTaken && (
            <InfoCard
                title="Wellness Check-in"
                description="Complete a brief, confidential check-in to help us personalize your experience."
                page="survey"
                setPage={setPage}
                icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>}
            />
        )}
        <InfoCard 
            title="Daily Wellness Tracker" 
            description="Build positive habits by completing daily check-ins for meditation, journaling, and more."
            page="tracker"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
        />
         <InfoCard
            title="Guided Meditation"
            description="Find peace and focus with guided sessions for breathing, mindfulness, and more."
            page="meditation"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
        />
        <InfoCard
            title="Medication Reminders"
            description="Track your medication schedule and set reminders to help you stay on track."
            page="medication-reminder"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
        />
        <InfoCard 
            title="Learn About Wellness" 
            description="Understand common mental health topics, their symptoms, and ways to cope."
            page="issues"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
        />
        <InfoCard 
            title="Find Professional Help" 
            description="Locate nearby hospitals, clinics, and therapists for professional support."
            page="find-help"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <InfoCard 
            title="Connect with Community" 
            description="Chat anonymously with peers who share similar goals and experiences in a safe space."
            page="community"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
         <InfoCard 
            title="Immediate Crisis Support" 
            description="Access helplines and emergency contacts if you are in a crisis."
            page="emergency"
            setPage={setPage}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
            isEmergency={true}
        />
      </div>

      <div className="mt-16 pt-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Quick Navigation</h2>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <button onClick={() => setPage('tracker')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Daily Tracker</button>
          <button onClick={() => setPage('meditation')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Guided Meditation</button>
          <button onClick={() => setPage('medication-reminder')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Medication Reminders</button>
          <button onClick={() => setPage('issues')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Learn Wellness</button>
          <button onClick={() => setPage('find-help')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Find Help</button>
          <button onClick={() => setPage('community')} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors">Community</button>
          <button onClick={() => setPage('emergency')} className="bg-red-100 border border-red-300 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 transition-colors">Crisis Support</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;