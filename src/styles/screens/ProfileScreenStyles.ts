import { StyleSheet, StatusBar } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statusBarSpacer: {
    height: StatusBar.currentHeight,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bgOffWhiteSecondary,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: fonts.family.medium,
  },
  //
  scrollContainer: {
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom:40
  },
  imageContainer: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
  },
  imageBackground: {
    height: 200,
    justifyContent: 'flex-end',
    borderRadius: 15,
    overflow: 'hidden',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 15,
  },
  restaurantName: {
    fontSize: 20,
    fontFamily: fonts.family.bold,
    color: colors.textInverse,
  },
  editButton: {
    padding: 8,
    backgroundColor: colors.background,
    flexDirection: 'row',
    borderRadius: 10,
  },
  editIcon: {
    width: 24,
    height: 24,
  },
  editBtnText: {
    fontSize: fonts.size.md,
    fontFamily: fonts.family.medium,
    marginStart: 5,
  },
  // =====
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    fontFamily: fonts.family.medium,
    color: '#6B7280',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFE4E6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F97316',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  role: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  contactText: {
    marginLeft: 9,
    fontSize: 13,
    color: '#374151',
  },

  //
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  titleee: {
    fontFamily: fonts.family.semibold,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    // marginLeft: 68,
    marginVertical: 12,
  },
});
