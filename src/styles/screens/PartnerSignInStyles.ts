import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.brandPrimary,
    marginBottom: 40,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: colors.bgInput,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: colors.darkBlack,
    fontFamily: fonts.family.regular,
  },
  button: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  link: {
    color: colors.brandPrimary,
    fontSize: 16,
    marginTop: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    color: colors.darkBlack,
    marginBottom: 5,
    fontFamily: fonts.family.regular,
  },
  errorText: {
    color: '#EF4444',
    fontSize: fonts.size.sm,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: fonts.family.regular,
  },
});
