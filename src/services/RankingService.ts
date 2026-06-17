import type { RankingEntry } from './types';

export interface IRankingService {
  getLeaderboard(limit?: number): Promise<RankingEntry[]>;
  getCurrentUserRank(): Promise<RankingEntry | null>;
}
