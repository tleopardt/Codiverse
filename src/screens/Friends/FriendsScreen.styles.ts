import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

export default StyleSheet.create({
  root:    { flex: 1, backgroundColor: colors.background },
  backWrap: { paddingHorizontal: 20, paddingVertical: 4 },

  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 16, paddingBottom: 40 },

  heading: { fontSize: 26, fontWeight: '900', color: colors.textPrimary, marginTop: 4, letterSpacing: -0.4 },
  subheading: { fontSize: 14, color: colors.textSecondary, fontWeight: '500', marginTop: 2 },

  // Add friend
  addCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
    ...shadow.card,
  },
  addLabel: { fontSize: 13, fontWeight: '800', color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  addRow:   { flexDirection: 'row', gap: 10 },
  addInput: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    borderBottomWidth: 3,
    borderBottomColor: colors.primaryDark,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: { fontSize: 14, fontWeight: '800', color: colors.textWhite },

  // Suggestions
  suggestRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  suggestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  suggestName: { fontSize: 13, fontWeight: '700', color: colors.primary },
  suggestHint: { fontSize: 11, color: colors.textMuted, fontWeight: '500' },

  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },

  // Friend card
  friendCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...shadow.card,
  },
  avatarBox: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: colors.primaryLight,
    borderWidth: 2, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 26 },
  friendInfo:  { flex: 1, gap: 3 },
  friendName:  { fontSize: 15, fontWeight: '800', color: colors.textPrimary },
  friendSub:   { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
  friendStreak:{ fontSize: 12, fontWeight: '700', color: '#F59E0B' },

  challengeBtn: {
    backgroundColor: '#F0F4FF',
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  challengeText: { fontSize: 12, fontWeight: '800', color: colors.primary },

  emptyWrap: { alignItems: 'center', paddingVertical: 32, gap: 8 },
  emptyEmoji: { fontSize: 40 },
  emptyText:  { fontSize: 15, color: colors.textSecondary, fontWeight: '600', textAlign: 'center' },
});
