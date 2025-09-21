export type Page =
  | 'login'
  | 'survey'
  | 'home'
  | 'issues'
  | 'find-help'
  | 'community'
  | 'tracker'
  | 'emergency'
  | 'meditation'
  | 'medication-reminder';

export type UserCategory = 'normal' | 'moderate' | 'high_support';

// Based on Google Places API response for nearbySearch
export interface Place {
  place_id: string;
  name: string;
  vicinity?: string;
  formatted_phone_number?: string;
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  members: number;
}

export interface CommunityMember {
  id: string;
  name: string;
  sharedGoal: string;
  online?: boolean;
  phone?: string;
}

// Gamification and Tracker types
export type ActivityName = 'Meditation' | 'Journaling' | 'Exercise';

export interface Activity {
  name: ActivityName;
  completed: boolean;
  description: string;
}

export interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
  time?: string;
}

export interface TrackerData {
  streak: number;
  lastVisited: string; // YYYY-MM-DD
  activities: Activity[];
  todos: TodoItem[];
}

// Expanded type for structured issue content
export interface MentalIssue {
  title: string;
  content: {
    symptoms: string[];
    selfManagement: string[];
    whenToSeeDoctor: string;
  } | null;
}

// Type for personal emergency contacts
export interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
}

// Type for Guided Meditation sessions
export interface Meditation {
  id: string;
  title: string;
  duration: number; // in minutes
  description: string;
  category: 'Breathing' | 'Body Scan' | 'Mindfulness';
}

// Type for Medication Reminders
export interface MedicationReminder {
  id: number;
  name: string;
  dosage: string;
  time: string;
  reminderEnabled: boolean;
}