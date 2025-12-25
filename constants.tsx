
import { Course, Message, User, CalendarEvent, ActivityFeedItem } from './types';

export const MOCK_USER: User = {
  name: "Thomas",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE1qabNThk_zu7F46aS49tPes6ReuCmOneWVyxfDf2WYhwXJJb6I3DCT81gKONV7a7yOHTeUXgOdbT7RwDuyck_HQxdxnRQbNzZmFVfy7ZjD_rM_OSLmfFRqUlwg0W9XXuBJq5-n7O1nCnTA4hGATAP5EF1p6V8H2bMp1eq576pSY9sJGSnGbtASWpGY53xH84OU5Orrza17miIvC_8tMd-VfKbYuJ_eH0Lg12CQXqPlP-CZSOeNOFW7bItKBTWytR8XhpQi_iiek-",
  grade: "Terminale S2",
  school: "Lycée Saint-Exupéry",
  average: 15.4
};

export const ACTIVITY_FEED: ActivityFeedItem[] = [
  {
    id: 'act1',
    type: 'note',
    title: 'Mathématiques',
    subtitle: 'Algèbre linéaire',
    value: '16',
    footer: 'Moyenne de classe: 12.5',
    time: '14:20',
    dateGroup: 'Aujourd\'hui',
    icon: 'calculate',
    isRead: false,
    color: 'cyan'
  },
  {
    id: 'act2',
    type: 'urgent',
    title: 'Fermeture de la cantine',
    content: 'Exceptionnellement fermée ce vendredi pour travaux de maintenance. Pensez à votre panier repas.',
    time: '10:05',
    dateGroup: 'Aujourd\'hui',
    icon: 'campaign',
    isRead: false,
    color: 'orange'
  },
  {
    id: 'act3',
    type: 'devoir',
    title: 'Histoire - Guerre Froide',
    subtitle: 'Pour lundi prochain',
    content: 'Dissertation à rendre. Chapitre 4.',
    time: '18:30',
    dateGroup: 'Hier',
    icon: 'auto_stories',
    isRead: true,
    color: 'purple'
  },
  {
    id: 'act4',
    type: 'message',
    title: 'M. Dupont (Physique)',
    content: "N'oubliez pas d'apporter vos blouses pour le TP de demain...",
    time: '10:15',
    dateGroup: 'Hier',
    icon: 'mail',
    isRead: true,
    color: 'emerald'
  },
  {
    id: 'act5',
    type: 'systeme',
    title: 'Mise à jour v2.4.1',
    content: 'Correction de bugs mineurs.',
    time: '08:00',
    dateGroup: 'Hier',
    icon: 'settings',
    isRead: true,
    color: 'slate'
  }
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Examen Maths',
    time: '08:30 - 10:30',
    location: 'Salle 102, Bâtiment A',
    color: 'red',
    icon: 'calculate',
    isUrgent: true,
    type: 'exam'
  },
  {
    id: 'e2',
    title: "Devoir d'Histoire",
    time: 'À rendre avant 16:00',
    location: 'Plateforme en ligne',
    color: 'blue',
    icon: 'book',
    progress: 65,
    type: 'homework'
  },
  {
    id: 'e3',
    title: 'Entraînement Foot',
    time: '17:00 - 18:30',
    location: 'Stade Municipal',
    color: 'green',
    icon: 'sports_soccer',
    type: 'activity'
  }
];

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Mathématiques',
    time: '08:00 - 10:00',
    room: 'Salle 302',
    teacher: 'M. Dupont',
    color: 'from-blue-600 to-indigo-700',
    icon: 'calculate',
    day: 'Lundi'
  },
  {
    id: '2',
    title: 'Physique-Chimie',
    time: '10:15 - 12:15',
    room: 'Labo B',
    teacher: 'Mme. Curie',
    color: 'from-purple-500 to-pink-600',
    icon: 'science',
    day: 'Lundi'
  },
  {
    id: '3',
    title: "Histoire de l'Art",
    time: '14:00 - 16:00',
    room: 'Amphi A',
    teacher: 'M. Hugo',
    color: 'from-orange-400 to-red-600',
    icon: 'palette',
    day: 'Mardi'
  },
  {
    id: '4',
    title: 'Anglais LV1',
    time: '09:00 - 11:00',
    room: 'Salle 104',
    teacher: 'Mrs. Smith',
    color: 'from-emerald-500 to-teal-600',
    icon: 'language',
    day: 'Mercredi'
  },
  {
    id: '5',
    title: 'Philosophie',
    time: '14:00 - 16:00',
    room: 'Salle 201',
    teacher: 'M. Sartre',
    color: 'from-indigo-500 to-indigo-800',
    icon: 'psychology',
    day: 'Jeudi'
  },
  {
    id: '6',
    title: 'EPS',
    time: '10:00 - 12:00',
    room: 'Gymnase',
    teacher: 'M. Bolt',
    color: 'from-yellow-500 to-orange-600',
    icon: 'fitness_center',
    day: 'Vendredi'
  }
];

export const MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'M. Dupont (Maths)',
    subject: 'Rappel',
    text: 'Devoir de géométrie pour demain. 📐',
    time: '10:30',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dupont',
    isOnline: true
  },
  {
    id: '2',
    sender: 'Sarah L.',
    subject: '',
    text: 'Bibliothèque après le cours ? 📚',
    time: '09:15',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    unreadCount: 1
  }
];
