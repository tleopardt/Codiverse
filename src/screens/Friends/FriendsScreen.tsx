import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { services } from '@/services/container';
import BackButton from '@/components/BackButton';
import type { Friend } from '@/services/types';
import type { RootStackProps } from '@/navigation/types';
import styles from './FriendsScreen.styles';
import { FRIEND_SUGGESTIONS_DISPLAY } from './screen.config';

export default function FriendsScreen({
  navigation,
}: RootStackProps<'Friends'>) {
  const insets = useSafeAreaInsets();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [username, setUsername] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    services.friends.getFriends().then(setFriends);
  }, []);

  const handleAdd = async () => {
    const trimmed = username.trim();
    if (!trimmed) return;
    setAdding(true);
    try {
      const res = await services.friends.addFriend(trimmed);
      if (res.success && res.friend) {
        setFriends(prev => [...prev, res.friend!]);
        setUsername('');
        Alert.alert('Friend added! 🎉', `${res.friend.name} is now your friend.`);
      } else {
        Alert.alert('Already added', `${trimmed} is already in your list.`);
      }
    } finally {
      setAdding(false);
    }
  };

  const handleChallenge = (friend: Friend) => {
    Alert.alert(
      `Challenge ${friend.name}? 🎮`,
      `Send ${friend.name} a coding challenge. They'll get notified to beat your score!`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Challenge 🚀',
          onPress: async () => {
            await services.friends.sendChallenge(friend.userId, 'python', 0);
            Alert.alert('Challenge sent! ✅', `${friend.name} has been challenged.`);
          },
        },
      ],
    );
  };

  const handleRemove = (friend: Friend) => {
    Alert.alert(
      `Remove ${friend.name}?`,
      'They will be removed from your friend list.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await services.friends.removeFriend(friend.userId);
            setFriends(prev => prev.filter(f => f.userId !== friend.userId));
          },
        },
      ],
    );
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      <View style={styles.backWrap}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Friends 👥</Text>
        <Text style={styles.subheading}>
          Add friends and challenge them to coding duels
        </Text>

        {/* Add friend */}
        <View style={styles.addCard}>
          <Text style={styles.addLabel}>Add by username</Text>
          <View style={styles.addRow}>
            <TextInput
              style={styles.addInput}
              value={username}
              onChangeText={setUsername}
              placeholder="Enter username…"
              placeholderTextColor="#9B90C2"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleAdd}
            />
            <TouchableOpacity
              style={styles.addBtn}
              onPress={handleAdd}
              disabled={adding}
              activeOpacity={0.85}
            >
              <Text style={styles.addBtnText}>Add +</Text>
            </TouchableOpacity>
          </View>

          {/* Quick suggestions */}
          <View style={styles.suggestRow}>
            {FRIEND_SUGGESTIONS_DISPLAY.map(s => (
              <TouchableOpacity
                key={s.name}
                style={styles.suggestChip}
                onPress={() => setUsername(s.name)}
                activeOpacity={0.8}
              >
                <Text style={styles.suggestName}>{s.name}</Text>
                <Text style={styles.suggestHint}>· {s.hint}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Friend list */}
        <Text style={styles.sectionTitle}>
          Your Friends ({friends.length})
        </Text>

        {friends.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>🤝</Text>
            <Text style={styles.emptyText}>
              No friends yet.{'\n'}Add someone above to get started!
            </Text>
          </View>
        ) : (
          friends.map(friend => (
            <TouchableOpacity
              key={friend.userId}
              style={styles.friendCard}
              onLongPress={() => handleRemove(friend)}
              activeOpacity={0.95}
            >
              <View style={styles.avatarBox}>
                <Text style={styles.avatarEmoji}>{friend.avatar}</Text>
              </View>
              <View style={styles.friendInfo}>
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.friendSub}>
                  {friend.courseIcon} {friend.currentCourse} · {friend.xp.toLocaleString()} XP
                </Text>
                <Text style={styles.friendStreak}>🔥 {friend.streak}-day streak</Text>
              </View>
              <TouchableOpacity
                style={styles.challengeBtn}
                onPress={() => handleChallenge(friend)}
                activeOpacity={0.8}
              >
                <Text style={styles.challengeText}>🎮 Challenge</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}
