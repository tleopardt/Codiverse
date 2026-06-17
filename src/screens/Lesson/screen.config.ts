import type { LearnSection } from '@/services/types';

export const SNAP_POINTS = ['40%', '70%'];

export const LEARN_SECTIONS: Array<{
  icon: string;
  label: string;
  key: keyof LearnSection;
}> = [
  { icon: '⚙️', label: 'How it works', key: 'how' },
  { icon: '🧠', label: 'Why remember', key: 'why' },
  { icon: '🌍', label: 'Real-world use', key: 'usedFor' },
];

export const COMPLETION_MESSAGES = [
  { text: 'You are crushing it!', emoji: '🔥' },
  { text: 'Amazing work, keep going!', emoji: '⚡' },
  { text: 'One step closer to mastery!', emoji: '🌟' },
  { text: 'Your brain just leveled up!', emoji: '🧠' },
  { text: 'Coders never quit — and you proved it!', emoji: '💪' },
];

export const CONFETTI_ITEMS = [
  { top: 120, left: 30, emoji: '🎊', size: 28 },
  { top: 160, right: 20, emoji: '⭐', size: 22 },
  { top: 240, left: 20, emoji: '✨', size: 18 },
  { top: 200, right: 40, emoji: '🎉', size: 32 },
  { top: 300, left: 50, emoji: '💫', size: 20 },
  { top: 340, right: 30, emoji: '🌟', size: 24 },
];
