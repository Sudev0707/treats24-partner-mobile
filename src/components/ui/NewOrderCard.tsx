import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import NewOrderCardStyles from '../../styles/components/NewOrderCardStyles';

interface NewOrderCardProps {
  onPress: () => void;
  text: string;
  icon: string;
  style?: ViewStyle;
}

const NewOrderCard: React.FC<NewOrderCardProps> = ({
  onPress,
  text,
  icon,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[NewOrderCardStyles.container, style]}
    >
      <Text style={NewOrderCardStyles.text}>
        {text}
      </Text>
      <Text style={NewOrderCardStyles.icon}>
        {icon}
      </Text>
    </TouchableOpacity>
  );
};

export default NewOrderCard;
