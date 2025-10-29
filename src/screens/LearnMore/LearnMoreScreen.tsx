import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import * as VectorIcons from '@expo/vector-icons';

const { width } = Dimensions.get('window');

type LearnMoreScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LearnMore'>;

interface LearnMoreScreenProps {
  tipId?: string;
  tipTitle?: string;
  tipContent?: string;
}

export default function LearnMoreScreen({ 
  tipId = '1',
  tipTitle = 'Start Your Day Right',
  tipContent = 'Starting your day with a 10-minute walk is one of the most effective ways to boost your metabolism and energy levels. Here\'s why this simple habit can transform your fitness journey:\n\n**Benefits of Morning Walking:**\n\n• **Metabolism Boost**: A morning walk kickstarts your metabolism, helping you burn calories throughout the day\n• **Energy Enhancement**: Light exercise increases blood flow and oxygen to your brain, improving focus and alertness\n• **Mood Improvement**: Walking releases endorphins, natural mood elevators that reduce stress and anxiety\n• **Better Sleep**: Regular morning walks help regulate your circadian rhythm, leading to better sleep quality\n• **Weight Management**: Consistent morning walks contribute to calorie deficit and help maintain a healthy weight\n\n**How to Get Started:**\n\n1. Set your alarm 15 minutes earlier\n2. Start with just 5-10 minutes if you\'re new to morning exercise\n3. Choose a safe, well-lit route\n4. Wear comfortable walking shoes\n5. Gradually increase duration and intensity\n\n**Pro Tips:**\n\n• Walk at a pace where you can still hold a conversation\n• Focus on good posture: shoulders back, head up, core engaged\n• Consider walking with a friend or listening to uplifting music\n• Track your progress with a fitness app or pedometer\n\nRemember, consistency is key. Even a short walk is better than no walk at all!'
}: LearnMoreScreenProps) {
  const navigation = useNavigation<LearnMoreScreenNavigationProp>();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleShareTip = () => {
    // TODO: Implement share functionality
    console.log('Share tip functionality to be implemented');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleGoBack}
          accessible={true}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <VectorIcons.Ionicons name="arrow-back" size={24} color="#000000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Tip</Text>
        <TouchableOpacity 
          style={styles.shareButton}
          onPress={handleShareTip}
          accessible={true}
          accessibilityLabel="Share tip"
          accessibilityRole="button"
        >
          <VectorIcons.Ionicons name="share-outline" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Tip Content */}
        <View style={styles.contentContainer}>
          <View style={styles.tipHeader}>
            <Text style={styles.tipNumber}>Tip #{tipId}</Text>
            <Text style={styles.tipTitle}>{tipTitle}</Text>
          </View>
          
          <View style={styles.tipContent}>
            <Text style={styles.tipText}>{tipContent}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => navigation.navigate('Workouts')}
              accessible={true}
              accessibilityLabel="Start workout"
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Start Workout</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('Dashboard')}
              accessible={true}
              accessibilityLabel="View progress"
              accessibilityRole="button"
            >
              <Text style={styles.secondaryButtonText}>View Progress</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Related Tips */}
        <View style={styles.relatedSection}>
          <Text style={styles.relatedTitle}>Related Tips</Text>
          <View style={styles.relatedTipsContainer}>
            <TouchableOpacity style={styles.relatedTipCard}>
              <Text style={styles.relatedTipEmoji}>💧</Text>
              <Text style={styles.relatedTipTitle}>Stay Hydrated</Text>
              <Text style={styles.relatedTipDescription}>Drink water throughout the day</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.relatedTipCard}>
              <Text style={styles.relatedTipEmoji}>😴</Text>
              <Text style={styles.relatedTipTitle}>Quality Sleep</Text>
              <Text style={styles.relatedTipDescription}>Get 7-9 hours of rest</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  shareButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipHeader: {
    marginBottom: 20,
  },
  tipNumber: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
    marginBottom: 8,
  },
  tipTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 32,
  },
  tipContent: {
    marginBottom: 24,
  },
  tipText: {
    fontSize: 16,
    color: '#8E8E93',
    lineHeight: 24,
  },
  actionButtons: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#FF6B00',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#F8F9FA',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  secondaryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  relatedSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  relatedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  relatedTipsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  relatedTipCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  relatedTipEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  relatedTipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
    textAlign: 'center',
  },
  relatedTipDescription: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
  },
});
