import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function WorkoutsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Workouts</Text>
          <TouchableOpacity 
            style={styles.filterButton}
            accessibilityLabel="Filter workouts"
            accessibilityRole="button"
          >
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>
        </View>

        {/* Featured Workout */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <View style={styles.featuredCard}>
            <View style={styles.featuredImage}>
              <Text style={styles.featuredEmoji}>💪</Text>
            </View>
            <View style={styles.featuredContent}>
              <Text style={styles.featuredTitle}>Full Body HIIT</Text>
              <Text style={styles.featuredDuration}>30 minutes</Text>
              <Text style={styles.featuredDifficulty}>Intermediate</Text>
              <TouchableOpacity 
                style={styles.startButton}
                accessibilityLabel="Start workout for Full Body HIIT"
                accessibilityRole="button"
              >
                <Text style={styles.startButtonText}>Start Workout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Workout Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesContainer}>
            <TouchableOpacity 
              style={styles.categoryCard}
              accessibilityLabel="Open category Cardio with 12 workouts"
              accessibilityRole="button"
            >
              <Text style={styles.categoryEmoji}>🏃</Text>
              <Text style={styles.categoryTitle}>Cardio</Text>
              <Text style={styles.categoryCount}>12 workouts</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.categoryCard}
              accessibilityLabel="Open category Strength with 8 workouts"
              accessibilityRole="button"
            >
              <Text style={styles.categoryEmoji}>💪</Text>
              <Text style={styles.categoryTitle}>Strength</Text>
              <Text style={styles.categoryCount}>8 workouts</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.categoryCard}
              accessibilityLabel="Open category Yoga with 15 workouts"
              accessibilityRole="button"
            >
              <Text style={styles.categoryEmoji}>🧘</Text>
              <Text style={styles.categoryTitle}>Yoga</Text>
              <Text style={styles.categoryCount}>15 workouts</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.categoryCard}
              accessibilityLabel="Open category Flexibility with 6 workouts"
              accessibilityRole="button"
            >
              <Text style={styles.categoryEmoji}>🤸</Text>
              <Text style={styles.categoryTitle}>Flexibility</Text>
              <Text style={styles.categoryCount}>6 workouts</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <View style={styles.recentWorkouts}>
            <View style={styles.workoutItem}>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>Morning Cardio</Text>
                <Text style={styles.workoutDetails}>25 min • 250 calories</Text>
              </View>
              <Text style={styles.workoutDate}>Today</Text>
            </View>
            <View style={styles.workoutItem}>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>Upper Body Strength</Text>
                <Text style={styles.workoutDetails}>45 min • 180 calories</Text>
              </View>
              <Text style={styles.workoutDate}>Yesterday</Text>
            </View>
            <View style={styles.workoutItem}>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>Yoga Flow</Text>
                <Text style={styles.workoutDetails}>30 min • 120 calories</Text>
              </View>
              <Text style={styles.workoutDate}>2 days ago</Text>
            </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  filterButton: {
    backgroundColor: '#FF6B00',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  featuredSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  featuredCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  featuredImage: {
    height: 200,
    backgroundColor: '#FFE5D9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredEmoji: {
    fontSize: 80,
  },
  featuredContent: {
    padding: 20,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  featuredDuration: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 4,
  },
  featuredDifficulty: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
    marginBottom: 16,
  },
  startButton: {
    backgroundColor: '#FF6B00',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 20,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    width: (width - 52) / 2,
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
  categoryEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: '#8E8E93',
  },
  recentWorkouts: {
    paddingHorizontal: 20,
  },
  workoutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  workoutDetails: {
    fontSize: 14,
    color: '#8E8E93',
  },
  workoutDate: {
    fontSize: 12,
    color: '#8E8E93',
  },
  bottomSpacing: {
    height: 20,
  },
});
