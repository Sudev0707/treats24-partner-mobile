import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';
import * as Screens from './screens';
const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='PartnerSignIn'>
      <Stack.Screen name="PartnerSignIn" component={Screens.PartnerSignIn} />
      <Stack.Screen name="PartnerSignUp" component={Screens.PartnerSignUp} />
      <Stack.Screen name="BankSelection" component={Screens.BankSelection} />
    </Stack.Navigator>
  );
};

export default AuthRoutes;
