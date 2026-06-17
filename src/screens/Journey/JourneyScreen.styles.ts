import { StyleSheet, Dimensions } from 'react-native';
import { colors, radius, shadow, spacing, typography } from '@/theme';
import { NODE_SIZE, CLOUD_WHITE } from './screen.config';

const { height: screenHeight } = Dimensions.get('window');

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: '#66BB6A' },

  // ── Loading screen ──────────────────────────────────────────────────────────
  loadingRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden' as const,
  },
  loadingDeco: { position: 'absolute', fontSize: 38, opacity: 0.55 },
  loadingCenter: { alignItems: 'center', gap: 10, paddingHorizontal: 36 },
  loadingIconRing: {
    width: 124,
    height: 124,
    borderRadius: 62,
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  loadingIconEmoji: { fontSize: 66 },
  loadingTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.textWhite,
    letterSpacing: -0.5,
  },
  loadingSub: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '500',
  },
  loadingDotsRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  loadingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.textWhite,
  },
  loadingTipCard: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.11)',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 24,
    paddingVertical: 14,
    alignItems: 'center',
  },
  loadingTipText: {
    fontSize: 14,
    color: colors.textWhite,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 20,
  },
  retryBtn: {
    marginTop: 24,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 50,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  retryBtnText: { fontSize: 15, fontWeight: '800', color: colors.textWhite },

  scroll: { flex: 1 },
  cloudsLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: screenHeight * 0.44,
    zIndex: 50,
  },

  // ── Nodes ───────────────────────────────────────────────────────────────────
  nodeWrap: { alignItems: 'center', gap: 6 },
  nodeRelContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeOuter: {
    position: 'absolute',
    alignSelf: 'center',
    width: NODE_SIZE + 6,
    height: NODE_SIZE + 6,
    borderRadius: (NODE_SIZE + 6) / 2,
  },
  nodeInner: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden' as const,
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: NODE_SIZE / 2,
  },
  nodeGloss: {
    position: 'absolute',
    top: NODE_SIZE * 0.1,
    left: NODE_SIZE * 0.18,
    backgroundColor: 'rgba(255,255,255,0.32)',
    borderRadius: 20,
    width: NODE_SIZE * 0.56,
    height: NODE_SIZE * 0.22,
  },
  nodeIcon: { fontSize: 26, lineHeight: 30 },
  nodeNum: {
    ...typography.caption,
    fontWeight: '800',
    fontSize: 11,
    marginTop: -2,
    color: colors.textWhite,
  },
  nodeLabelBox: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    maxWidth: 110,
  },
  nodeLabelBoxLocked: { backgroundColor: 'rgba(0,0,0,0.3)' },
  nodeLabel: {
    ...typography.caption,
    color: colors.textWhite,
    fontWeight: '700',
    textAlign: 'center',
  },
  nodeLabelLocked: { color: 'rgba(255,255,255,0.5)' },

  // ── Glass card ──────────────────────────────────────────────────────────────
  glassCard: {
    backgroundColor: 'rgba(15,50,15,0.72)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    padding: spacing.sm,
    ...shadow.float,
  },

  // ── HUD overlay ─────────────────────────────────────────────────────────────
  hudOverlay: {
    position: 'absolute',
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    zIndex: 100,
  },
  backBtn: {
    backgroundColor: 'rgba(15,50,15,0.72)',
    borderRadius: radius.full,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    ...shadow.float,
  },
  backText: { fontSize: 26, color: colors.textWhite, lineHeight: 30 },
  hudCardFlex: { flex: 1, gap: 4 },
  hudLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textWhiteMuted,
    letterSpacing: 0.5,
  },
  hudValue: { fontSize: 18, fontWeight: '800', color: colors.textWhite },
  hudSub: { fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 1 },
  energyDots: { flexDirection: 'row', gap: 4 },
  energyDot: { width: 8, height: 8, borderRadius: 4 },
  progressTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden' as const,
  },
  progressFill: { height: 6, backgroundColor: colors.accent, borderRadius: 3 },

  // ── Cloud shape ─────────────────────────────────────────────────────────────
  cloudWrap: { width: 120, height: 72 },
  cloudBase: {
    position: 'absolute',
    bottom: 0,
    width: 120,
    height: 30,
    backgroundColor: CLOUD_WHITE,
    borderRadius: 15,
  },
  cloudBump: {
    position: 'absolute',
    backgroundColor: CLOUD_WHITE,
    borderRadius: 999,
  },
  cloudBumpL: { width: 40, height: 40, bottom: 16, left: 8 },
  cloudBumpM: { width: 56, height: 56, bottom: 16, left: 30 },
  cloudBumpR: { width: 36, height: 36, bottom: 16, left: 74 },

  // ── Avatar + bubble overlay ──────────────────────────────────────────────────
  avatarOverlay: {
    position: 'absolute',
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    zIndex: 100,
  },
  avatarEmoji: { fontSize: 48, lineHeight: 52 },
  bubbleCard: {
    flex: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  bubbleText: {
    fontSize: 13,
    color: colors.textWhite,
    fontWeight: '500',
    lineHeight: 18,
  },
});
