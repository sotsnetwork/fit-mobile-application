import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ChallengeCardProps {
  title: string;
  participants: string;
  description: string;
  progress: number;
  progressText: string;
  onJoinPress?: () => void;
  style?: any;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  title,
  participants,
  description,
  progress,
  progressText,
  onJoinPress,
  style
}) => {
  return (
    <View style={[styles.challengeCard, style]}>
      <View style={styles.challengeHeader}>
        <Text style={styles.challengeTitle}>{title}</Text>
        <Text style={styles.challengeParticipants}>{participants}</Text>
      </View>
      <Text style={styles.challengeDescription}>{description}</Text>
      <View style={styles.challengeProgress}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.challengeProgressText}>{progressText}</Text>
      </View>
      <TouchableOpacity style={styles.joinChallengeButton} onPress={onJoinPress}>
        <Text style={styles.joinChallengeText}>Join Challenge</Text>
      </TouchableOpacity>
    </View>
  );
};

interface ActiveChallengesProps {
  challenges: Array<{
    title: string;
    participants: string;
    description: string;
    progress: number;
    progressText: string;
    onJoinPress?: () => void;
  }>;
  style?: any;
}

export const ActiveChallenges: React.FC<ActiveChallengesProps> = ({ 
  challenges, 
  style 
}) => {
  return (
    <View style={[styles.section, style]}>
      <Text style={styles.sectionTitle}>Active Challenges</Text>
      {challenges.map((challenge, index) => (
        <ChallengeCard
          key={index}
          title={challenge.title}
          participants={challenge.participants}
          description={challenge.description}
          progress={challenge.progress}
          progressText={challenge.progressText}
          onJoinPress={challenge.onJoinPress}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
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
  challengeCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
  challengeParticipants: {
    fontSize: 12,
    color: '#8E8E93',
  },
  challengeDescription: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  challengeProgress: {
    marginBottom: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B00',
  },
  challengeProgressText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
  joinChallengeButton: {
    backgroundColor: '#FF6B00',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinChallengeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
