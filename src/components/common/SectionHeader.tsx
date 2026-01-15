import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import fonts from '../../theme/fonts';
import colors from '../../theme/colors';

interface SectionHeaderProps {
  title: string;
  onViewAll: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, onViewAll }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onViewAll}>
        <Text style={styles.viewAllText}>View All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.medium,
    color: '#333',
  },
  viewAllText: {
    fontSize: fonts.size.lg,
    color: colors.brandPrimary,
    fontFamily: fonts.family.regular,

    textDecorationLine: 'underline',
  },
});

export default SectionHeader;
