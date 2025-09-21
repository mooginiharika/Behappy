import React, { useState, useEffect } from 'react';
import type { MedicationReminder } from '../types';

interface MedicationReminderProps {
  onReset: () => void;
}

const MedicationReminderPage: React.FC<MedicationReminderProps> = ({ onReset }) => {
  const [medications, setMedications] = useState<MedicationReminder[]>([]);
  const [formState, setFormState] = useState({ name: '', dosage: '', time: '' });
  const [notificationPermission, setNotificationPermission] = useState(Notification.permission);
  
  useEffect(() => {
    try {
      const savedMeds = localStorage.getItem('medications');
      if (savedMeds) {
        setMedications(JSON.parse(savedMeds));
      }
    } catch (e) {
      console.error("Failed to parse medications from localStorage", e);
    }
  }, []);

  const updateAndPersistMeds = (newMeds: MedicationReminder[]) => {
    setMedications(newMeds);
    localStorage.setItem('medications', JSON.stringify(newMeds));
  };
  
  const handleRequestPermission = async () => {
    if (!('Notification' in window)) {
      alert("This browser does not support desktop notification");
      return;
    }
    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
  };

  const setReminder = (med: MedicationReminder) => {
    if (notificationPermission !== 'granted' || !med.reminderEnabled) return;

    const [hours, minutes] = med.time.split(':').map(Number);
    const now = new Date();
    const reminderTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);

    let timeUntilReminder = reminderTime.getTime() - now.getTime();

    // If the time has already passed for today, schedule it for tomorrow
    if (timeUntilReminder < 0) {
      reminderTime.setDate(reminderTime.getDate() + 1);
      timeUntilReminder = reminderTime.getTime() - now.getTime();
    }

    setTimeout(() => {
      new Notification('Medication Reminder', {
        body: `It's time to take your ${med.name} (${med.dosage}).`,
        icon: '/favicon.svg' // Optional: add an icon
      });
    }, timeUntilReminder);
  };

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.dosage && formState.time) {
      const newMed: MedicationReminder = {
        id: Date.now(),
        name: formState.name,
        dosage: formState.dosage,
        time: formState.time,
        reminderEnabled: notificationPermission === 'granted',
      };
      updateAndPersistMeds([...medications, newMed]);
      setReminder(newMed);
      setFormState({ name: '', dosage: '', time: '' });
    }
  };

  const handleRemoveMedication = (id: number) => {
    updateAndPersistMeds(medications.filter(med => med.id !== id));
  };
  
  const handleToggleReminder = (id: number) => {
      const updatedMeds = medications.map(med => {
          if (med.id === id) {
              const updatedMed = { ...med, reminderEnabled: !med.reminderEnabled };
              if (updatedMed.reminderEnabled) {
                  setReminder(updatedMed);
              }
              return updatedMed;
          }
          return med;
      });
      updateAndPersistMeds(updatedMeds);
  };

  return (
    <div className="container mx-auto max-w-3xl p-4 sm:p-6 md:p-8">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800">Medication Reminders</h1>
        <p className="text-slate-600 mt-1 mb-6">Keep track of your medication schedule.</p>
        
        {notificationPermission !== 'granted' && (
            <div className="p-4 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg mb-6">
                <p className="font-bold">Enable Notifications</p>
                <p className="text-sm">To receive reminders, you need to allow notifications.</p>
                <button onClick={handleRequestPermission} className="mt-2 bg-yellow-600 text-white font-semibold px-3 py-1 rounded-md text-sm hover:bg-yellow-700">
                    {notificationPermission === 'denied' ? 'Permission Denied - Check Settings' : 'Allow Notifications'}
                </button>
            </div>
        )}

        {/* Add Medication Form */}
        <form onSubmit={handleAddMedication} className="bg-slate-50 p-4 rounded-lg border mb-8">
          <h2 className="text-xl font-bold text-slate-700 mb-4">Add New Medication</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <input type="text" value={formState.name} onChange={e => setFormState({...formState, name: e.target.value})} placeholder="Medication Name" required className="sm:col-span-2 px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500" />
            <input type="text" value={formState.dosage} onChange={e => setFormState({...formState, dosage: e.target.value})} placeholder="Dosage (e.g., 10mg)" required className="px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500" />
            <input type="time" value={formState.time} onChange={e => setFormState({...formState, time: e.target.value})} required className="px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="sm:col-span-2 bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors">Add Medication</button>
          </div>
        </form>

        {/* Medication List */}
        <section>
          <h2 className="text-2xl font-bold text-slate-700 mb-4">Your Schedule</h2>
          {medications.length > 0 ? (
            <ul className="space-y-3">
              {medications.map(med => (
                <li key={med.id} className="bg-white p-4 rounded-lg border flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <p className="font-bold text-lg text-slate-800">{med.name}</p>
                    <p className="text-slate-500">Dosage: {med.dosage}</p>
                    <p className="text-slate-500">Time: {med.time}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-3 sm:mt-0">
                    {notificationPermission === 'granted' && (
                        <button onClick={() => handleToggleReminder(med.id)} className={`px-3 py-1 text-sm rounded-full ${med.reminderEnabled ? 'bg-green-200 text-green-800' : 'bg-slate-200 text-slate-800'}`}>
                            {med.reminderEnabled ? 'Reminder ON' : 'Reminder OFF'}
                        </button>
                    )}
                    <button onClick={() => handleRemoveMedication(med.id)} className="text-red-500 hover:text-red-700 font-semibold">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-center py-4">You have not added any medications yet.</p>
          )}
        </section>
        
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 text-blue-800 rounded-lg text-sm">
            <p><span className="font-bold">Note:</span> Reminders only work if this application is open in a browser tab. This feature is not a substitute for professional medical advice or a dedicated reminder app.</p>
        </div>
      </div>
      <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">
        &larr; Back to start
      </button>
    </div>
  );
};

export default MedicationReminderPage;