import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  pageSub: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
    marginTop: 3,
  },

  grid: { paddingHorizontal: 14, gap: 12 },
  row: { gap: 12, justifyContent: 'space-between' as const },

  card: {
    flex: 1,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderBottomWidth: 4,
    padding: 16,
    alignItems: 'center',
    gap: 8,
    overflow: 'hidden' as const,
    minHeight: 175,
  },
  cardActive: { borderWidth: 2.5 },

  statusBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textWhite,
    letterSpacing: 0.3,
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 36 },
  name: { fontSize: 15, fontWeight: '800', textAlign: 'center' },
  stepsCount: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
  pctLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
});
