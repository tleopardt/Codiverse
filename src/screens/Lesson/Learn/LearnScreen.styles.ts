import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.editorBg },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.editorSurface,
    borderWidth: 1,
    borderColor: colors.editorBorder,
  },
  closeText: { fontSize: 18, color: 'rgba(255,255,255,0.55)', lineHeight: 22 },

  stepLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.editorSubtext,
    letterSpacing: 0.8,
    textTransform: 'uppercase' as const,
  },

  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },

  heroBadge: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(108,99,255,0.18)',
    borderWidth: 2.5,
    borderColor: 'rgba(108,99,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  heroBadgeIcon: { fontSize: 44 },

  titleRow: { alignItems: 'center', gap: 6 },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textWhite,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.editorSubtext,
    textAlign: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: colors.editorBorder,
    marginVertical: 4,
  },

  sectionCard: {
    backgroundColor: colors.editorSurface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.editorBorder,
    overflow: 'hidden' as const,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  sectionRowBorder: { borderTopWidth: 1, borderTopColor: colors.editorBorder },
  sectionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(108,99,255,0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(108,99,255,0.3)',
    flexShrink: 0,
  },
  sectionIcon: { fontSize: 20 },
  sectionBody: { flex: 1, gap: 4 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.3,
  },
  sectionText: {
    fontSize: 14,
    color: colors.editorMuted,
    lineHeight: 21,
    fontWeight: '400',
  },

  tipCard: {
    backgroundColor: 'rgba(255,107,53,0.12)',
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255,107,53,0.3)',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
  },
  tipIcon: { fontSize: 18, marginTop: 1 },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255,179,140,0.9)',
    fontWeight: '500',
    lineHeight: 19,
  },

  cta: {
    marginHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    borderBottomWidth: 4,
    borderBottomColor: colors.primaryDark,
    paddingVertical: 18,
    alignItems: 'center',
    ...shadow.button,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: '900',
    color: colors.textWhite,
    letterSpacing: -0.3,
  },
});
