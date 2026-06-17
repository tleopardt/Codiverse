import { colors } from '@/theme';

export const TABS = ['All', 'hair', 'bag', 'top', 'bottom', 'shoes', 'powerups'] as const;
export type Tab = (typeof TABS)[number];

export const TAB_META: Record<Tab, { icon: string; color: string; bg: string }> = {
  All:      { icon: '✨', color: colors.primary, bg: colors.primaryLight },
  hair:     { icon: '💇', color: '#8B5CF6', bg: '#F5F3FF' },
  bag:      { icon: '🎒', color: '#F59E0B', bg: '#FFFBEB' },
  top:      { icon: '👕', color: '#3B82F6', bg: '#EFF6FF' },
  bottom:   { icon: '👖', color: '#10B981', bg: '#ECFDF5' },
  shoes:    { icon: '👟', color: '#EF4444', bg: '#FEF2F2' },
  powerups: { icon: '⚡', color: '#7C3AED', bg: '#F5F3FF' },
};

export function darken(hex: string): string {
  const map: Record<string, string> = {
    '#8B5CF6': '#6D28D9',
    '#F59E0B': '#B45309',
    '#3B82F6': '#1D4ED8',
    '#10B981': '#065F46',
    '#EF4444': '#B91C1C',
    [colors.primary]: colors.primaryDark,
  };
  return map[hex] ?? '#333';
}
