import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../styles/screens/PartnerSignUpStyles';
import type {
  AuthStackParamList,
  RootStackParamList,
} from '../../navigation/types';
import {
  validateInput,
  validateRestaurantName,
  validateAddress,
  validateCity,
  validatePinCode,
  validateContactNumber,
} from '../../utils/validation';
import colors from '../../theme/colors';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  saveStep1Data,
  saveStep2Data,
  saveAllData,
} from '../../store/slices/partnerSlice';
import Icon from 'react-native-vector-icons/Ionicons';
import Label from '../../components/common/Label';

type Props = NativeStackScreenProps<AuthStackParamList, 'PartnerSignUp'>;

const PartnerSignUp: React.FC<Props> = ({ navigation, route }) => {
  const dispatch = useAppDispatch();
  const partnerData = useAppSelector(state => state.partner);


  const [name, setName] = useState('');
  const [addressOne, setAddressOne] = useState('');
  const [addressTwo, setAddressTwo] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [businessLicense, setBusinessLicense] = useState('');
  const [taxId, setTaxId] = useState('');
  const [bankName, setBankName] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountNo, setAccountNo] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [hasFssaiLicense, setHasFssaiLicense] = useState<boolean | null>(null);
  const [hasGST, setHasGST] = useState<boolean | null>(null);
  const [fssaiLicenseNumber, setFssaiLicenseNumber] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  // Error states
  const [nameError, setNameError] = useState('');
  const [addressOneError, setAddressOneError] = useState('');
  const [addressTwoError, setAddressTwoError] = useState('');
  const [cityError, setCityError] = useState('');
  const [districtError, setDistrictError] = useState('');
  const [pinCodeError, setPinCodeError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [contactError, setContactError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [businessLicenseError, setBusinessLicenseError] = useState('');
  const [fssaiLicenseNumberError, setFssaiLicenseNumberError] = useState('');
  const [bankNameError, setBankNameError] = useState('');
  const [ifscCodeError, setIfscCodeError] = useState('');
  const [accountNoError, setAccountNoError] = useState('');
  const [accountHolderError, setAccountHolderError] = useState('');
  const [panNumberError, setPanNumberError] = useState('');

  useEffect(() => {
    if (route.params?.selectedBank) {
      setBankName(route.params.selectedBank);
      setCurrentStep(2);
    }
  }, [route.params?.selectedBank]);

  useEffect(() => {
    if (currentStep === 1) {
      setName(partnerData.name || '');
      setAddressOne(partnerData.addressOne || '');
      setAddressTwo(partnerData.addressTwo || '');
      setCity(partnerData.city || '');
      setDistrict(partnerData.district || '');
      setPinCode(partnerData.pinCode || '');
      setEmail(partnerData.email || '');
      setContact(partnerData.contact || '');
      setPassword(partnerData.password || '');
      setConfirmPassword(partnerData.confirmPassword || '');
    }
  }, [currentStep, partnerData]);

  // Validation functions
  const validateName = (value: string) => {
    const result = validateRestaurantName(value);
    setNameError(result.error || '');
    return result.value;
  };
  const validateAddressOne = (value: string) => {
    const result = validateAddress(value);
    setAddressOneError(result.error || '');
    return result.value;
  };

  const validateAddressTwo = (value: string) => {
    const result = validateAddress(value);
    setAddressTwoError(result.error || '');
    return result.value;
  };

  const validateCityInput = (value: string) => {
    const result = validateCity(value);
    setCityError(result.error || '');
    return result.value;
  };

  const validateDistrict = (value: string) => {
    const result = validateInput(value, 'text');
    setDistrictError(result.error || '');
    return result.value;
  };

  const validatePinCodeInput = (value: string) => {
    const result = validatePinCode(value);
    setPinCodeError(result.error || '');
    return result.value;
  };

  const validateEmail = (value: string) => {
    const result = validateInput(value, 'email');
    setEmailError(result.error || '');
    return result.value;
  };

  const validateContact = (value: string) => {
    const result = validateContactNumber(value);
    setContactError(result.error || '');
    return result.value;
  };

  const validatePassword = (value: string) => {
    const result = validateInput(value, 'password');
    setPasswordError(result.error || '');
    return result.value;
  };

  const validateConfirmPassword = (value: string) => {
    if (!value) {
      setConfirmPasswordError('Confirm password is required');
      return false;
    }
    if (value !== password) {
      setConfirmPasswordError('Passwords do not match');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const validateBusinessLicense = (value: string) => {
    const result = validateInput(value, 'text');
    setBusinessLicenseError(result.error || '');
    return result.value;
  };

  const validateFssaiLicenseNumber = (value: string) => {
    const result = validateInput(value, 'text');
    setFssaiLicenseNumberError(result.error || '');
    return result.value;
  };

  const validateBankName = (value: string) => {
    if (!value.trim()) {
      setBankNameError('Bank name is required');
      return false;
    }
    setBankNameError('');
    return true;
  };

  const validateIfscCode = (value: string) => {
    const result = validateInput(value, 'text');
    setIfscCodeError(result.error || '');
    return result.value;
  };

  const validateAccountNo = (value: string) => {
    const result = validateInput(value, 'number');
    setAccountNoError(result.error || '');
    return result.value;
  };

  const validateAccountHolder = (value: string) => {
    const result = validateInput(value, 'text');
    setAccountHolderError(result.error || '');
    return result.value;
  };

  const validatePanNumber = (value: string) => {
    const result = validateInput(value, 'text');
    setPanNumberError(result.error || '');
    return result.value;
  };

  const isAllValid = useMemo(() => {
    return (
      validateRestaurantName(name).value &&
      validateAddress(addressOne).value &&
      // validateAddress(addressTwo).value &&
      validateCity(city).value &&
      validateInput(district, 'text').value &&
      validatePinCode(pinCode).value &&
      validateInput(email, 'email').value &&
      validateContactNumber(contact).value &&
      validateInput(password, 'password').value &&
      (confirmPassword && confirmPassword === password) &&
      isChecked
    );
  }, [name, addressOne, city, district, pinCode, email, contact, password, confirmPassword, isChecked]);

  const isStep2Valid = useMemo(() => {
    let valid = true;
    if (hasGST === true) {
      valid = valid && validateBusinessLicense(businessLicense);
    }
    if (hasFssaiLicense === true) {
      // valid = valid && validateFssaiLicenseNumber(fssaiLicenseNumber);
    }
    if (hasGST || hasFssaiLicense) {
      valid = valid && validatePanNumber(panNumber);
    }
    valid = valid && validateBankName(bankName);
    valid = valid && validateIfscCode(ifscCode);
    // valid = valid && validateAccountNo(accountNo);
    // valid = valid && validateAccountHolder(accountHolder);
    return valid;
  }, [hasGST, businessLicense, hasFssaiLicense, fssaiLicenseNumber, panNumber, bankName, ifscCode, accountNo, accountHolder]);

  const handleNext = () => {
    if (!isAllValid) {
      return;
    }

    // Save step 1 data to Redux
    dispatch(
      saveStep1Data({
        name,
        addressOne,
        addressTwo,
        city,
        district,
        pinCode,
        email,
        contact,
        password,
        confirmPassword,
      }),
    );
    setCurrentStep(2);
  };

  // console.log(
  //   'saveStep1Data: ',
  //   name,
  //   addressOne,
  //   addressTwo,
  //   city,
  //   district,
  //   pinCode,
  //   email,
  //   contact,
  //   password,
  //   confirmPassword,
  // );

  //   ===
  const handleSignUp = () => {
    const isBusinessLicenseValid = validateBusinessLicense(businessLicense);
    const isBankNameValid = validateBankName(bankName);
    const isIfscCodeValid = validateIfscCode(ifscCode);
    // const isAccountNoValid = validateAccountNo(accountNo);
    // const isAccountHolderValid = validateAccountHolder(accountHolder);

    if (hasGST === true) {
      const isBusinessLicenseValidGST =
        validateBusinessLicense(businessLicense);
      if (!isBusinessLicenseValidGST) {
        return;
      }
    }

    if (hasFssaiLicense === true) {
      const isFssaiLicenseNumberValid =
        validateFssaiLicenseNumber(fssaiLicenseNumber);
      if (!isFssaiLicenseNumberValid) {
        // Alert.alert('Error', 'Please correct the errors in the form');
        return;
      }
    }

    if (
      !isBusinessLicenseValid ||
      !isBankNameValid ||
      !isIfscCodeValid
      // !isAccountNoValid ||
      // !isAccountHolderValid
    ) {
      return;
    }

    // Save step 2 data to Redux
    dispatch(
      saveStep2Data({
        businessLicense,
        hasFssaiLicense,
        fssaiLicenseNumber,
        bankName,
        ifscCode,
        accountNo,
        accountHolder,
      }),
    );

    // Save all data to Redux
    dispatch(
      saveAllData({
        name,
        addressOne,
        addressTwo,
        city,
        district,
        pinCode,
        email,
        contact,
        password,
        confirmPassword,
        businessLicense,
        hasFssaiLicense,
        fssaiLicenseNumber,
        hasGST: null,
        panNumber,
        bankName,
        ifscCode,
        accountNo,
        accountHolder,
      }),
    );

    // TODO: Implement sign up logic
    // Alert.alert('Success', 'Sign up successful');

    // TODO: Implement sign up logic
    // Alert.alert('Success', 'Sign up successful');
    const rootNavigation = navigation.getParent();
    if (rootNavigation) {
      rootNavigation.navigate('App', {
        screen: 'PartnerDashBoard',
      });
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            currentStep === 1 ? navigation.goBack() : setCurrentStep(1)
          }
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView
          contentContainerStyle={[
            styles.scrollContainer,
            { backgroundColor: colors.bgOffWhiteSecondary },
          ]}
        >
          <View style={styles.innerContainer}>
            {/* <Text style={styles.title}>Partner Sign Up</Text> */}
            {currentStep === 1 ? (
              <>
                <Label text="Restaurant name" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'name' && styles.inputFocused,
                  ]}
                  placeholder="Restaurant Name"
                  placeholderTextColor="#999"
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setFocusedInput('name')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateName(name);
                  }}
                  autoCapitalize="words"
                />
                {nameError ? (
                  <Text style={styles.errorText}>{nameError}</Text>
                ) : null}

                <Label text="Address one" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'addressOne' && styles.inputFocused,
                  ]}
                  placeholder="Address Line 1"
                  placeholderTextColor="#999"
                  value={addressOne}
                  onChangeText={setAddressOne}
                  onFocus={() => setFocusedInput('addressOne')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateAddressOne(addressOne);
                  }}
                  autoCapitalize="words"
                />
                {addressOneError ? (
                  <Text style={styles.errorText}>{addressOneError}</Text>
                ) : null}

                <Label text="Address two" />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'addressTwo' && styles.inputFocused,
                  ]}
                  placeholder="Address Line 2"
                  placeholderTextColor="#999"
                  value={addressTwo}
                  onChangeText={setAddressTwo}
                  onFocus={() => setFocusedInput('addressTwo')}
                  onBlur={() => {
                    setFocusedInput(null);
                    // validateAddressTwo(addressTwo);
                  }}
                  autoCapitalize="words"
                />
                {addressTwoError ? (
                  <Text style={styles.errorText}>{addressTwoError}</Text>
                ) : null}
                <Label text="City" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'city' && styles.inputFocused,
                  ]}
                  placeholder="City"
                  placeholderTextColor="#999"
                  value={city}
                  onChangeText={setCity}
                  onFocus={() => setFocusedInput('city')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateCityInput(city);
                  }}
                  autoCapitalize="words"
                />
                {cityError ? (
                  <Text style={styles.errorText}>{cityError}</Text>
                ) : null}
                <Label text="District" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'district' && styles.inputFocused,
                  ]}
                  placeholder="District"
                  placeholderTextColor="#999"
                  value={district}
                  onChangeText={setDistrict}
                  onFocus={() => setFocusedInput('district')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateDistrict(district);
                  }}
                  autoCapitalize="words"
                />
                {districtError ? (
                  <Text style={styles.errorText}>{districtError}</Text>
                ) : null}

                <Label text="Pin Code" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'pinCode' && styles.inputFocused,
                  ]}
                  placeholder="Pin Code"
                  placeholderTextColor="#999"
                  value={pinCode}
                  onChangeText={setPinCode}
                  onFocus={() => setFocusedInput('pinCode')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validatePinCodeInput(pinCode);
                  }}
                  keyboardType="numeric"
                />
                {pinCodeError ? (
                  <Text style={styles.errorText}>{pinCodeError}</Text>
                ) : null}
                <Label text="Email" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'email' && styles.inputFocused,
                  ]}
                  placeholder="Email"
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateEmail(email);
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {emailError ? (
                  <Text style={styles.errorText}>{emailError}</Text>
                ) : null}
                <Label text="Contact" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'contact' && styles.inputFocused,
                  ]}
                  placeholder="Contact Number"
                  placeholderTextColor="#999"
                  value={contact}
                  onChangeText={setContact}
                  onFocus={() => setFocusedInput('contact')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateContact(contact);
                  }}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
                {contactError ? (
                  <Text style={styles.errorText}>{contactError}</Text>
                ) : null}
                <Label text="Password" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'password' && styles.inputFocused,
                  ]}
                  placeholder="Password"
                  placeholderTextColor="#999"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validatePassword(password);
                  }}
                  secureTextEntry
                />
                {passwordError ? (
                  <Text style={styles.errorText}>{passwordError}</Text>
                ) : null}
                <Label text="Confirm Password" required={true} />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'confirmPassword' && styles.inputFocused,
                  ]}
                  placeholder="Confirm Password"
                  placeholderTextColor="#999"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onFocus={() => setFocusedInput('confirmPassword')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateConfirmPassword(confirmPassword);
                  }}
                  secureTextEntry
                />
                {confirmPasswordError ? (
                  <Text style={styles.errorText}>{confirmPasswordError}</Text>
                ) : null}

                {/*  */}
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setIsChecked(!isChecked)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      isChecked && styles.checkboxChecked,
                    ]}
                  >
                    {isChecked && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.checkboxText}>
                      Ensure all the info are correct
                    </Text>
                  </View>
                </TouchableOpacity>
                <Text style={styles.errorText}>{confirmPasswordError}</Text>


                {/*  */}
                <View style={styles.buttonContainer}>
                  <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, !isAllValid && styles.buttonDisabled]}
                    onPress={handleNext}
                    disabled={!isAllValid}
                  >
                    <Text style={styles.buttonText}>Next</Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <View style={styles.fssaiContainer}>
                  <Label text="GST" required={true} />
                  <View style={styles.fssaiButtons}>
                    <TouchableOpacity
                      style={[
                        styles.fssaiButton,
                        hasGST === true && styles.fssaiButtonSelected,
                      ]}
                      onPress={() => setHasGST(true)}
                    >
                      <Text style={[styles.fssaiButtonText,hasGST === true && styles.fssaiButtonTextSelected]}> Yes </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.fssaiButton,
                        hasGST === false && styles.fssaiButtonSelected,
                      ]}
                      onPress={() => setHasGST(false)}
                    >
                      <Text
                        style={[
                          styles.fssaiButtonText,
                          hasGST === false && styles.fssaiButtonTextSelected,
                        ]}
                      >
                        No
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {hasGST === true && (
                    <>
                      <Label text="GST Number" />
                      <TextInput
                        style={[
                          styles.input,
                          focusedInput === 'businessLicense' &&
                            styles.inputFocused,
                        ]}
                        placeholder="GST Number"
                        placeholderTextColor="#999"
                        value={businessLicense}
                        onChangeText={setBusinessLicense}
                        onFocus={() => setFocusedInput('businessLicense')}
                        onBlur={() => {
                          setFocusedInput(null);
                          // validateBusinessLicense(businessLicense);
                        }}
                        autoCapitalize="none"
                      />
                      {businessLicenseError ? (
                        <Text style={styles.errorText}>
                          {businessLicenseError}
                        </Text>
                      ) : null}
                    </>
                  )}
                </View>

                <View style={styles.fssaiContainer}>
                  <Label text="FSSAI License" required={false} />
                  <View style={styles.fssaiButtons}>
                    <TouchableOpacity
                      style={[
                        styles.fssaiButton,
                        hasFssaiLicense === true && styles.fssaiButtonSelected,
                      ]}
                      onPress={() => setHasFssaiLicense(true)}
                    >
                    <Text style={[styles.fssaiButtonText,hasFssaiLicense === true && styles.fssaiButtonTextSelected]}> Yes </Text>

                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.fssaiButton,
                        hasFssaiLicense === false && styles.fssaiButtonSelected,
                      ]}
                      onPress={() => setHasFssaiLicense(false)}
                    >
                   
                       <Text
                        style={[
                          styles.fssaiButtonText,
                          hasFssaiLicense === false && styles.fssaiButtonTextSelected,
                        ]}
                      >
                        No
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {hasFssaiLicense === true && (
                    <>
                      <Label text="FSSAI License Number" />
                      <TextInput
                        style={[
                          styles.input,
                          focusedInput === 'fssaiLicenseNumber' &&
                            styles.inputFocused,
                        ]}
                        placeholder="FSSAI License Number"
                        placeholderTextColor="#999"
                        value={fssaiLicenseNumber}
                        onChangeText={setFssaiLicenseNumber}
                        onFocus={() => setFocusedInput('fssaiLicenseNumber')}
                        onBlur={() => {
                          setFocusedInput(null);
                          // validateFssaiLicenseNumber(fssaiLicenseNumber);
                        }}
                        autoCapitalize="none"
                      />
                      {fssaiLicenseNumberError ? (
                        <Text style={styles.errorText}>
                          {fssaiLicenseNumberError}
                        </Text>
                      ) : null}
                    </>
                  )}
                </View>

                {/* link */}
                {/* link */}
                {hasGST !== hasFssaiLicense && (
                  <TouchableOpacity style={styles.link}>
                    <Text style={styles.linkText}>
                      Click here Terms & Conditions
                    </Text>
                  </TouchableOpacity>
                )}

                {(hasGST || hasFssaiLicense) && (
                  <>
                    <Label text="PAN Number" required={true} />
                    <TextInput
                      style={[
                        styles.input,
                        focusedInput === 'panNumber' && styles.inputFocused,
                      ]}
                      placeholder="PAN Number"
                      placeholderTextColor="#999"
                      value={panNumber}
                      onChangeText={setPanNumber}
                      onFocus={() => setFocusedInput('panNumber')}
                      onBlur={() => {
                        setFocusedInput(null);
                        validatePanNumber(panNumber);
                      }}
                      autoCapitalize="characters"
                      maxLength={10}
                    />

                    {panNumberError ? (
                      <Text style={styles.errorText}>{panNumberError}</Text>
                    ) : null}
                  </>
                )}

                {/* banking info */}
                <Label text="Bank Name" />
                <TouchableOpacity
                  style={styles.bankSelectionInput}
                  onPress={() => navigation.navigate('BankSelection')}
                >
                  <Text
                    style={
                      bankName
                        ? styles.bankSelectionText
                        : styles.bankSelectionTextPlaceholder
                    }
                  >
                    {bankName || 'Select Bank'}
                  </Text>
                </TouchableOpacity>
                {bankNameError ? (
                  <Text style={styles.errorText}>{bankNameError}</Text>
                ) : null}

                {/*  */}

                <Label text="IFSC Code" />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'IFSC_Code' && styles.inputFocused,
                  ]}
                  placeholder="IFSC Code"
                  placeholderTextColor="#999"
                  value={ifscCode}
                  onChangeText={setIfscCode}
                  onFocus={() => setFocusedInput('IFSC_Code')}
                  onBlur={() => {
                    setFocusedInput(null);
                    validateIfscCode(ifscCode);
                  }}
                  autoCapitalize="characters"
                />
                {ifscCodeError ? (
                  <Text style={styles.errorText}>{ifscCodeError}</Text>
                ) : null}

                {/*  */}
                <Label text="Account no." />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'accountNo' && styles.inputFocused,
                  ]}
                  placeholder="Account Number"
                  placeholderTextColor="#999"
                  value={accountNo}
                  onChangeText={setAccountNo}
                  onFocus={() => setFocusedInput('accountNo')}
                  onBlur={() => {
                    setFocusedInput(null);
                    // validateAccountNo(accountNo);
                  }}
                  keyboardType="numeric"
                />
                {accountNoError ? (
                  <Text style={styles.errorText}>{accountNoError}</Text>
                ) : null}

                {/*  */}
                <Label text="Account Holder" />
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'accountHolder' && styles.inputFocused,
                  ]}
                  placeholder="Account Holder Name"
                  placeholderTextColor="#999"
                  value={accountHolder}
                  onChangeText={setAccountHolder}
                  onFocus={() => setFocusedInput('accountHolder')}
                  onBlur={() => {
                    setFocusedInput(null);
                    // validateAccountHolder(accountHolder);
                  }}
                  autoCapitalize="words"
                />
                {accountHolderError ? (
                  <Text style={styles.errorText}>{accountHolderError}</Text>
                ) : null}

                {/*  */}
                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => setCurrentStep(1)}
                  >
                    <Text style={styles.buttonText}>Prev</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, !isStep2Valid && styles.buttonDisabled]}
                    onPress={handleSignUp}
                    disabled={!isStep2Valid}
                  >
                    <Text style={styles.buttonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
            {/* <TouchableOpacity>
            <Text style={styles.link}>Already have an account? Sign In</Text>
          </TouchableOpacity> */}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PartnerSignUp;
