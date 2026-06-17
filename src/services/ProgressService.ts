import type { Course, UserState } from './types';

export interface IProgressService {
  getUserState(): Promise<UserState>;
  updateUserState(partial: Partial<UserState>): Promise<void>;
  getAllCourses(): Promise<Course[]>;
  getCourse(courseId: string): Promise<Course | null>;
  enrollCourse(courseId: string): Promise<void>;
  completeStep(
    courseId: string,
    stepIndex: number,
  ): Promise<{ coinsEarned: number; energyLeft: number }>;
  getEnergy(): Promise<{ current: number; max: number; resetsAt: number }>;
  refreshEnergyIfNeeded(): Promise<void>;
  checkDailyBonus(): Promise<{ shouldShow: boolean; loginStreak: number; coinsToEarn: number }>;
  claimDailyBonus(): Promise<{ coins: number; loginStreak: number }>;
}
