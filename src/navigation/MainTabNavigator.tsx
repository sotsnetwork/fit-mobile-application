import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import HomeScreen from '../screens/Home/HomeScreen';
import WorkoutsScreen from '../screens/Workouts/WorkoutsScreen';
import ShopScreen from '../screens/Shop/ShopScreen';
import CommunityScreen from '../screens/Community/CommunityScreen';
import EarnScreen from '../screens/Earn/EarnScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';

export type MainTabParamList = {
  Home: undefined;
  Workouts: undefined;
  Community: undefined;
  Shop: undefined;
  Earn: undefined;
  Dashboard: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#FF6B00',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'HOME',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>🏠</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Workouts" 
        component={WorkoutsScreen}
        options={{
          tabBarLabel: 'WORKOUTS',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>💪</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Community" 
        component={CommunityScreen}
        options={{
          tabBarLabel: 'COMMUNITY',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>👥</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Shop" 
        component={ShopScreen}
        options={{
          tabBarLabel: 'SHOP',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>🛍️</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Earn" 
        component={EarnScreen}
        options={{
          tabBarLabel: 'EARN',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>💰</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          tabBarLabel: 'DASHBOARD',
          tabBarIcon: ({ color }) => (
            <View style={[styles.iconContainer, { borderBottomColor: color }]}>
              <Text style={{ color, fontSize: 20 }}>📊</Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 80,
    paddingBottom: 10,
    paddingTop: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  iconContainer: {
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    paddingBottom: 2,
  },
});

