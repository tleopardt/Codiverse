import { createMMKV } from 'react-native-mmkv';
import type { IProgressService } from '@/services/ProgressService';
import type { Course, UserState } from '@/services/types';
import { ECONOMY } from '@/config/economy';
import { COURSES } from '@/data/courses';

const storage = createMMKV({ id: 'progress' });
const USER_KEY = 'userState';

const DEFAULT_USER: UserState = {
  id: 'local_user',
  name: 'Coder',
  email: '',
  coins: 100,
  energy: ECONOMY.dailyEnergyMax,
  lastResetTimestamp: Date.now(),
  streak: 0,
  lastActivityDate: '',
  ownedItems: [],
  equippedItems: {},
  progress: {},
  xp: 0,
  stepsCompletedToday: 0,
  coinsEarnedToday: 0,
  questsResetDate: '',
  streakFreezes: 0,
  loginStreak: 0,
  lastLoginDate: '',
  loginBonusClaimedDate: '',
};

export class LocalProgressService implements IProgressService {
  private readUser(): UserState {
    const raw = storage.getString(USER_KEY);
    return raw ? { ...DEFAULT_USER, ...JSON.parse(raw) } : { ...DEFAULT_USER };
  }

  private writeUser(state: UserState): void {
    storage.set(USER_KEY, JSON.stringify(state));
  }

  async getUserState(): Promise<UserState> {
    await this.refreshEnergyIfNeeded();
    this.refreshDailyQuestsIfNeeded();
    this.applyStreakFreezeIfNeeded();
    this.updateLoginStreak();
    return this.readUser();
  }

  async updateUserState(partial: Partial<UserState>): Promise<void> {
    const state = this.readUser();
    this.writeUser({ ...state, ...partial });
  }

  async getAllCourses(): Promise<Course[]> {
    return COURSES;
  }

  async getCourse(courseId: string): Promise<Course | null> {
    return COURSES.find(c => c.id === courseId) ?? null;
  }

  async enrollCourse(courseId: string): Promise<void> {
    const state = this.readUser();
    if (state.progress[courseId] === undefined) {
      this.writeUser({
        ...state,
        progress: { ...state.progress, [courseId]: -1 },
      });
    }
  }

  async completeStep(
    courseId: string,
    stepIndex: number,
  ): Promise<{ coinsEarned: number; energyLeft: number }> {
    this.refreshDailyQuestsIfNeeded();
    const state = this.readUser();
    const course = COURSES.find(c => c.id === courseId);
    if (!course) throw new Error('Course not found');
    if (state.energy <= 0) throw new Error('No energy left');

    const step = course.steps[stepIndex];
    const coinsEarned = step?.coinReward ?? ECONOMY.coinsPerStep;
    const today = new Date().toISOString().split('T')[0];
    const streak =
      state.lastActivityDate === today
        ? state.streak
        : state.lastActivityDate === getPrevDay(today)
          ? state.streak + 1
          : 1;

    const updated: UserState = {
      ...state,
      coins: state.coins + coinsEarned,
      energy: state.energy - 1,
      xp: state.xp + coinsEarned,
      progress: {
        ...state.progress,
        [courseId]: Math.max(state.progress[courseId] ?? -1, stepIndex),
      },
      streak,
      lastActivityDate: today,
      stepsCompletedToday: (state.stepsCompletedToday ?? 0) + 1,
      coinsEarnedToday: (state.coinsEarnedToday ?? 0) + coinsEarned,
    };
    this.writeUser(updated);
    return { coinsEarned, energyLeft: updated.energy };
  }

  async getEnergy(): Promise<{
    current: number;
    max: number;
    resetsAt: number;
  }> {
    await this.refreshEnergyIfNeeded();
    const state = this.readUser();
    return {
      current: state.energy,
      max: ECONOMY.dailyEnergyMax,
      resetsAt: state.lastResetTimestamp + ECONOMY.energyResetMs,
    };
  }

  async refreshEnergyIfNeeded(): Promise<void> {
    const state = this.readUser();
    const now = Date.now();
    if (now - state.lastResetTimestamp >= ECONOMY.energyResetMs) {
      this.writeUser({
        ...state,
        energy: ECONOMY.dailyEnergyMax,
        lastResetTimestamp: now,
      });
    }
  }

  async checkDailyBonus(): Promise<{
    shouldShow: boolean;
    loginStreak: number;
    coinsToEarn: number;
  }> {
    const state = this.readUser();
    const today = new Date().toISOString().split('T')[0];
    const shouldShow = state.loginBonusClaimedDate !== today;
    const bonusIndex = Math.max(
      0,
      Math.min(state.loginStreak - 1, ECONOMY.loginBonusByDay.length - 1),
    );
    return {
      shouldShow,
      loginStreak: state.loginStreak,
      coinsToEarn: ECONOMY.loginBonusByDay[bonusIndex],
    };
  }

  async claimDailyBonus(): Promise<{ coins: number; loginStreak: number }> {
    const state = this.readUser();
    const today = new Date().toISOString().split('T')[0];
    if (state.loginBonusClaimedDate === today) {
      return { coins: 0, loginStreak: state.loginStreak };
    }
    const bonusIndex = Math.max(
      0,
      Math.min(state.loginStreak - 1, ECONOMY.loginBonusByDay.length - 1),
    );
    const coins = ECONOMY.loginBonusByDay[bonusIndex];
    this.writeUser({
      ...state,
      coins: state.coins + coins,
      loginBonusClaimedDate: today,
    });
    return { coins, loginStreak: state.loginStreak };
  }

  private refreshDailyQuestsIfNeeded(): void {
    const state = this.readUser();
    const today = new Date().toISOString().split('T')[0];
    if (state.questsResetDate !== today) {
      this.writeUser({
        ...state,
        stepsCompletedToday: 0,
        coinsEarnedToday: 0,
        questsResetDate: today,
      });
    }
  }

  // Consumes one streak freeze if the user missed a day but owns a freeze.
  // Sets lastActivityDate to yesterday so the next completeStep increments normally.
  private applyStreakFreezeIfNeeded(): void {
    const state = this.readUser();
    if (state.streak === 0 || state.streakFreezes <= 0 || !state.lastActivityDate) return;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = getPrevDay(today);
    const missedDay =
      state.lastActivityDate !== today &&
      state.lastActivityDate !== yesterday;
    if (!missedDay) return;
    this.writeUser({
      ...state,
      streakFreezes: state.streakFreezes - 1,
      lastActivityDate: yesterday,
    });
  }

  // Updates loginStreak once per calendar day on first getUserState call.
  private updateLoginStreak(): void {
    const state = this.readUser();
    const today = new Date().toISOString().split('T')[0];
    if (state.lastLoginDate === today) return;
    const loginStreak =
      state.lastLoginDate === getPrevDay(today)
        ? (state.loginStreak ?? 0) + 1
        : 1;
    this.writeUser({ ...state, lastLoginDate: today, loginStreak });
  }
}

function getPrevDay(dateStr: string): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export const sharedLocalProgress = new LocalProgressService();
