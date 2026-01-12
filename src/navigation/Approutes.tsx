import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './types';
import * as Screens from './screens';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="TabNavigator">

      <Stack.Screen name="Dashboard" component={Screens.PartnerDashBoard} />
       <Stack.Screen name="TabNavigator" component={Screens.TabNavigator} />
    </Stack.Navigator>
  );
};

export default AppRoutes;
