import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

interface ProfileRowProps {
  iconName: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

const ProfileRow: React.FC<ProfileRowProps> = ({
  iconName,
  title,
  subtitle,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.iconWrapper}>
        <Icon name={iconName} size={20} color="#6B7280" />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.titleee}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      <Icon name="keyboard-arrow-right" size={18} color="#9CA3AF" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    // alignItems: 'flex-start',
    alignItems:'center',
    // marginBottom: 16,
  },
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
});

export default ProfileRow;
