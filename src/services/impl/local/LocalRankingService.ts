import type { IRankingService } from '@/services/RankingService';
import type { RankingEntry } from '@/services/types';
import { MOCK_RANKING } from '@/data/courses';
import { LocalProgressService } from '@/services/impl/local/LocalProgressService';

const progressService = new LocalProgressService();

export class LocalRankingService implements IRankingService {
  async getLeaderboard(limit = 10): Promise<RankingEntry[]> {
    const state = await progressService.getUserState();
    const currentUserEntry: RankingEntry = {
      rank: 0,
      userId: state.id,
      name: state.name,
      xp: state.xp,
      coins: state.coins,
      equippedItems: state.equippedItems,
      isCurrentUser: true,
    };
    const all = [...MOCK_RANKING, currentUserEntry]
      .sort((a, b) => b.xp - a.xp)
      .map((entry, i) => ({ ...entry, rank: i + 1 }));
    return all.slice(0, limit);
  }

  async getCurrentUserRank(): Promise<RankingEntry | null> {
    const board = await this.getLeaderboard(100);
    return board.find(e => e.isCurrentUser) ?? null;
  }
}
