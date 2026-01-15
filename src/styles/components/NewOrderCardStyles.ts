import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

const NewOrderCardStyles = StyleSheet.create({
  container: {
    borderRadius: 15,
    backgroundColor: colors.brandPrimary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 25,
  },
  text: {
    color: colors.textInverse,
    fontFamily: fonts.family.medium,
  },
  icon: {
    color: colors.textInverse,
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.lg,
  },
});

export default NewOrderCardStyles;
