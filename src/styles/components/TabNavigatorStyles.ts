import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

export const tabNavigatorStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.borderLight,
    borderTopWidth: 1,
    height: 65,
    paddingBottom: 5,
    paddingTop: 5,
  },
  tabBarLabel: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
  },
});

export const tabNavigatorOptions = {
  tabBarActiveTintColor: colors.brandPrimary,
  tabBarInactiveTintColor: colors.textSecondary,
  tabBarStyle: tabNavigatorStyles.tabBar,
  tabBarLabelStyle: tabNavigatorStyles.tabBarLabel,
  tabBarShowLabel: true,
};
