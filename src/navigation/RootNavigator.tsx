import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import AuthRoutes from './Authroutes';
import AppRoutes from './Approutes';

const Stack = createNativeStackNavigator<RootStackParamList>();
const token = true;
const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* {!token ? ( */}
        <Stack.Screen name="Auth" component={AuthRoutes} />
      {/* ) : ( */}
        <Stack.Screen name="App" component={AppRoutes} />
      {/* )} */}
    </Stack.Navigator>
  );
};

export default RootNavigator;
