import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  topBar: { paddingHorizontal: 20, paddingBottom: 8 },
  scroll: { paddingHorizontal: 20, gap: 18 },

  reqCard: {
    backgroundColor: colors.amberLight,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.amberBorder,
    padding: 16,
    gap: 10,
    ...shadow.card,
  },
  reqTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.amberText,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  reqList: { gap: 8 },
  reqRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  reqCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.border,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reqCheckMet: {
    backgroundColor: colors.successGreen,
    borderColor: colors.successGreenText,
  },
  reqCheckText: { fontSize: 11, fontWeight: '900', color: colors.textWhite },
  reqLabel: { fontSize: 13, color: colors.amberText, fontWeight: '500' },
  reqLabelMet: { color: colors.successGreenText, fontWeight: '700' },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow.card,
  },
  inputWrapError: {
    borderColor: colors.error,
    backgroundColor: colors.errorLight,
  },
  inputWrapSuccess: {
    borderColor: colors.successGreen,
    backgroundColor: colors.successGreenLight,
  },

  strengthWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  strengthTrack: { flex: 1, flexDirection: 'row', gap: 4 },
  strengthSeg: { flex: 1, height: 5, borderRadius: 3 },
  strengthLabel: {
    fontSize: 12,
    fontWeight: '800',
    minWidth: 60,
    textAlign: 'right',
  },
});
