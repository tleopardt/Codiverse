import type { Friend } from './types';

export interface IFriendsService {
  getFriends(): Promise<Friend[]>;
  addFriend(username: string): Promise<{ success: boolean; friend?: Friend }>;
  removeFriend(userId: string): Promise<void>;
  sendChallenge(
    toUserId: string,
    courseId: string,
    stepIndex: number,
  ): Promise<{ success: boolean }>;
}
