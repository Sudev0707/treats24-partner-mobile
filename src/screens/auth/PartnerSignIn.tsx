import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Alert, StatusBar } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { validateInput } from '../../utils/validation';
import { styles } from '../../styles/screens/PartnerSignInStyles';
import colors from '../../theme/colors';

type RootStackParamList = {
  PartnerSignIn: undefined;
  PartnerSignUp: undefined;
  Auth: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'PartnerSignIn'>;

const PartnerSignIn: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSignIn = () => {
    const emailValidation = validateInput(email, 'email');
    const passwordValidation = validateInput(password, 'password');

    if (!emailValidation.value) {
      setEmailError(emailValidation.error || 'Invalid email');
      return;
    }

    if (!passwordValidation.value) {
      setPasswordError(passwordValidation.error || 'Invalid password');
      return;
    }

    setEmailError(''); // Clear any previous errors
    setPasswordError('');

    // TODO: Implement sign in logic

    navigation.navigate('Auth'); // Navigate to main auth or dashboard
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <Text style={styles.title}>Partner Sign In</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={colors.textMuted}
        value={email}
        onChangeText={text => {
          setEmail(text);
          if (emailError) setEmailError('');
        }}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={colors.textMuted}
        value={password}
        onChangeText={text => {
          setPassword(text);
          if (passwordError) setPasswordError('');
        }}
        secureTextEntry
      />
      {passwordError ? (
        <Text style={styles.errorText}>{passwordError}</Text>
      ) : null}
      <TouchableOpacity style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('PartnerSignUp')}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PartnerSignIn;
