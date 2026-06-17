import { colors } from '@/theme';
import { ECONOMY } from '@/config/economy';
import type { UserState } from '@/services/types';

export interface DailyQuest {
  id: string;
  icon: string;
  title: string;
  total: number;
  color: string;
  progress: (u: UserState) => number;
}

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: 'steps',
    icon: '⚡',
    title: `Complete ${ECONOMY.questStepsTarget} steps today`,
    total: ECONOMY.questStepsTarget,
    color: colors.accent,
    progress: u => u.stepsCompletedToday ?? 0,
  },
  {
    id: 'streak',
    icon: '🔥',
    title: 'Maintain your streak',
    total: 1,
    color: '#FF4D6D',
    progress: u => {
      const today = new Date().toISOString().split('T')[0];
      return u.lastActivityDate === today ? 1 : 0;
    },
  },
  {
    id: 'coins',
    icon: '🪙',
    title: `Earn ${ECONOMY.questCoinsTarget} coins today`,
    total: ECONOMY.questCoinsTarget,
    color: colors.coinGoldText,
    progress: u => u.coinsEarnedToday ?? 0,
  },
];

export const STAT_CONFIG = [
  {
    key: 'coins',
    emoji: '🪙',
    label: 'Coins',
    bg: '#FFF9E6',
    border: '#F0D070',
    text: '#A07800',
  },
  {
    key: 'energy',
    emoji: '⚡',
    label: 'Energy',
    bg: '#FFF3E0',
    border: '#FFAB66',
    text: '#BF5000',
  },
  {
    key: 'streak',
    emoji: '🔥',
    label: 'Streak',
    bg: '#FFF0F5',
    border: '#FFB0C8',
    text: '#C0185A',
  },
];
