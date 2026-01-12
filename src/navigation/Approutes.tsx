import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './types';
import * as Screens from './screens';

const Stack = createNativeStackNavigator<AppStackParamList>();

// export type AppStackParamList = {
//   PartnerDashBoard: undefined;
  
// };

const AppRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}  >    
      <Stack.Screen name="PartnerDashBoard" component={Screens.PartnerDashBoard} />
    </Stack.Navigator>
  );
};

export default AppRoutes;
