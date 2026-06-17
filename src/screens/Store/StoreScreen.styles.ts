import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from '@/theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  pageSub: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },

  tabScroll: { flexGrow: 0 },
  tabRow: { paddingHorizontal: 16, gap: 8, paddingBottom: 12 },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
  },
  tabIcon: { fontSize: 14 },
  tabLabel: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  tabLabelActive: { color: colors.textWhite },

  countRow: { paddingHorizontal: 20, marginBottom: 8 },
  countBadge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  countText: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize' as const,
  },

  list: { flex: 1 },
  cardSpacer: { flex: 1 },
  grid: { paddingHorizontal: 14 },
  gridRow: { gap: 12, marginBottom: 12 },

  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.borderStrong,
    padding: 14,
    alignItems: 'center',
    gap: 8,
    overflow: 'hidden' as const,
    ...shadow.card,
  },
  ownedFlag: {
    position: 'absolute',
    top: 10,
    right: 10,
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  ownedFlagText: { fontSize: 10, fontWeight: '800', color: colors.textWhite },
  previewBox: {
    width: 80,
    height: 80,
    borderRadius: radius.xl,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewEmoji: { fontSize: 46 },
  itemName: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  slotChip: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  slotChipText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize' as const,
  },
  buyBtn: {
    width: '100%',
    borderRadius: radius.lg,
    borderBottomWidth: 3,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buyText: { fontSize: 13, fontWeight: '800', color: colors.textWhite },
});
