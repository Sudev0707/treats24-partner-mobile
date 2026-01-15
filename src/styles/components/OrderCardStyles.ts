import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

export const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    padding: 9,
    backgroundColor: colors.background,
    elevation: 1,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSection: {
    // flex: 1,
    // borderWidth: 0.5,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  orderId: {
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
  },
  status: {
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.sm,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginStart:10
  },
  customerName: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  details: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
  total: {
    fontFamily: fonts.family.bold,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
  },
  time: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
});
