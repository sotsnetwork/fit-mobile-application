import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as VectorIcons from '@expo/vector-icons';
import { MainTabParamList } from '../../navigation/MainTabNavigator';
import { RootStackParamList } from '../../navigation/RootNavigator';

const { width } = Dimensions.get('window');

// Shadow style constants
const shadowStyles = {
  cardShadowLarge: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardShadowSmall: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
};

// TypeScript interfaces
interface Goal {
  id: string;
  emoji: string;
  title: string;
  current: number;
  target: number;
  unit: string;
}

interface User {
  name: string;
  greeting?: string;
}

type HomeScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

interface HomeScreenProps {
  user?: User;
  goals?: Goal[];
}

export default function HomeScreen({ 
  user = { name: 'John Doe', greeting: 'Good Morning!' }, 
  goals = [
    { id: 'steps', emoji: '🚶', title: 'Steps', current: 8500, target: 10000, unit: 'steps' },
    { id: 'water', emoji: '💧', title: 'Water', current: 6, target: 8, unit: 'glasses' }
  ]
}: HomeScreenProps) {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // Analytics tracking function
  const trackEvent = useCallback((eventName: string, properties?: Record<string, any>) => {
    try {
      // TODO: Replace with actual analytics service (e.g., Firebase Analytics, Mixpanel, etc.)
      console.log(`Analytics Event: ${eventName}`, properties);
      // Example implementation:
      // analytics().logEvent(eventName, properties);
    } catch (error) {
      console.warn('Analytics tracking failed:', error);
    }
  }, []);

  // Handle Learn More button press with error handling
  const handleLearnMorePress = useCallback(() => {
    try {
      // Track the event
      trackEvent('daily_tip_learn_more_clicked', {
        tip_id: '1',
        tip_title: 'Start your day with a 10-minute walk',
        user_name: user.name,
        timestamp: new Date().toISOString(),
      });

      // Navigate to LearnMore screen with tip data
      navigation.navigate('LearnMore', {
        tipId: '1',
        tipTitle: 'Start Your Day Right',
        tipContent: 'Starting your day with a 10-minute walk is one of the most effective ways to boost your metabolism and energy levels. Here\'s why this simple habit can transform your fitness journey:\n\n**Benefits of Morning Walking:**\n\n• **Metabolism Boost**: A morning walk kickstarts your metabolism, helping you burn calories throughout the day\n• **Energy Enhancement**: Light exercise increases blood flow and oxygen to your brain, improving focus and alertness\n• **Mood Improvement**: Walking releases endorphins, natural mood elevators that reduce stress and anxiety\n• **Better Sleep**: Regular morning walks help regulate your circadian rhythm, leading to better sleep quality\n• **Weight Management**: Consistent morning walks contribute to calorie deficit and help maintain a healthy weight\n\n**How to Get Started:**\n\n1. Set your alarm 15 minutes earlier\n2. Start with just 5-10 minutes if you\'re new to morning exercise\n3. Choose a safe, well-lit route\n4. Wear comfortable walking shoes\n5. Gradually increase duration and intensity\n\n**Pro Tips:**\n\n• Walk at a pace where you can still hold a conversation\n• Focus on good posture: shoulders back, head up, core engaged\n• Consider walking with a friend or listening to uplifting music\n• Track your progress with a fitness app or pedometer\n\nRemember, consistency is key. Even a short walk is better than no walk at all!'
      });
    } catch (error) {
      console.error('Navigation error:', error);
      Alert.alert(
        'Navigation Error',
        'Unable to open the tip details. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }, [navigation, user.name, trackEvent]);

  // Handle Profile button press with error handling
  const handleProfilePress = useCallback(() => {
    try {
      // Track the event
      trackEvent('profile_button_clicked', {
        user_name: user.name,
        timestamp: new Date().toISOString(),
      });

      // Navigate to Dashboard screen (which typically contains profile information)
      navigation.navigate('Dashboard');
    } catch (error) {
      console.error('Navigation error:', error);
      Alert.alert(
        'Navigation Error',
        'Unable to open your profile. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }, [navigation, user.name, trackEvent]);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{user.greeting}</Text>
            <Text style={styles.userName}>{user.name}</Text>
          </View>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={handleProfilePress}
            accessible={true}
            accessibilityLabel="User Profile"
            accessibilityRole="button"
          >
            <VectorIcons.Ionicons name="person" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Daily Tip Card */}
        <View style={styles.dailyTipCard}>
          <View style={styles.tipHeader}>
            <Text style={styles.tipTitle}>Daily Tip</Text>
            <Text style={styles.tipNumber}>#1</Text>
          </View>
          <Text style={styles.tipText}>
            Start your day with a 10-minute walk to boost your metabolism and energy levels.
          </Text>
          <TouchableOpacity style={styles.tipButton} onPress={handleLearnMorePress}>
            <Text style={styles.tipButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>

        {/* Goals Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Goals</Text>
          {goals && goals.length > 0 ? (
            <View style={styles.goalsContainer}>
              {goals.map((goal) => {
                const progressPercentage = Math.min(100, (goal.current / goal.target) * 100);
                const progressText = goal.unit === 'steps' 
                  ? `${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}`
                  : `${goal.current} / ${goal.target} ${goal.unit}`;
                
                return (
                  <View key={goal.id} style={styles.goalCard}>
                    <Text style={styles.goalEmoji}>{goal.emoji}</Text>
                    <Text style={styles.goalTitle}>{goal.title}</Text>
                    <Text style={styles.goalProgress}>{progressText}</Text>
                    <View style={styles.progressBar}>
                      <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyGoalsContainer}>
              <Text style={styles.emptyGoalsText}>No goals set for today</Text>
            </View>
          )}
        </View>

        {/* Challenges Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Challenges</Text>
          <View style={styles.challengeCard}>
            <View style={styles.challengeHeader}>
              <Text style={styles.challengeTitle}>7-Day Fitness Challenge</Text>
              <Text style={styles.challengeDays}>3 days left</Text>
            </View>
            <Text style={styles.challengeDescription}>
              Complete 30 minutes of exercise for 7 consecutive days
            </Text>
            <View style={styles.challengeProgress}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '57%' }]} />
              </View>
              <Text style={styles.challengeProgressText}>4/7 days completed</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('Workouts')}
              accessible={true}
              accessibilityLabel="Start Workout"
            >
              <Text style={styles.quickActionEmoji}>🏃</Text>
              <Text style={styles.quickActionText}>Start Workout</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => { /* TODO: implement stats view */ }}
              accessible={true}
              accessibilityLabel="View Stats"
            >
              <Text style={styles.quickActionEmoji}>📊</Text>
              <Text style={styles.quickActionText}>View Stats</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('Community')}
              accessible={true}
              accessibilityLabel="Community"
            >
              <Text style={styles.quickActionEmoji}>👥</Text>
              <Text style={styles.quickActionText}>Community</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => { /* TODO: implement achievements view */ }}
              accessible={true}
              accessibilityLabel="Achievements"
            >
              <Text style={styles.quickActionEmoji}>🏆</Text>
              <Text style={styles.quickActionText}>Earn Rewards</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Spacing */}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#8E8E93',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 4,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dailyTipCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    ...shadowStyles.cardShadowLarge,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  tipNumber: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
  },
  tipText: {
    fontSize: 16,
    color: '#8E8E93',
    lineHeight: 24,
    marginBottom: 16,
  },
  tipButton: {
    backgroundColor: '#FF6B00',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  tipButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  goalsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  goalCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    ...shadowStyles.cardShadowSmall,
  },
  goalEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  goalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  goalProgress: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 8,
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B00',
  },
  emptyGoalsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyGoalsText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  challengeCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    ...shadowStyles.cardShadowLarge,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  challengeDays: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600',
  },
  challengeDescription: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  challengeProgress: {
    gap: 8,
  },
  challengeProgressText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  quickActionButton: {
    width: (width - 60) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    ...shadowStyles.cardShadowSmall,
  },
  quickActionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
  },
});
