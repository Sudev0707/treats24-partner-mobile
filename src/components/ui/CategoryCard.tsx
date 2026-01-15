import React from 'react';
import { View, Text, StyleSheet, Image, Switch } from 'react-native';
import colors from '../../theme/colors';

interface MenuItem {
  image: string;
  title: string;
  desc: string;
  price: string;
  prepTime: string;
  isVeg: boolean;
  isAvailable: boolean;
}

interface CategoryCardProps {
  categoryName: string;
  itemCount: number;
  items: MenuItem[];
  onItemToggle?: (index: number, value: boolean) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  categoryName,
  itemCount,
  items,
  onItemToggle,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>
          {categoryName} <Text style={styles.count}>({itemCount})</Text>
        </Text>
        <Text style={styles.more}>⋮</Text>
      </View>

      {items.map((item, index) => (
        <View key={index} style={[styles.itemRow, index === items.length - 1 && styles.lastItem]}>
          <Image source={{ uri: item.image }} style={styles.itemImage} />

          <View style={styles.itemInfo}>
            <View style={styles.itemTitleRow}>
              <View style={[styles.dot, item.isVeg ? styles.vegDot : styles.nonVegDot]} />
              <Text style={styles.itemTitle}>{item.title}</Text>
            </View>
            <Text style={styles.itemDesc}>{item.desc}</Text>
            <Text style={styles.price}>₹{item.price} · {item.prepTime} min</Text>
          </View>

          <View style={styles.itemRight}>
            <Switch
              value={item.isAvailable}
              onValueChange={(value) => onItemToggle?.(index, value)}
              trackColor={{ false: '#E5E5E5', true: colors.brandPrimary }}
              thumbColor="#fff"
            />
            <Text style={styles.more}>⋮</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    borderWidth:0.5,
    borderColor:colors.borderLight,
    elevation:1
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  count: {
    color: '#8A8A8A',
    fontWeight: '500',
  },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
    borderWidth:0.8,
    borderColor:colors.borderLight
  },
  itemInfo: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  vegDot: {
    backgroundColor: 'green',
  },
  nonVegDot: {
    backgroundColor: 'red',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemDesc: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  price: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  itemRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  more: {
    fontSize: 18,
    color: '#888',
    marginTop: 6,
  },
});

export default CategoryCard;
