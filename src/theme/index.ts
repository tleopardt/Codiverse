// Codiverse — Claymorphism Design System

// ── Local helpers used within this file ───────────────────────────────────────
const _primary = '#6C63FF';
const _primaryDk = '#4A3FC7';
const _coinGold = '#FFD93D';

export const colors = {
  // ── Brand ─────────────────────────────────────────────────────────────────
  primary: _primary,
  primaryDark: _primaryDk,
  primaryLight: '#EDE8FF',
  primarySurface: '#F5F2FF',

  // ── Accents ───────────────────────────────────────────────────────────────
  accent: '#FF6B35',
  accentLight: '#FFF0E8',
  coral: '#FF6B6B',
  coralLight: '#FFF0F0',
  coinGold: _coinGold,
  coinGoldLight: '#FFFBEB',
  coinGoldBorder: '#FCD34D',
  coinGoldText: '#A07800',
  success: '#5BBF2A',
  successDark: '#3A8C18',
  successLight: '#EDFAE0',
  successGreen: '#16A34A',
  successGreenLight: '#F0FDF4',
  successGreenText: '#14532D',
  error: '#FF4757',
  errorLight: '#FFF0F0',
  energyAmber: '#FF9F45',

  // ── Danger (distinct from error) ──────────────────────────────────────────
  danger: '#DC2626',
  dangerDark: '#991B1B',
  dangerLight: '#FEF2F2',
  dangerBorder: '#FECACA',
  dangerMid: '#FCA5A5',

  // ── Violet ────────────────────────────────────────────────────────────────
  violet: '#7C3AED',
  violetLight: '#EDE9FE',
  violetBorder: '#C4B5FD',

  // ── Amber (warnings, requirements) ────────────────────────────────────────
  amber: '#F59E0B',
  amberLight: '#FFF7ED',
  amberBorder: '#FED7AA',
  amberText: '#92400E',

  // ── Surfaces ──────────────────────────────────────────────────────────────
  background: '#F2EEFF',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E4DAFF',
  borderStrong: '#C5B8F5',

  // ── Text ──────────────────────────────────────────────────────────────────
  textPrimary: '#1A1040',
  textSecondary: '#4E4488',
  textMuted: '#9B90C2',
  textWhite: '#FFFFFF',
  textWhiteMuted: 'rgba(255,255,255,0.7)',

  // ── Code editor ───────────────────────────────────────────────────────────
  editorBg: '#1E1E2E',
  editorSurface: '#2D2D44',
  editorBorder: '#3D3D58',
  editorText: '#E2E8F0',
  editorSubtext: '#A9B1D6',
  editorMuted: '#C0CAF5',
  editorLearnBg: '#252538',
  editorLearnBorder: '#2A2A42',

  // ── Misc ──────────────────────────────────────────────────────────────────
  locked: '#C5BDE8',
  rankingGold: '#FFD700',
  rankingSilver: '#C0C0C0',
  rankingBronze: '#CD7F32',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

// Claymorphism requires 16-24px radius (chunky, bubbly)
export const radius = {
  sm: 12,
  md: 18,
  lg: 22,
  xl: 28,
  full: 999,
} as const;

export const typography = {
  h1: { fontSize: 30, fontWeight: '800' as const, letterSpacing: -0.5 },
  h2: { fontSize: 24, fontWeight: '800' as const, letterSpacing: -0.3 },
  h3: { fontSize: 19, fontWeight: '700' as const },
  body: { fontSize: 15, fontWeight: '500' as const },
  bodyBold: { fontSize: 15, fontWeight: '700' as const },
  caption: { fontSize: 12, fontWeight: '500' as const },
  label: { fontSize: 13, fontWeight: '700' as const },
  coin: { fontSize: 16, fontWeight: '800' as const, color: _coinGold },
} as const;

// ── Clay shadows ─────────────────────────────────────────────────────────────
export const shadow = {
  card: {
    shadowColor: _primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 7,
  },
  float: {
    shadowColor: _primaryDk,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 12,
  },
  button: {
    shadowColor: _primaryDk,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
} as const;

// ── Clay card border ──────────────────────────────────────────────────────────
export const clayBorder = {
  borderWidth: 2.5,
  borderColor: colors.border,
} as const;

// ── Clay button 3D depth edge ─────────────────────────────────────────────────
export const clayButton = {
  primary: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    borderBottomWidth: 4,
    borderBottomColor: colors.primaryDark,
    ...shadow.button,
  },
  accent: {
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    borderBottomWidth: 4,
    borderBottomColor: '#CC4D15',
    ...shadow.button,
  },
  success: {
    backgroundColor: colors.success,
    borderRadius: radius.lg,
    borderBottomWidth: 4,
    borderBottomColor: colors.successDark,
    ...shadow.button,
  },
  ghost: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 2.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.borderStrong,
  },
  danger: {
    backgroundColor: colors.danger,
    borderRadius: radius.lg,
    borderBottomWidth: 4,
    borderBottomColor: colors.dangerDark,
    ...shadow.button,
  },
} as const;
