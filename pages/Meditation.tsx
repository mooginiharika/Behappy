import React, { useState, useEffect } from 'react';
import type { Meditation } from '../types';

interface MeditationPageProps {
  onReset: () => void;
}

const mockMeditations: Meditation[] = [
    { id: 'm1', title: '5-Minute Breathing', duration: 5, category: 'Breathing', description: 'A short session to center yourself through controlled breathing.' },
    { id: 'm2', title: '10-Minute Body Scan', duration: 10, category: 'Body Scan', description: 'Bring awareness to your body, releasing tension from head to toe.' },
    { id: 'm3', title: 'Mindful Awareness', duration: 15, category: 'Mindfulness', description: 'Observe your thoughts without judgment and find stillness within.' },
    { id: 'm4', title: 'Quick Reset', duration: 3, category: 'Breathing', description: 'A very short breathing exercise to quickly reduce stress.' },
    { id: 'm5', title: 'Gratitude Meditation', duration: 10, category: 'Mindfulness', description: 'Focus on things you are grateful for to cultivate positivity.' },
];

const MeditationCard: React.FC<{ meditation: Meditation; onSelect: () => void }> = ({ meditation, onSelect }) => (
    <div onClick={onSelect} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-slate-200 cursor-pointer">
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${meditation.category === 'Breathing' ? 'bg-blue-100 text-blue-800' : meditation.category === 'Body Scan' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-800'}`}>
            {meditation.category}
        </span>
        <h3 className="text-xl font-bold mb-2 text-slate-800">{meditation.title}</h3>
        <p className="text-slate-600 mb-4">{meditation.description}</p>
        <div className="text-sm font-medium text-slate-500">{meditation.duration} minutes</div>
    </div>
);

const MeditationPlayer: React.FC<{ meditation: Meditation; onBack: () => void }> = ({ meditation, onBack }) => {
    const [timeLeft, setTimeLeft] = useState(meditation.duration * 60);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);
    
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl mx-auto flex flex-col items-center">
            <button onClick={onBack} className="text-sm text-blue-600 hover:underline mb-4 self-start">
              &larr; Back to sessions
            </button>
            <h2 className="text-3xl font-bold text-slate-800">{meditation.title}</h2>
            <p className="text-slate-500 mt-2 mb-8">{meditation.category} &bull; {meditation.duration} minutes</p>
            
            <div className="w-48 h-48 bg-slate-100 rounded-full flex items-center justify-center my-8">
                <span className="text-5xl font-mono font-bold text-slate-700">{formatTime(timeLeft)}</span>
            </div>
            
            <div className="flex gap-4">
                <button onClick={() => setIsActive(!isActive)} className={`w-36 text-white font-bold py-3 px-6 rounded-lg transition-colors ${isActive ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                    {isActive ? 'Pause' : timeLeft === 0 ? 'Start Over' : 'Start'}
                </button>
                {timeLeft === 0 && <button onClick={onBack} className="w-36 bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-700">Finish Session</button>}
            </div>
        </div>
    );
};


const MeditationPage: React.FC<MeditationPageProps> = ({ onReset }) => {
    const [selectedMeditation, setSelectedMeditation] = useState<Meditation | null>(null);

    if (selectedMeditation) {
        return (
            <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
                <MeditationPlayer meditation={selectedMeditation} onBack={() => setSelectedMeditation(null)} />
            </div>
        );
    }
    
    return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Guided Meditations</h1>
                <p className="text-slate-600">Select a session below to begin your practice.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
                {mockMeditations.map(med => (
                    <MeditationCard key={med.id} meditation={med} onSelect={() => setSelectedMeditation(med)} />
                ))}
            </div>
            <div className="text-center">
                <button onClick={onReset} className="mt-12 text-sm text-slate-500 hover:text-slate-800 hover:underline">
                  &larr; Back to start
                </button>
            </div>
        </div>
    );
};

export default MeditationPage;
