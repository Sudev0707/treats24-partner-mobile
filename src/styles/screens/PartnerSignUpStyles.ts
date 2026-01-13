import { StyleSheet } from 'react-native';
import colors from '../../theme/colors.ts';
import fonts from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: colors.background,
    backgroundColor: colors.bgOffWhiteSecondary,
  },
  scrollContainer: {
    flexGrow: 1,
    // backgroundColor: colors.brandPrimarySoft,
    paddingTop: 20,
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
  innerContainer: {
    // alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    // borderWidth: 1
  },

  backButton: {
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: colors.brandPrimary,
    fontSize: fonts.size.md,
    fontFamily: fonts.family.medium,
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
    marginBottom: 10,
    color: colors.darkBlack,
    fontFamily: fonts.family.regular,
    borderWidth: 0.7,
    borderColor: colors.borderLight,
  },
  inputFocused: {
    borderColor: colors.brandPrimary,
  },
  button: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
    marginHorizontal: 10,
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  signInLink: {
    color: '#F97316',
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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.brandPrimary,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: colors.brandPrimary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkboxText: {
    color: colors.darkBlack,
    fontSize: fonts.size.md,
    fontFamily: fonts.family.regular,
  },
  fssaiContainer: {
    marginBottom: 10,
  },
  fssaiButtons: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  fssaiButton: {
    // backgroundColor: colors.brandPrimary,
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.brandPrimary,
  },
  fssaiButtonSelected: {
    backgroundColor: colors.brandPrimary,
  },
  fssaiButtonText: {
    color: colors.brandPrimary,
    fontSize: fonts.size.md,
    fontFamily: fonts.family.regular,
  },
  fssaiButtonTextSelected: {
    color: '#FFFFFF',
  },
  link: {
    marginBottom: 10,
  },
  linkText: {
    color: colors.brandPrimary,
    fontSize: fonts.size.md,
    textDecorationLine: 'underline',
    fontFamily: fonts.family.regular,
  },
  bankSelectionInput: {
    width: '100%',
    height: 50,
    backgroundColor: colors.bgInput,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: colors.darkBlack,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bankSelectionText: {
    color: colors.darkBlack,
    fontFamily: fonts.family.regular,
  },
  bankSelectionTextPlaceholder: {
    color: '#999',
    fontFamily: fonts.family.regular,
  },
  errorText: {
    // color: '#ff0000',
    color: colors.danger,
    fontSize: fonts.size.sm,
    marginTop: 0,
    marginBottom: 10,
    fontFamily: fonts.family.regular,
  },
  subtitle: {
    fontSize: 18,
    color: colors.darkBlack,
    marginBottom: 30,
    textAlign: 'center',
    fontFamily: fonts.family.regular,
  },
});
