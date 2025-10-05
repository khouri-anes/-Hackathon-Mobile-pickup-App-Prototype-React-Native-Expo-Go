import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';

import HomeScreen from './HomeScreen';
import PickupScreen from './PickupScreen';
import RewardsScreen from './RewardsScreen';
import ProfileScreen from './ProfileScreen';
import DriverDashboard from './DriverDashboard';
import ProfileScreend from './ProfileScreend';
import homescreenv from './homescreenv';
import profilevendeur from './profilevendeur';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  // read the role param we passed from Signup
  const { params } = useRoute();
  const role = params?.role ?? 'Consommateur';

  // decide which tabs to show
  // both Consommateur & Vendeur get Home/Rewards/Profile
  // Chauffeur gets Home/Pickup/Profile
  
if (role === 'Chauffeur') {
  tabs = [
    { name: 'Home',    component: DriverDashboard, icon: 'home' },
    { name: 'Pickup',  component: PickupScreen,    icon: 'list' },
    { name: 'Profile', component: ProfileScreend,  icon: 'person' },
  ];
} else if (role === 'Vendeur') {
  tabs = [
    { name: 'Home',    component: homescreenv, icon: 'home' },
    { name: 'Rewards', component: RewardsScreen, icon: 'gift' },
    { name: 'Profile', component: profilevendeur,    icon: 'person' },
  ];
} else if (role === 'Consommateur') {
  tabs = [
    { name: 'Home',    component: HomeScreen,    icon: 'home' },
    { name: 'Rewards', component: RewardsScreen, icon: 'gift' },
    { name: 'Profile', component: ProfileScreen, icon: 'person' },
  ];
}
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          const { icon } = tabs.find(t => t.name === route.name) || {};
          return icon ? <Ionicons name={icon} size={size} color={color} /> : null;
        },
        tabBarActiveTintColor: '#2a9d8f',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      {tabs.map(t => (
        <Tab.Screen
          key={t.name}
          name={t.name}
          component={t.component}
        />
      ))}
    </Tab.Navigator>
  );
}
