import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';

interface StatItemProps {
  number: string;
  label: string;
  style?: StyleProp<ViewStyle>;
}
export const StatItem: React.FC<StatItemProps> = ({ number, label, style }) => {
  return (
    <View style={[styles.statItem, style]}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
};
interface CommunityStatsProps {
  stats: Array<{
    number: string;
    label: string;
  }>;
  style?: StyleProp<ViewStyle>;
}}

export const CommunityStats: React.FC<CommunityStatsProps> = ({ 
  stats, 
  style 
}) => {
  return (
    <View style={[styles.statsContainer, style]}>
      {stats.map((stat, index) => (
        <StatItem
          key={`${stat.label}-${stat.number}`}
          number={stat.number}
          label={stat.label}
        />
      ))}    </View>
  );
};

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B00',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
});
