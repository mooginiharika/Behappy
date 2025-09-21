import React, { useState, useMemo, useEffect } from 'react';
import type { TrackerData, Activity, TodoItem } from '../types';

interface TrackerPageProps {
  onReset: () => void;
  trackerData: TrackerData | null;
  onUpdate: (newData: Partial<TrackerData>) => void;
}

// Icons
const ClockIcon = () => <svg className="w-4 h-4 text-slate-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
const CheckCircleIcon = ({ completed, className = '' }: { completed: boolean, className?: string }) => (
  <svg className={`w-8 h-8 transition-colors ${completed ? 'text-blue-500' : 'text-slate-300'} ${className}`} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);


const TrackerPage: React.FC<TrackerPageProps> = ({ onReset, trackerData, onUpdate }) => {
    const [newTodo, setNewTodo] = useState('');
    const [newTodoTime, setNewTodoTime] = useState('');
    const [todoHistory, setTodoHistory] = useState<string[]>([]);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('todoHistory');
            if (savedHistory) {
                setTodoHistory(JSON.parse(savedHistory));
            }
        } catch (e) {
            console.error("Failed to parse todo history from localStorage", e);
        }
    }, []);

    const handleActivityToggle = (activityName: string) => {
        if (!trackerData) return;
        const updatedActivities = trackerData.activities.map(a =>
            a.name === activityName ? { ...a, completed: !a.completed } : a
        );
        onUpdate({ activities: updatedActivities });
    };

    const handleTodoToggle = (id: number) => {
        if (!trackerData) return;
        const updatedTodos = trackerData.todos.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        onUpdate({ todos: updatedTodos });
    };

    const handleAddTodo = () => {
        if (newTodo.trim() === '' || !trackerData) return;
        const newTodoItem: TodoItem = {
            id: Date.now(),
            text: newTodo.trim(),
            completed: false,
            time: newTodoTime || undefined,
        };
        onUpdate({ todos: [...trackerData.todos, newTodoItem] });

        const newText = newTodo.trim();
        if (!todoHistory.includes(newText)) {
            const updatedHistory = [...todoHistory, newText];
            setTodoHistory(updatedHistory);
            localStorage.setItem('todoHistory', JSON.stringify(updatedHistory));
        }

        setNewTodo('');
        setNewTodoTime('');
        setShowSuggestions(false);
    };
    
    const handleNewTodoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setNewTodo(value);
        if (value) {
            setSuggestions(todoHistory.filter(item => item.toLowerCase().includes(value.toLowerCase())));
            setShowSuggestions(true);
        } else {
            setShowSuggestions(false);
        }
    };
    
    const completedActivities = useMemo(() => trackerData?.activities.filter(a => a.completed).length ?? 0, [trackerData]);
    const totalActivities = trackerData?.activities.length ?? 3;

    if (!trackerData) {
        return (
            <div className="container mx-auto max-w-3xl p-8 text-center">
                <p className="text-slate-600">Loading tracker data...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-3xl p-4 sm:p-6 md:p-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Daily Wellness Tracker</h1>
                        <p className="text-slate-600 mt-1">Complete your tasks to build a streak!</p>
                    </div>
                    <div className="flex items-center gap-4 mt-4 sm:mt-0">
                         <div className="flex items-center gap-2 text-orange-600 font-semibold text-lg p-2 bg-orange-100 rounded-lg">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM10 4a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 4z" clipRule="evenodd" /></svg>
                            <span>{trackerData.streak} Day Streak</span>
                        </div>
                    </div>
                </div>

                {/* Daily Activities */}
                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-700 mb-4">Core Activities ({completedActivities}/{totalActivities})</h2>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {trackerData.activities.map((activity) => (
                            <ActivityCard key={activity.name} activity={activity} onToggle={handleActivityToggle} />
                        ))}
                    </div>
                </section>

                {/* To-Do List */}
                <section>
                    <h2 className="text-2xl font-bold text-slate-700 mb-4">Your To-Do List</h2>
                    <div className="bg-slate-50 p-4 rounded-lg">
                        <div className="relative">
                           <div className="flex gap-2 mb-1">
                                <input
                                    type="text"
                                    value={newTodo}
                                    onChange={handleNewTodoChange}
                                    onFocus={() => setShowSuggestions(true)}
                                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
                                    placeholder="Add a new wellness task..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                                <input 
                                    type="time"
                                    value={newTodoTime}
                                    onChange={(e) => setNewTodoTime(e.target.value)}
                                    className="px-2 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                                <button onClick={handleAddTodo} className="bg-blue-600 text-white font-semibold px-4 rounded-lg hover:bg-blue-700 transition-colors">Add</button>
                            </div>
                            {showSuggestions && suggestions.length > 0 && (
                                <ul className="absolute z-10 w-full bg-white border border-slate-300 rounded-lg shadow-lg mt-1 max-h-40 overflow-y-auto">
                                    {suggestions.map((s, i) => (
                                        <li key={i} onMouseDown={() => { setNewTodo(s); setShowSuggestions(false); }} className="px-4 py-2 hover:bg-slate-100 cursor-pointer">{s}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <ul className="space-y-2 mt-4">
                            {trackerData.todos.map(todo => (
                                <TodoItemView key={todo.id} todo={todo} onToggle={handleTodoToggle} />
                            ))}
                            {trackerData.todos.length === 0 && <p className="text-slate-500 text-center py-4">No personal tasks yet. Add one above!</p>}
                        </ul>
                    </div>
                </section>
            </div>
             <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">
                &larr; Back to start
            </button>
        </div>
    );
};

const ActivityCard: React.FC<{ activity: Activity; onToggle: (name: string) => void }> = ({ activity, onToggle }) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleToggle = () => {
        if (!activity.completed) {
            setIsAnimating(true);
            setTimeout(() => setIsAnimating(false), 400);
        }
        onToggle(activity.name);
    };

    return (
        <div className={`p-4 rounded-lg border-2 transition-all ${activity.completed ? 'bg-blue-50 border-blue-300' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">{activity.name}</h3>
                <button onClick={handleToggle} aria-label={`Mark ${activity.name} as ${activity.completed ? 'incomplete' : 'complete'}`}>
                    <CheckCircleIcon completed={activity.completed} className={isAnimating ? 'animate-pop-in' : ''} />
                </button>
            </div>
            <p className="text-sm text-slate-500 mt-1">{activity.description}</p>
        </div>
    );
};


const TodoItemView: React.FC<{ todo: TodoItem; onToggle: (id: number) => void }> = ({ todo, onToggle }) => (
    <li className="flex items-center gap-3 bg-white p-3 rounded-md border">
        <input
            type="checkbox"
            id={`todo-${todo.id}`}
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
        />
        <label htmlFor={`todo-${todo.id}`} className={`flex-grow text-slate-700 transition-all duration-300 cursor-pointer ${todo.completed ? 'line-through text-slate-400' : ''}`}>
            {todo.text}
        </label>
        {todo.time && (
            <div className={`flex items-center text-sm px-2 py-0.5 rounded-full ${todo.completed ? 'bg-slate-200 text-slate-500' : 'bg-blue-100 text-blue-700'}`}>
                <ClockIcon />
                {todo.time}
            </div>
        )}
    </li>
);

export default TrackerPage;
