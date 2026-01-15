import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Switch,
  TouchableOpacity,
} from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

interface MenuItem {
  image: string;
  title: string;
  desc: string;
  price: string;
  prepTime: string;
  isVeg: boolean;
  isAvailable: boolean;
}

interface MenuItemRowProps {
  item: MenuItem;
  index: number;
  category: string;
  categoryIndex: number;
  handleItemToggle: (category: string, index: number, value: boolean) => void;
  handleItemMenu: (
    category: string,
    index: number,
    position: { x: number; y: number; width: number; height: number },
  ) => void;
  itemRefs: React.MutableRefObject<any[][]>;
  isLast: boolean;
}

const MenuItemRow: React.FC<MenuItemRowProps> = ({
  item,
  index,
  category,
  categoryIndex,
  handleItemToggle,
  handleItemMenu,
  itemRefs,
  isLast,
}) => {
  return (
    <View style={[styles.itemRow, isLast && styles.lastItem]}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <View style={styles.itemTitleRow}>
          <View
            style={[styles.dot, item.isVeg ? styles.vegDot : styles.nonVegDot]}
          />
          <Text style={styles.itemTitle}>{item.title}</Text>
        </View>
        <Text style={styles.itemDesc}>{item.desc}</Text>
        <Text style={styles.price}>
          ₹{item.price} ·{' '}
          <Text style={styles.duration}> {item.prepTime} min</Text>
        </Text>
      </View>
      <View style={styles.itemRight}>
        <Switch
          value={item.isAvailable}
          onValueChange={value => handleItemToggle(category, index, value)}
          trackColor={{
            false: '#E5E5E5',
            true: colors.brandPrimary,
          }}
          thumbColor="#fff"
        />
        <TouchableOpacity
          ref={ref => {
            if (ref) itemRefs.current[categoryIndex][index] = ref;
          }}
          onPress={() => {
            const ref = itemRefs.current[categoryIndex][index];
            if (ref) {
              ref.measure(
                (
                  x: number,
                  y: number,
                  width: number,
                  height: number,
                  pageX: number,
                  pageY: number,
                ) => {
                  handleItemMenu(category, index, {
                    x: pageX,
                    y: pageY,
                    width,
                    height,
                  });
                },
              );
            }
          }}
        >
          <Text style={styles.more}> ⋮ </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 0.7,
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
    borderWidth: 0.8,
    borderColor: colors.borderLight,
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
    fontFamily: fonts.family.regular,
  },
  itemDesc: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
    fontFamily: fonts.family.regular,
  },
  price: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.regular,
    marginTop: 4,
  },
  duration: {
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.regular,
    color: colors.textSecondary,
  },
  itemRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  more: {
    fontSize: fonts.size.lg,
    color: '#888',
    marginTop: 6,
     fontFamily: fonts.family.semibold,
  },
});

export default MenuItemRow;
