import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CommunityHeader,
  CommunityStats,
  QuickActions,
  ActiveChallenges,
  RecentPosts,
} from '../../components/Community';

// Data interfaces
interface StatData {
  number: string;
  label: string;
}

interface QuickActionData {
  id: string;
  emoji: string;
  text: string;
  onPress?: () => void;
}

interface ChallengeData {
  title: string;
  participants: string;
  description: string;
  progress: number;
  progressText: string;
  onJoinPress?: () => void;
}

interface PostData {
  id: string;
  authorName: string;
  postTime: string;
  content: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  onLikePress?: () => void;
  onCommentPress?: () => void;
  onSharePress?: () => void;
}

export default function CommunityScreen() {
  // Mock data - in a real app, this would come from state management or API
  const statsData: StatData[] = [
    { number: '1,250', label: 'Members' },
    { number: '45', label: 'Posts Today' },
    { number: '12', label: 'Challenges' },
  ];

  const quickActionsData: QuickActionData[] = [
    { id: 'create-post', emoji: '📝', text: 'Create Post', onPress: () => console.log('Create Post') },
    { id: 'join-challenge', emoji: '🏆', text: 'Join Challenge', onPress: () => console.log('Join Challenge') },
    { id: 'find-friends', emoji: '👥', text: 'Find Friends', onPress: () => console.log('Find Friends') },
    { id: 'leaderboard', emoji: '📊', text: 'Leaderboard', onPress: () => console.log('Leaderboard') },
  ];

  const challengesData: ChallengeData[] = [
    {
      title: '30-Day Fitness Challenge',
      participants: '245 participants',
      description: 'Complete daily workouts and track your progress with the community',
      progress: 60,
      progressText: '18/30 days completed',
      onJoinPress: () => console.log('Join Challenge'),
    },
  ];

  const postsData: PostData[] = [
    {
      id: 'post-1',
      authorName: 'Sarah Johnson',
      postTime: '2 hours ago',
      content: 'Just completed my first 5K run! 🏃‍♀️ The community support has been amazing. Thank you everyone for the motivation!',
      likeCount: 24,
      commentCount: 12,
      shareCount: 3,
      onLikePress: () => console.log('Like post'),
      onCommentPress: () => console.log('Comment on post'),
      onSharePress: () => console.log('Share post'),
    },
    {
      id: 'post-2',
      authorName: 'Mike Chen',
      postTime: '5 hours ago',
      content: 'Progress update: Lost 5kg this month! 💪 Consistency is key. What\'s your favorite workout routine?',
      likeCount: 18,
      commentCount: 8,
      shareCount: 5,
      onLikePress: () => console.log('Like post'),
      onCommentPress: () => console.log('Comment on post'),
      onSharePress: () => console.log('Share post'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <CommunityHeader onCreatePress={() => console.log('Create pressed')} />
        
        <CommunityStats stats={statsData} />
        
        <View style={styles.section}>
          <QuickActions actions={quickActionsData} />
        </View>
        
        <ActiveChallenges challenges={challengesData} />
        
        <RecentPosts posts={postsData} />
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  bottomSpacing: {
    height: 20,
  },
});
