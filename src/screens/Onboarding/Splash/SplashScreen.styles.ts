import { StyleSheet, Dimensions } from 'react-native';
import { colors, radius } from '@/theme';

const { height: H } = Dimensions.get('window');
export const BADGE_SIZE = 132;

export default StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
    overflow: 'hidden' as const,
  },

  blob: { position: 'absolute', borderRadius: 999 },
  blobTR: {
    width: 320,
    height: 320,
    backgroundColor: 'rgba(255,255,255,0.065)',
    top: -90,
    right: -90,
  },
  blobBL: {
    width: 260,
    height: 260,
    backgroundColor: 'rgba(255,215,0,0.07)',
    bottom: -70,
    left: -80,
  },
  blobMid: {
    width: 200,
    height: 200,
    backgroundColor: 'rgba(255,255,255,0.045)',
    top: '38%',
    left: -65,
  },

  codeTag: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: radius.sm,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  codeTagTL: { top: H * 0.13, left: 26 },
  codeTagTR: { top: H * 0.2, right: 20 },
  codeTagBL: { bottom: H * 0.2, left: 18 },
  codeTagBR: { bottom: H * 0.15, right: 28 },
  codeText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 15,
    fontWeight: '800',
    fontFamily: 'monospace',
    letterSpacing: 0.5,
  },

  badgeWrap: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: 'rgba(255,255,255,0.24)',
  },
  ring2: { backgroundColor: 'rgba(167,139,250,0.32)' },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.42)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 28,
    elevation: 16,
    overflow: 'hidden' as const,
  },
  badgeInnerGlow: {
    position: 'absolute',
    top: -20,
    width: BADGE_SIZE * 0.7,
    height: BADGE_SIZE * 0.5,
    borderRadius: BADGE_SIZE,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  logoCode: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.textWhite,
    letterSpacing: -2,
    fontFamily: 'monospace',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },

  textBlock: { alignItems: 'center', gap: 7 },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: colors.textWhite,
    letterSpacing: -1.8,
    textShadowColor: 'rgba(0,0,0,0.18)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.82)',
    fontWeight: '500',
    letterSpacing: 0.1,
  },

  dotsRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  dotWide: { width: 28, borderRadius: 5 },
});
