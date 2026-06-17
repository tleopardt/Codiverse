import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing, typography } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.lg, gap: 20 },

  blobTR: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primaryLight,
    top: -60,
    right: -60,
    opacity: 0.7,
  },
  blobBL: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.coinGoldLight,
    bottom: 40,
    left: -40,
    opacity: 0.6,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: 16,
    ...shadow.card,
  },

  loginHeader: { alignItems: 'center', gap: 8, paddingVertical: 24 },
  loginBadgeWrap: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: '#EDE8FF',
    borderWidth: 2.5,
    borderColor: '#E4DAFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginBadgeIcon: { fontSize: 36 },
  loginTitle: {
    fontSize: 30,
    fontWeight: '800' as const,
    color: '#1A1040',
    textAlign: 'center' as const,
    marginTop: 8,
  },
  loginSubtitle: {
    fontSize: 15,
    fontWeight: '500' as const,
    color: '#4E4488',
    textAlign: 'center' as const,
  },

  inputFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },

  ssoRow: { flexDirection: 'row', gap: 12 },
  ssoBtn: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 2.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.borderStrong,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadow.card,
  },
  ssoBtnText: {
    ...typography.bodyBold,
    color: colors.textPrimary,
    fontSize: 15,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  footerText: { ...typography.body, color: colors.textSecondary },
  footerLink: { ...typography.bodyBold, color: colors.primary, fontSize: 15 },
});
