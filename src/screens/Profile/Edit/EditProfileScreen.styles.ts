import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  topBar: { paddingHorizontal: 20, paddingBottom: 8 },
  scroll: { paddingHorizontal: 20, gap: 20 },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: 18,
    ...shadow.card,
  },
  focusedIndicator: { fontSize: 14 },

  noteCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 12,
  },
  noteText: { fontSize: 13, color: colors.primary, fontWeight: '600' },
});
