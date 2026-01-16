import React from 'react';
import { View, StyleSheet } from 'react-native';

interface HeaderProps {
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  centerContent?: React.ReactNode;
  backgroundColor?: string;
}

const Header: React.FC<HeaderProps> = ({ leftContent, rightContent, centerContent, backgroundColor }) => {
  return (
    <View style={[styles.header, backgroundColor && { backgroundColor }]}>
      <View style={styles.leftContainer}>
        {leftContent}
      </View>
      <View style={styles.centerContainer}>
        {centerContent}
      </View>
      <View style={styles.rightContainer}>
        {rightContent}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    // borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
});

export default Header;
