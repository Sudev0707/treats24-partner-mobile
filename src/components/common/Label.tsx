import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../theme/colors';

interface LabelProps {
  text: string;
  required?: boolean;
}

const Label: React.FC<LabelProps> = ({ text, required }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{text}</Text>
      {required && (
        <Icon name="star" size={8} color={colors.danger} style={styles.RequiredStar} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    alignSelf: 'flex-start',
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    color: colors.darkBlack,
    marginBottom: 0,
    fontFamily: 'Poppins-Regular',
  },
  RequiredStar: {
    marginLeft: 4,
    marginTop: -9,
  },
});

export default Label;
