import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 22, gap: 20 },

  blobTR: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.accentLight,
    top: -70,
    right: -70,
    opacity: 0.8,
  },
  blobBL: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.primaryLight,
    bottom: 60,
    left: -55,
    opacity: 0.7,
  },

  perksGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  perk: {
    width: '47.5%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: radius.lg,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  perkIcon: { fontSize: 18 },
  perkText: { fontSize: 13, fontWeight: '700' },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow.card,
  },

  ssoRow: { flexDirection: 'row', gap: 12 },
  ssoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 2.5,
    borderColor: colors.border,
    paddingVertical: 14,
    ...shadow.card,
  },
  ssoIcon: { fontSize: 18 },
  ssoLabel: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },

  footer: { flexDirection: 'row', justifyContent: 'center' },
  footerText: { fontSize: 14, color: colors.textSecondary, fontWeight: '500' },
  footerLink: { fontSize: 14, fontWeight: '800', color: colors.primary },
});
