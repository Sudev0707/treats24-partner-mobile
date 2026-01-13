import { StyleSheet } from 'react-native';
import colors from '../../theme/colors.ts';
import fonts from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    // backgroundColor: colors.brandPrimarySoft,
    // paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: colors.brandPrimary,
  },
  headerLeft: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 18,
    fontFamily: fonts.family.medium,
    color: colors.darkBlack,
  },
  locationText: {
    fontSize: fonts.size.sm,
    color: colors.darkBlack,
    fontFamily: fonts.family.regular,
    marginLeft:5
  },
  notificationButton: {
    position: 'relative',
  },
  notificationIcon: {
    width: 24,
    height: 24,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#ff0000',
    fontSize: 12,
    fontFamily: fonts.family.regular,
  },
  innerContainer: {
    // alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    // borderWidth: 1
  },
  detailSection: {
    backgroundColor: colors.background,
    borderRadius: 12,
    // padding: 20,
    marginBottom: 20,
    elevation: 2,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  innerDetailSection: {
    padding: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
    flexWrap: 'wrap',
  },
  detailLabel: {
    fontSize: fonts.size.md,
    color: colors.darkBlack,
    fontFamily: fonts.family.medium,
    flex: 1,
  },
  detailValue: {
    fontSize: fonts.size.md,
    color: colors.textSecondary,
    fontFamily: fonts.family.regular,
    flex: 2,
    textAlign: 'right',
  
  },
  reviewText: {
    backgroundColor: colors.brandPrimarySoft,
    padding: 6,
    color: colors.darkBlack,
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
  },
  statusSection: {
    backgroundColor: colors.brandPrimary,
    // borderRadius: 12,
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 20,

    // elevation: 2,
    // borderWidth: 1,
    // borderColor: colors.borderLight,
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
  },
  statusTitle: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.medium,
    color: colors.background,
    // marginBottom: 4,
  },
  statusText: {
    fontSize: fonts.size.md,
    color: colors.textDisabled,
    fontFamily: fonts.family.regular,
    // marginBottom: 15,
  },
  statusSwitchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusInnerView: {
    borderRadius: 10,
    padding: 9,
    backgroundColor: colors.brandPrimaryOpacity,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  openRestro: {
    backgroundColor:  '#23b54581',
    color: colors.textInverse,
    paddingHorizontal: 8,
    paddingTop: 5,
    borderRadius: 12,
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.medium,
    marginLeft: 10,
  },
  closeRestro: {
    backgroundColor: '#dc354692',
    color: colors.textInverse,
    paddingHorizontal: 8,
    paddingTop: 5,
    borderRadius: 12,
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.medium,
    marginLeft: 10,
  },
});
