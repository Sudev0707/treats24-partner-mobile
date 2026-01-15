import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface KebabMenuOption {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

interface KebabMenuProps {
  visible: boolean;
  options: KebabMenuOption[];
  position: { x: number; y: number; width: number; height: number };
  onClose: () => void;
}

const KebabMenu: React.FC<KebabMenuProps> = ({
  visible,
  options,
  position,
  onClose,
}) => {
  if (!visible) return null;

  const menuWidth = 120;
  const menuHeight = options.length * 40 + 10;

  // Calculate position to avoid going off-screen
  let menuX = position.x + position.width - menuWidth;
  let menuY = position.y + position.height;

  // Adjust if it goes off the right edge
  if (menuX + menuWidth > screenWidth) {
    menuX = screenWidth - menuWidth - 10;
  }

  // Adjust if it goes off the left edge
  if (menuX < 10) {
    menuX = 10;
  }

  // Adjust if it goes off the bottom edge
  if (menuY + menuHeight > screenHeight) {
    menuY = position.y - menuHeight;
  }

  return (
    <>
      {/* Backdrop */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      />
      {/* Menu */}
      <View style={[styles.menu, { left: menuX, top: menuY, width: menuWidth }]}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.option}
            onPress={() => {
              option.onPress();
              onClose();
            }}
          >
            <Text
              style={[
                styles.optionText,
                option.destructive && styles.destructiveText,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // backgroundColor: 'rgba(0, 0, 0, 0.1)',
    zIndex: 999,
  },
  menu: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 1000,
    paddingVertical: 5,
    
  },
  option: {
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  optionText: {
    fontSize: 14,
    fontFamily: fonts.family.regular,
    color: colors.textPrimary,
  },
  destructiveText: {
    color: colors.danger,
  },
});

export default KebabMenu;
