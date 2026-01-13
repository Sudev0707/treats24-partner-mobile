import React from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';

interface CustomSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  trackColor: { false: string; true: string };
  thumbColor: string;
  style?: any;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  trackColor,
  thumbColor,
  style,
}) => {
  const trackHeight = 15;
  const trackWidth = 30;
  const thumbSize = trackHeight; // Thumb height matches track height

  const thumbPosition = value ? trackWidth - thumbSize - 2 : 2; // 2 for padding

  return (
    <TouchableOpacity activeOpacity={0.6}
      onPress={() => onValueChange(!value)}
      style={[
        {
          width: trackWidth,
          height: trackHeight,
          borderRadius: trackHeight / 1,
          backgroundColor: value ? trackColor.true : trackColor.false,
          justifyContent: 'center',
          //   padding: 2,
          marginRight: 8,
          paddingVertical: 4,
        },
        style,
      ]}
    >
      <View
        style={{
          width: thumbSize,
          height: thumbSize,
          borderRadius: thumbSize / 2,
          backgroundColor: thumbColor,
          transform: [{ translateX: thumbPosition }],
        }}
      />
    </TouchableOpacity>
  );
};

export default CustomSwitch;
