import { createMMKV } from 'react-native-mmkv';
import type { IFriendsService } from '@/services/FriendsService';
import type { Friend } from '@/services/types';
import { MOCK_FRIENDS, FRIEND_SUGGESTIONS } from '@/data/friends';

const storage = createMMKV({ id: 'friends' });
const FRIENDS_KEY = 'friendList';

export class LocalFriendsService implements IFriendsService {
  private readFriends(): Friend[] {
    const raw = storage.getString(FRIENDS_KEY);
    return raw ? JSON.parse(raw) : [...MOCK_FRIENDS];
  }

  private writeFriends(friends: Friend[]): void {
    storage.set(FRIENDS_KEY, JSON.stringify(friends));
  }

  async getFriends(): Promise<Friend[]> {
    return this.readFriends();
  }

  async addFriend(
    username: string,
  ): Promise<{ success: boolean; friend?: Friend }> {
    const friends = this.readFriends();
    const alreadyAdded = friends.some(
      f => f.name.toLowerCase() === username.toLowerCase(),
    );
    if (alreadyAdded) return { success: false };

    const suggestion = FRIEND_SUGGESTIONS.find(
      f => f.name.toLowerCase() === username.toLowerCase(),
    );
    const newFriend: Friend = suggestion ?? {
      userId: `u-${Date.now()}`,
      name: username,
      avatar: '🧑',
      currentCourse: 'Python',
      courseIcon: '🐍',
      streak: 0,
      xp: 0,
    };

    this.writeFriends([...friends, newFriend]);
    return { success: true, friend: newFriend };
  }

  async removeFriend(userId: string): Promise<void> {
    const friends = this.readFriends().filter(f => f.userId !== userId);
    this.writeFriends(friends);
  }

  async sendChallenge(
    _toUserId: string,
    _courseId: string,
    _stepIndex: number,
  ): Promise<{ success: boolean }> {
    // Stub — real implementation sends a push notification via backend
    return { success: true };
  }
}
