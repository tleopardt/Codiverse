import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// ── Layout ─────────────────────────────────────────────────────────────────────
export const NODE_SIZE = 76;
export const STEP_GAP = 140;
export const SCROLL_TOP_PAD = 140;
export const SCROLL_BOTTOM_PAD = 120;
export const CLOUD_WHITE = 'rgba(255,255,255,0.84)';

/** Alternating x-position (left / right) for the winding step path. */
export const xOf = (reversedIndex: number): number =>
  reversedIndex % 2 === 0 ? width * 0.2 : width * 0.56;

// ── Terrain decorations ────────────────────────────────────────────────────────
export const DECO = [
  { emoji: '🌲', dx: 0.72, dy: 0.07 },
  { emoji: '🌳', dx: 0.08, dy: 0.13 },
  { emoji: '🌿', dx: 0.74, dy: 0.22 },
  { emoji: '🍄', dx: 0.1, dy: 0.32 },
  { emoji: '🌸', dx: 0.78, dy: 0.4 },
  { emoji: '🪨', dx: 0.06, dy: 0.5 },
  { emoji: '🌺', dx: 0.75, dy: 0.58 },
  { emoji: '🌲', dx: 0.07, dy: 0.67 },
  { emoji: '🦋', dx: 0.73, dy: 0.74 },
  { emoji: '🌻', dx: 0.09, dy: 0.82 },
  { emoji: '🐝', dx: 0.7, dy: 0.9 },
  { emoji: '🌿', dx: 0.08, dy: 0.97 },
];

// ── Loading screen ─────────────────────────────────────────────────────────────
export const TIPS = [
  'Every expert was once a beginner 🌱',
  'You get 5 steps per day — make them count ⚡',
  'Earn coins to customize your avatar 🪙',
  'Complete all steps to earn a certificate 🏅',
  'Build your streak by learning daily 🔥',
  'Hints cost coins but unlock insights 💡',
];

export interface DecoPos {
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
}

export const LOADING_DECOS: Array<{ emoji: string; pos: DecoPos }> = [
  { emoji: '🌲', pos: { top: 68, left: 20 } },
  { emoji: '🌳', pos: { top: 110, right: 24 } },
  { emoji: '🌿', pos: { top: 240, left: 10 } },
  { emoji: '🍄', pos: { top: 300, right: 16 } },
  { emoji: '🌸', pos: { top: 440, left: 22 } },
  { emoji: '🦋', pos: { top: 370, right: 32 } },
  { emoji: '🌺', pos: { top: 540, right: 18 } },
  { emoji: '🐝', pos: { top: 510, left: 14 } },
  { emoji: '⭐', pos: { top: 170, right: 52 } },
  { emoji: '🌻', pos: { bottom: 80, left: 130 } },
];
