import { colors } from '@/theme';

export const PODIUM = [
  {
    rank: 1,
    emoji: '🥇',
    color: '#F59E0B',
    dark: '#B45309',
    bg: '#FFFBEB',
    border: '#FCD34D',
    height: 110,
    label: '1st',
  },
  {
    rank: 2,
    emoji: '🥈',
    color: '#64748B',
    dark: '#334155',
    bg: '#F8FAFC',
    border: '#CBD5E1',
    height: 80,
    label: '2nd',
  },
  {
    rank: 3,
    emoji: '🥉',
    color: '#CD7F32',
    dark: '#92400E',
    bg: '#FFF7ED',
    border: '#FDBA74',
    height: 64,
    label: '3rd',
  },
];

export function rowBg(rank: number, isMe: boolean): string {
  if (isMe) return colors.primaryLight;
  if (rank <= 10) return '#FAFAFE';
  return colors.card;
}
