import { colors } from '@/theme';

export const MENU_GROUPS = [
  {
    label: 'Account',
    items: [
      {
        label: 'Friends',
        icon: '👥',
        bg: '#EFF6FF',
        color: '#2563EB',
        action: 'Friends',
      },
      {
        label: 'Edit Profile',
        icon: '✏️',
        bg: '#EDE8FF',
        color: '#6C63FF',
        action: 'EditProfile',
      },
      {
        label: 'Change Password',
        icon: '🔑',
        bg: '#EDE9FE',
        color: '#7C3AED',
        action: 'ChangePassword',
      },
      {
        label: 'Biometric Login',
        icon: '👆',
        bg: '#FFF7ED',
        color: '#EA580C',
        action: 'biometric',
      },
    ],
  },
  {
    label: 'Personalise',
    items: [
      {
        label: 'Customize Avatar',
        icon: '🎨',
        bg: '#FDF4FF',
        color: '#A21CAF',
        action: 'AvatarCustomizer',
      },
      {
        label: 'My Certificates',
        icon: '🏅',
        bg: '#FFFBEB',
        color: '#B45309',
        action: 'certificates',
      },
    ],
  },
  {
    label: 'Danger Zone',
    items: [
      {
        label: 'Delete Account',
        icon: '🗑️',
        bg: '#FEF2F2',
        color: '#DC2626',
        action: 'AccountDeletion',
      },
    ],
  },
];

export const PROFILE_STATS = [
  {
    label: 'XP',
    icon: '⚡',
    bg: '#EDE9FE',
    color: '#7C3AED',
    val: (u: any) => u.xp.toLocaleString(),
  },
  {
    label: 'Coins',
    icon: '🪙',
    bg: '#FFFBEB',
    color: '#B45309',
    val: (u: any) => String(u.coins),
  },
  {
    label: 'Streak',
    icon: '🔥',
    bg: '#FFF0E8',
    color: '#EA580C',
    val: (u: any) => `${u.streak}d`,
  },
];

export const ACCOUNT_LOSSES = [
  { icon: '🗺️', text: 'All course progress', color: '#6C63FF' },
  { icon: '🪙', text: 'All earned coins', color: '#D97706' },
  { icon: '🎨', text: 'All avatar items', color: '#A21CAF' },
  { icon: '🔥', text: 'Your streak & XP', color: '#EA580C' },
  { icon: '🏅', text: 'Any earned certificates', color: '#B45309' },
];

export const PASSWORD_REQUIREMENTS = [
  { label: 'At least 8 characters', check: (p: string) => p.length >= 8 },
  { label: 'Contains a number', check: (p: string) => /\d/.test(p) },
  {
    label: 'Mix of letters recommended',
    check: (p: string) => /[a-zA-Z]/.test(p),
  },
];

export function strengthLevel(pw: string): {
  level: number;
  label: string;
  color: string;
} {
  if (pw.length === 0) return { level: 0, label: '', color: colors.border };
  if (pw.length < 6) return { level: 1, label: 'Weak', color: colors.error };
  if (pw.length < 8) return { level: 2, label: 'Fair', color: colors.amber };
  const hasNum = /\d/.test(pw);
  const hasSym = /[^a-zA-Z0-9]/.test(pw);
  if (hasNum && hasSym)
    return { level: 4, label: 'Strong 💪', color: colors.successGreen };
  if (hasNum || hasSym) return { level: 3, label: 'Good', color: '#3B82F6' };
  return { level: 2, label: 'Fair', color: colors.amber };
}
