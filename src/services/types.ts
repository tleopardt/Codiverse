export type Slot =
  | 'hair'
  | 'bag'
  | 'top'
  | 'bottom'
  | 'shoes'
  | 'skin'
  | 'face';

export type LessonType = 'fill-blank' | 'arrange' | 'free-code';

export interface LearnSection {
  how: string;
  why: string;
  usedFor: string;
}

export interface Lesson {
  type: LessonType;
  prompt: string;
  starterCode?: string;
  language: string;
  expectedOutput?: string;
  solution: string;
  hint: string;
  blanks?: string[]; // for fill-blank: the answer tokens
  blocks?: string[]; // for arrange: code blocks to order
  learn?: LearnSection;
}

export interface Step {
  id: string;
  index: number;
  title: string;
  lesson: Lesson;
  coinReward: number;
}

export interface Course {
  id: string;
  language: string;
  title: string;
  theme: string;
  icon: string;
  steps: Step[];
}

export interface UserState {
  id: string;
  name: string;
  email: string;
  coins: number;
  energy: number;
  lastResetTimestamp: number;
  streak: number;
  lastActivityDate: string;
  ownedItems: string[];
  equippedItems: Partial<Record<Slot, string>>;
  progress: Record<string, number>;
  xp: number;
  stepsCompletedToday: number;
  coinsEarnedToday: number;
  questsResetDate: string;
  streakFreezes: number;
  loginStreak: number;
  lastLoginDate: string;
  loginBonusClaimedDate: string;
}

export interface Friend {
  userId: string;
  name: string;
  avatar: string;
  currentCourse: string;
  courseIcon: string;
  streak: number;
  xp: number;
}

export interface StoreItem {
  id: string;
  slot: Slot;
  name: string;
  price: number;
  asset: string;
  preview: string;
}

export interface RankingEntry {
  rank: number;
  userId: string;
  name: string;
  xp: number;
  coins: number;
  equippedItems: Partial<Record<Slot, string>>;
  isCurrentUser?: boolean;
}

export interface Certificate {
  id: string;
  courseId: string;
  language: string;
  title: string;
  cost: number;
  isOwned: boolean;
  isUnlocked: boolean;
}

export interface RunResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  passed?: boolean;
}

export interface AuthSession {
  userId: string;
  email: string;
  name: string;
  token: string;
}
