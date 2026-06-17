import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const SLIDES = [
  {
    icon: '🗺️',
    tag: 'Explore',
    title: 'Your Coding\nJourney',
    body: 'Progress along a fun map — step by step, language by language. Every day is a new adventure.',
    bg: '#6C63FF',
    dark: '#4A3FC7',
    tagBg: 'rgba(255,255,255,0.22)',
  },
  {
    icon: '⚡',
    tag: '5 min/day',
    title: '5 Steps\na Day',
    body: 'Short, focused lessons. Learn in minutes, not hours. Energy resets daily — keep the streak alive!',
    bg: '#FF7043',
    dark: '#BF360C',
    tagBg: 'rgba(255,255,255,0.22)',
  },
  {
    icon: '🪙',
    tag: 'Rewards',
    title: 'Earn Coins\n& Certificates',
    body: 'Complete steps, collect coins, unlock avatar fashion and official certificates. Learning is finally fun!',
    bg: '#2ECC71',
    dark: '#1A7A44',
    tagBg: 'rgba(255,255,255,0.22)',
  },
];

export const BG_COLORS = SLIDES.map(s => s.bg);
export const DARK_COLORS = SLIDES.map(s => s.dark);
export const INPUT_RANGE = SLIDES.map((_, i) => i * width);
