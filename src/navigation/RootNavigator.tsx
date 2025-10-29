import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Onboarding/SplashScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import CreateAccountScreen from '../screens/Auth/CreateAccountScreen';
import MainTabNavigator from './MainTabNavigator';
import CartScreen from '../screens/Cart/CartScreen';
import LearnMoreScreen from '../screens/LearnMore/LearnMoreScreen';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  CreateAccount: undefined;
  Main: undefined;
  Cart: undefined;
  LearnMore: {
    tipId?: string;
    tipTitle?: string;
    tipContent?: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen 
        name="Cart" 
        component={CartScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="LearnMore" 
        component={LearnMoreScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

