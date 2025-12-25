
// Navigation screens
export type Screen = 'LOGIN' | 'REGISTER' | 'HOME' | 'COURSES' | 'CHAT' | 'PROFILE' | 'GRADES' | 'GRADE_DETAIL' | 'CALENDAR' | 'ACTIVITY' | 'COURSE_DETAIL';

// User profile interface
export interface User {
  name: string;
  avatar: string;
  grade: string;
  school: string;
  average: number;
}

// Course interface
export interface Course {
  id: string;
  title: string;
  time: string;
  room: string;
  teacher: string;
  color: string;
  icon: string;
  day?: string;
  imageUrl?: string;
  description?: string;
  modules?: number;
  rating?: number;
}

// Calendar Event interface
export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  location: string;
  color: 'red' | 'blue' | 'green' | 'purple';
  icon: string;
  isUrgent?: boolean;
  progress?: number; // 0 to 100
  type: 'exam' | 'homework' | 'activity' | 'course';
}

// Activity Interface for the notification feed
export interface ActivityFeedItem {
  id: string;
  type: 'note' | 'urgent' | 'devoir' | 'message' | 'systeme';
  title: string;
  subtitle?: string;
  content?: string;
  value?: string; // e.g. "16 / 20"
  footer?: string; // e.g. "Moyenne de classe: 12.5"
  time: string;
  dateGroup: 'Aujourd\'hui' | 'Hier' | 'Plus tôt';
  icon: string;
  isRead: boolean;
  color: string;
}

// Academic grade interface
export interface Grade {
  id: string;
  subject: string;
  score: number;
  total: number;
  weight: number;
  date: any;
  title: string;
  icon: string;
  color: string;
}

// Chat message interface
export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  avatar: string;
  isAi?: boolean;
  subject?: string;
  isOnline?: boolean;
  unreadCount?: number;
}
