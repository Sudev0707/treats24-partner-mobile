import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppTabParamList } from './types';
import * as Screens from './screens';
import { tabNavigatorOptions } from '../styles/components/TabNavigatorStyles';

const Tab = createBottomTabNavigator<AppTabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, ...tabNavigatorOptions }} >
      <Tab.Screen
        name="Home"
        component={Screens.PartnerDashBoard}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
       <Tab.Screen
        name="Orders"
          component={Screens.OrdersScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="clipboard-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Menu"
        component={Screens.MenuScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="menu" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={Screens.EarningScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Screens.ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
