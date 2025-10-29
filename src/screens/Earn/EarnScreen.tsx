import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#000000',
    },
    walletButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FF6B00',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    walletEmoji: {
      fontSize: 16,
      marginRight: 8,
    },
    walletAmount: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    summaryCard: {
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
    summaryTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#000000',
      marginBottom: 16,
    },
    summaryStats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#FF6B00',
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: '#8E8E93',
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
    quickActionsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingHorizontal: 20,
      gap: 12,
    },
    quickActionButton: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 20,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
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
    opportunitiesContainer: {
      paddingHorizontal: 20,
    },
    opportunityCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    opportunityHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    opportunityEmoji: {
      fontSize: 32,
      marginRight: 12,
    },
    opportunityInfo: {
      flex: 1,
    },
    opportunityTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#000000',
      marginBottom: 2,
    },
    opportunityReward: {
      fontSize: 14,
      color: '#FF6B00',
      fontWeight: '600',
    },
    opportunityStatus: {
      fontSize: 12,
      color: '#34C759',
      fontWeight: '600',
    },
    opportunityDescription: {
      fontSize: 14,
      color: '#8E8E93',
      marginBottom: 16,
    },
    opportunityProgress: {
      gap: 8,
    },
    progressBar: {
      height: 6,
      backgroundColor: '#E5E5EA',
      borderRadius: 3,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#FF6B00',
    },
    progressText: {
      fontSize: 12,
      color: '#8E8E93',
      textAlign: 'center',
    },
    earningsContainer: {
      paddingHorizontal: 20,
    },
    earningItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    earningIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#F5F5F7',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    earningEmoji: {
      fontSize: 20,
    },
    earningInfo: {
      flex: 1,
    },
    earningTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000000',
      marginBottom: 2,
    },
    earningTime: {
      fontSize: 12,
      color: '#8E8E93',
    },
    earningAmount: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#34C759',
    },
    bottomSpacing: {
      height: 20,
    },
});

export default function EarnScreen() {
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Earn</Text>
          <TouchableOpacity style={styles.walletButton}>
            <Text style={styles.walletEmoji}>💰</Text>
            <Text style={styles.walletAmount}>₦2,450</Text>
          </TouchableOpacity>
        </View>

        {/* Earnings Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>This Month</Text>
          <View style={styles.summaryStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₦2,450</Text>
              <Text style={styles.statLabel}>Earned</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₦1,200</Text>
              <Text style={styles.statLabel}>Withdrawn</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₦1,250</Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={[styles.quickActionButton, { width: (width - 52) / 2 }]}>
              <Text style={styles.quickActionEmoji}>💸</Text>
              <Text style={styles.quickActionText}>Withdraw</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { width: (width - 52) / 2 }]}>
              <Text style={styles.quickActionEmoji}>📊</Text>
              <Text style={styles.quickActionText}>History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { width: (width - 52) / 2 }]}>
              <Text style={styles.quickActionEmoji}>🎯</Text>
              <Text style={styles.quickActionText}>Goals</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { width: (width - 52) / 2 }]}>
              <Text style={styles.quickActionEmoji}>🏆</Text>
              <Text style={styles.quickActionText}>Rewards</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Earning Opportunities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Earning Opportunities</Text>
          <View style={styles.opportunitiesContainer}>
            <View style={styles.opportunityCard}>
              <View style={styles.opportunityHeader}>
                <Text style={styles.opportunityEmoji}>🏃</Text>
                <View style={styles.opportunityInfo}>
                  <Text style={styles.opportunityTitle}>Daily Steps</Text>
                  <Text style={styles.opportunityReward}>₦50 per 10k steps</Text>
                </View>
                <Text style={styles.opportunityStatus}>Active</Text>
              </View>
              <Text style={styles.opportunityDescription}>
                Walk 10,000 steps daily to earn ₦50
              </Text>
              <View style={styles.opportunityProgress}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '85%' }]} />
                </View>
                <Text style={styles.progressText}>8,500 / 10,000 steps</Text>
              </View>
            </View>

            <View style={styles.opportunityCard}>
              <View style={styles.opportunityHeader}>
                <Text style={styles.opportunityEmoji}>💪</Text>
                <View style={styles.opportunityInfo}>
                  <Text style={styles.opportunityTitle}>Workout Completion</Text>
                  <Text style={styles.opportunityReward}>₦100 per workout</Text>
                </View>
                <Text style={styles.opportunityStatus}>Active</Text>
              </View>
              <Text style={styles.opportunityDescription}>
                Complete a 30+ minute workout to earn ₦100
              </Text>
              <View style={styles.opportunityProgress}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '100%' }]} />
                </View>
                <Text style={styles.progressText}>Completed today!</Text>
              </View>
            </View>

            <View style={styles.opportunityCard}>
              <View style={styles.opportunityHeader}>
                <Text style={styles.opportunityEmoji}>📱</Text>
                <View style={styles.opportunityInfo}>
                  <Text style={styles.opportunityTitle}>App Check-in</Text>
                  <Text style={styles.opportunityReward}>₦25 per day</Text>
                </View>
                <Text style={styles.opportunityStatus}>Active</Text>
              </View>
              <Text style={styles.opportunityDescription}>
                Open the app daily to earn ₦25
              </Text>
              <View style={styles.opportunityProgress}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '100%' }]} />
                </View>
                <Text style={styles.progressText}>Checked in today!</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recent Earnings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Earnings</Text>
          <View style={styles.earningsContainer}>
            <View style={styles.earningItem}>
              <View style={styles.earningIcon}>
                <Text style={styles.earningEmoji}>🏃</Text>
              </View>
              <View style={styles.earningInfo}>
                <Text style={styles.earningTitle}>Daily Steps</Text>
                <Text style={styles.earningTime}>Today, 2:30 PM</Text>
              </View>
              <Text style={styles.earningAmount}>+₦50</Text>
            </View>
            <View style={styles.earningItem}>
              <View style={styles.earningIcon}>
                <Text style={styles.earningEmoji}>💪</Text>
              </View>
              <View style={styles.earningInfo}>
                <Text style={styles.earningTitle}>Workout Completion</Text>
                <Text style={styles.earningTime}>Today, 1:15 PM</Text>
              </View>
              <Text style={styles.earningAmount}>+₦100</Text>
            </View>
            <View style={styles.earningItem}>
              <View style={styles.earningIcon}>
                <Text style={styles.earningEmoji}>📱</Text>
              </View>
              <View style={styles.earningInfo}>
                <Text style={styles.earningTitle}>Daily Check-in</Text>
                <Text style={styles.earningTime}>Today, 8:00 AM</Text>
              </View>
              <Text style={styles.earningAmount}>+₦25</Text>
            </View>
            <View style={styles.earningItem}>
              <View style={styles.earningIcon}>
                <Text style={styles.earningEmoji}>🏆</Text>
              </View>
              <View style={styles.earningInfo}>
                <Text style={styles.earningTitle}>Weekly Challenge</Text>
                <Text style={styles.earningTime}>Yesterday, 6:00 PM</Text>
              </View>
              <Text style={styles.earningAmount}>+₦500</Text>
            </View>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

