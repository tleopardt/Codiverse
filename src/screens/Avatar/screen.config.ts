import type { Slot } from '@/services/types';

export const SLOTS: Array<{
  key: Slot;
  label: string;
  icon: string;
  color: string;
  bg: string;
}> = [
  { key: 'hair', label: 'Hair', icon: '💇', color: '#8B5CF6', bg: '#F5F3FF' },
  { key: 'face', label: 'Face', icon: '😊', color: '#F97316', bg: '#FFF7ED' },
  { key: 'top', label: 'Top', icon: '👕', color: '#3B82F6', bg: '#EFF6FF' },
  {
    key: 'bottom',
    label: 'Bottom',
    icon: '👖',
    color: '#10B981',
    bg: '#ECFDF5',
  },
  { key: 'shoes', label: 'Shoes', icon: '👟', color: '#EF4444', bg: '#FEF2F2' },
  { key: 'bag', label: 'Bag', icon: '🎒', color: '#F59E0B', bg: '#FFFBEB' },
];
