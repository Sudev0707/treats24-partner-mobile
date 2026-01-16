import { StyleSheet, StatusBar } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#33cd57',
  },
  statusBarSpacer: {
    height: StatusBar.currentHeight,
    backgroundColor: '#33cd57',
  },
  container: {
    flex: 1,
    backgroundColor: colors.bgOffWhiteSecondary,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
    tintColor: colors.background,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: fonts.family.medium,
    color: colors.background,
  },
  tab: {
    backgroundColor: '#bdfdcc5c',
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  selectedTab: {
    backgroundColor: colors.background,
    borderColor: colors.brandPrimary,
  },
  tabText: {
    fontSize: fonts.size.md,
    color: colors.background,
    fontFamily: fonts.family.medium,
    textAlign: 'center',
  },
  selectedTabText: {
    color: '#33cd57',
  },
  totalEarningsLabel: {
    fontSize: fonts.size.md,
    fontFamily: fonts.family.medium,
    color: colors.background,
  },
  totalEarningsValue: {
    fontSize: fonts.size.xxl,
    fontFamily: fonts.family.bold,
    color: colors.background,
  },
  tabContainer: {
    paddingHorizontal: 8,
    backgroundColor: '#33cd57',
    paddingVertical: 8,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#33cd57',
  },
  earningsContainer: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  //
  scrollContainer: {
    paddingTop: 20,
    paddingHorizontal: 16,
  },
});
