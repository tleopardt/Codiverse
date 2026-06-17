import type { Friend } from '@/services/types';

export const MOCK_FRIENDS: Friend[] = [
  { userId: 'u1', name: 'AvaScript', avatar: '🧑‍💻', currentCourse: 'JavaScript', courseIcon: '🟨', streak: 12, xp: 4200 },
  { userId: 'u2', name: 'PyMaster',  avatar: '👩‍🔬', currentCourse: 'Python',     courseIcon: '🐍', streak: 8,  xp: 3800 },
  { userId: 'u3', name: 'TsWizard',  avatar: '🧙',   currentCourse: 'TypeScript', courseIcon: '🔷', streak: 5,  xp: 3100 },
];

export const FRIEND_SUGGESTIONS: Friend[] = [
  { userId: 'u4', name: 'CodeNinja', avatar: '🥷',   currentCourse: 'Go',         courseIcon: '🐹', streak: 3,  xp: 2700 },
  { userId: 'u5', name: 'RustyCrab', avatar: '🦀',   currentCourse: 'Rust',       courseIcon: '🦀', streak: 21, xp: 5100 },
  { userId: 'u6', name: 'DartFrog',  avatar: '🐸',   currentCourse: 'Dart',       courseIcon: '🎯', streak: 7,  xp: 1900 },
];
