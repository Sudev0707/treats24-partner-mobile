import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import colors from '../../theme/colors';

interface CategoryItem {
  label: string;
  count: number;
}

interface OrderCategoriesChipProps {
  categories: string[];
  onCategorySelect?: (category: string) => void;
}

const OrderCategoriesChip: React.FC<OrderCategoriesChipProps> = ({
  categories,
  onCategorySelect,
}) => {
  const categoryItems: CategoryItem[] = categories.map(label => ({ label, count: 0 }));
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSelect = (category: string) => {
    setSelectedCategory(category);
    onCategorySelect?.(category);
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {categoryItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.chip,
              selectedCategory === item.label && styles.selectedChip,
            ]}
            onPress={() => handleSelect(item.label)}
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === item.label && styles.selectedChipText,
              ]}
            >
              {item.label.charAt(0).toUpperCase() + item.label.slice(1)} ({item.count})
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor:colors.background
  },
  scrollContainer: {
    paddingHorizontal: 16,
  },
  chip: {
    backgroundColor: colors.bgOffWhiteSecondary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  selectedChip: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  chipText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  selectedChipText: {
    color: '#fff',
  },
});

export default OrderCategoriesChip;
