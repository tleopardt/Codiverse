import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  podiumWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    gap: 10,
  },
  podiumCol: { flex: 1, alignItems: 'center', gap: 3 },
  podiumAvatar: { fontSize: 28 },
  podiumName: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  podiumXP: { fontSize: 10, color: colors.textMuted, fontWeight: '600' },
  podiumBar: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 2.5,
    borderTopWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 10,
    ...shadow.card,
  },
  podiumEmoji: { fontSize: 26 },
  podiumRank: { fontSize: 12, fontWeight: '900' },

  list: { paddingHorizontal: 20, gap: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: radius.xl,
    borderWidth: 2,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  rowMe: {
    borderColor: colors.primary,
    borderWidth: 2.5,
    backgroundColor: colors.primaryLight,
  },
  rankCol: { width: 30, alignItems: 'center' },
  rankNum: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  rowName: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  rowXP: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
    marginTop: 1,
  },
});
