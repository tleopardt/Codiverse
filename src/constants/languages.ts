import { colors } from '@/theme';

export interface LangColor {
  bg: string;
  border: string;
  accent: string;
}

export const LANG_COLORS: Record<string, LangColor> = {
  python: { bg: '#EEF5FF', border: '#B0CBFF', accent: '#2563EB' },
  javascript: { bg: '#FFFBEB', border: '#FCD34D', accent: '#D97706' },
  typescript: { bg: '#EFF6FF', border: '#93C5FD', accent: '#1D4ED8' },
  dart: { bg: '#F0FDF4', border: '#86EFAC', accent: '#16A34A' },
  php: { bg: '#F5F3FF', border: '#C4B5FD', accent: '#7C3AED' },
  swift: { bg: '#FFF7ED', border: '#FDBA74', accent: '#EA580C' },
  kotlin: { bg: '#FDF4FF', border: '#E879F9', accent: '#A21CAF' },
  rust: { bg: '#FEF2F2', border: '#FCA5A5', accent: '#DC2626' },
  go: { bg: '#ECFEFF', border: '#67E8F9', accent: '#0891B2' },
  java: { bg: '#FFF1F2', border: '#FDA4AF', accent: '#E11D48' },
};

export const DEFAULT_LANG_COLOR: LangColor = {
  bg: colors.primaryLight,
  border: colors.border,
  accent: colors.primary,
};

export function getLangColor(langId: string): LangColor {
  return LANG_COLORS[langId] ?? DEFAULT_LANG_COLOR;
}
