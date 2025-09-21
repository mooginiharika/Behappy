import React, { useState, useEffect } from 'react';
import type { EmergencyContact } from '../types';

const nationalHelplines = [
    {
      name: "Aasra",
      country: "India",
      phone: "+91-9820466726",
      phoneLink: "tel:+919820466726",
      description: "A 24/7 helpline for those who are emotionally distressed.",
    },
    {
      name: "Vandrevala Foundation",
      country: "India",
      phone: "+91-9999666555",
      phoneLink: "tel:+919999666555",
      description: "A mental health helpline that offers free psychological counseling.",
    },
    {
      name: "iCALL",
      country: "India",
      phone: "022-25521111",
      phoneLink: "tel:02225521111",
      description: "A psychosocial helpline run by the Tata Institute of Social Sciences.",
    },
];

const EmergencyServiceCard: React.FC<{ name: string; number: string; tel: string; description: string; }> = ({ name, number, tel, description }) => (
    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-center">
        <h3 className="text-xl font-semibold text-slate-800">{name}</h3>
        <p className="text-3xl font-bold text-red-600 tracking-wider my-2">
            <a href={tel} className="hover:underline">{number}</a>
        </p>
        <p className="text-slate-500 text-sm mb-4">{description}</p>
        <a href={tel} className="inline-block w-full bg-red-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition-colors">
            Call Now
        </a>
    </div>
);


const EmergencyPage: React.FC = () => {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  // Load contacts from localStorage on initial render
  useEffect(() => {
    try {
      const savedContacts = localStorage.getItem('emergencyContacts');
      if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
      }
    } catch (error) {
      console.error("Failed to parse emergency contacts from localStorage", error);
    }
  }, []);

  const updateAndPersistContacts = (newContacts: EmergencyContact[]) => {
    setContacts(newContacts);
    localStorage.setItem('emergencyContacts', JSON.stringify(newContacts));
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim() && newPhone.trim() && contacts.length < 3) {
      const newContact: EmergencyContact = {
        id: Date.now(),
        name: newName.trim(),
        phone: newPhone.trim(),
      };
      updateAndPersistContacts([...contacts, newContact]);
      setNewName('');
      setNewPhone('');
    }
  };

  const handleRemoveContact = (id: number) => {
    const updatedContacts = contacts.filter(contact => contact.id !== id);
    updateAndPersistContacts(updatedContacts);
  };

  return (
    <div className="min-h-screen bg-rose-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full">
        <h1 className="text-4xl font-bold text-red-600 mb-4 text-center">Immediate Crisis Support</h1>
        <p className="text-slate-600 mb-8 text-lg text-center">
          If you are in a crisis, please reach out. You are not alone, and help is available.
        </p>
        
        {/* Immediate Emergency Services */}
        <section className="mb-10">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4 text-center">Immediate Emergency Services (India)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <EmergencyServiceCard 
                    name="Police" 
                    number="112"
                    tel="tel:112"
                    description="National Emergency Helpline for immediate police assistance."
                />
                <EmergencyServiceCard 
                    name="Ambulance" 
                    number="108"
                    tel="tel:108"
                    description="National Ambulance Helpline for medical emergencies."
                />
                <EmergencyServiceCard 
                    name="Suicide Helpline" 
                    number="1800-599-0019"
                    tel="tel:18005990019"
                    description="KIRAN Mental Health Rehabilitation Helpline."
                />
            </div>
        </section>


        {/* Personal Emergency Contacts Section */}
        <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4 border-b-2 border-rose-200 pb-2">Your Emergency Contacts</h2>
            {contacts.length > 0 ? (
                <div className="space-y-4">
                    {contacts.map(contact => (
                        <div key={contact.id} className="bg-rose-50 border border-rose-200 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="font-bold text-slate-800 text-lg">{contact.name}</p>
                                <a href={`tel:${contact.phone}`} className="text-slate-600 hover:underline">{contact.phone}</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <a href={`tel:${contact.phone}`} className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm">Call</a>
                                <button onClick={() => handleRemoveContact(contact.id)} className="text-slate-500 hover:text-red-600" aria-label={`Remove ${contact.name}`}>
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-slate-500">You haven't added any personal contacts yet.</p>
            )}

            {contacts.length < 3 && (
                <form onSubmit={handleAddContact} className="mt-4 p-4 bg-slate-50 rounded-lg border">
                    <h3 className="font-semibold mb-2 text-slate-700">Add a New Contact</h3>
                    <div className="flex flex-col sm:flex-row gap-2">
                        <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="Name" required className="flex-grow px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500" />
                        <input type="tel" value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="Phone Number" required className="flex-grow px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500" />
                        <button type="submit" className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">Save</button>
                    </div>
                </form>
            )}
        </section>
        
        {/* Helplines Section */}
        <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4 border-b-2 border-rose-200 pb-2">Other Professional Helplines</h2>
            <div className="space-y-4">
                {nationalHelplines.map(line => (
                    <div key={line.name} className="bg-slate-50 border border-slate-200 rounded-lg p-4 sm:flex items-center justify-between">
                        <div>
                           <h3 className="text-lg font-semibold text-slate-800">{line.name} ({line.country})</h3>
                           <p className="text-slate-500 text-sm">{line.description}</p>
                        </div>
                        <div className="mt-3 sm:mt-0 flex-shrink-0">
                           <a href={line.phoneLink} className="inline-block bg-slate-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-700 transition-colors">
                                Call {line.phone}
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        <div className="mt-8 p-4 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg text-sm text-center">
          <p className="font-bold">Disclaimer:</p>
          <p>This app is not a substitute for professional medical advice. If you are in a life-threatening situation, please call your local emergency number immediately.</p>
        </div>
      </div>
    </div>
  );
};

export default EmergencyPage;