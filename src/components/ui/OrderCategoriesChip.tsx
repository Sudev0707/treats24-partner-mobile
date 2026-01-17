import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

interface CategoryItem {
  label: string;
  count: number;
}

interface OrderCategoriesChipProps {
  categoryItems: CategoryItem[];
  onCategorySelect?: (category: string) => void;
  selectedCategory: string;
}

const OrderCategoriesChip: React.FC<OrderCategoriesChipProps> = ({
  categoryItems,
  onCategorySelect,
  selectedCategory,
}) => {
  const handleSelect = (category: string) => {
    onCategorySelect?.(category);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {categoryItems.map(item => (
          <TouchableOpacity activeOpacity={0.7}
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
              {item.label.charAt(0).toUpperCase() + item.label.slice(1)}
             
            </Text>
             <View style={styles.itemCountContainer}>
                <Text style={styles.itemCount}>{item.count}</Text>
              </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: colors.background,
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
    flexDirection:'row'
  },
  selectedChip: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  chipText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.family.medium,
    flexDirection:'row'
  },
  selectedChipText: {
    color: '#fff',
  },
  itemCountContainer: {
    borderRadius: 50,
    width: 22,
    height:22,
    paddingHorizontal: 5,
    // borderWidth:0.7,
     backgroundColor: colors.brandPrimarySoft,
     marginLeft:5,
     alignItems:'center',
     justifyContent:'center'
  },
  itemCount: {
    color: colors.brandPrimary,
    fontFamily:fonts.family.medium,
    fontSize:fonts.size.sm,
    padding:2
   
  },
});

export default OrderCategoriesChip;
export type { CategoryItem };
