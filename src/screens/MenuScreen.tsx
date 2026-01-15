import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
import Header from '../components/common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import Label from '../components/common/Label';
import CustomModal from '../components/ui/CustomModal';
import AddItemModal from '../components/ui/AddItemModal';
import CategoryCard from '../components/ui/CategoryCard';
import KebabMenu from '../components/ui/KebabMenu';
import MenuItemRow from '../components/ui/MenuItemRow';

interface MenuItem {
  image: string;
  title: string;
  desc: string;
  price: string;
  prepTime: string;
  isVeg: boolean;
  isAvailable: boolean;
}

interface KebabMenuOption {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

type MenuData = Record<string, MenuItem[]>;

const MenuScreen: React.FC = () => {
  const navigation = useNavigation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [isItemModalVisible, setIsItemModalVisible] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemPrepTime, setItemPrepTime] = useState('');
  const [categories, setCategories] = useState([
    'Starters',
    'Main Course',
    'Breads',
    'Rice & Biryani',
    'Beverages',
  ]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCategoryDropdownVisible, setIsCategoryDropdownVisible] =
    useState(false);
  const [foodType, setFoodType] = useState('veg');
  const [foodImage, setFoodImage] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['Starters']),
  );
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<{
    category: string;
    index: number;
  } | null>(null);
  const [kebabMenuVisible, setKebabMenuVisible] = useState(false);
  const [kebabOptions, setKebabOptions] = useState<KebabMenuOption[]>([]);
  const [kebabPosition, setKebabPosition] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const categoryRefs = useRef<any[]>([]);
  const itemRefs = useRef<any[][]>([]);
  const [menuData, setMenuData] = useState<MenuData>({
    Starters: [
      {
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Paneer Tikka',
        desc: 'Cottage cheese marinated ...',
        price: '280',
        prepTime: '15',
        isVeg: true,
        isAvailable: true,
      },
      {
        image: 'https://rachnacooks.com/wp-content/uploads/2024/09/chickenmalaitikkafeat.jpg',
        title: 'Chicken Malai Tikka',
        desc: 'Creamy chicken tikka ...',
        price: '320',
        prepTime: '20',
        isVeg: false,
        isAvailable: true,
      },
    ],
    'Main Course': [
      {
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
        title: 'Butter Chicken',
        desc: 'Rich and creamy chicken curry',
        price: '350',
        prepTime: '25',
        isVeg: false,
        isAvailable: true,
      },
      {
        image: 'https://images.unsplash.com/photo-1701579231378-3726490a407b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Paneer Butter Masala',
        desc: 'Paneer in tomato gravy',
        price: '300',
        prepTime: '20',
        isVeg: true,
        isAvailable: true,
      },
    ],
    Breads: [
      {
        image: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Naan',
        desc: 'Soft Indian bread',
        price: '40',
        prepTime: '10',
        isVeg: true,
        isAvailable: true,
      },
      {
        image: 'https://masalaandchai.com/wp-content/uploads/2025/01/Indian-Roti.jpg',
        title: 'Roti',
        desc: 'Whole wheat flatbread',
        price: '30',
        prepTime: '8',
        isVeg: true,
        isAvailable: true,
      },
    ],
    'Rice & Biryani': [
      {
        image: 'https://www.cubesnjuliennes.com/wp-content/uploads/2020/01/Chicken-Biryani.jpg',
        title: 'Chicken Biryani',
        desc: 'Aromatic rice dish with chicken',
        price: '250',
        prepTime: '30',
        isVeg: false,
        isAvailable: true,
      },
      {
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0',
        title: 'Veg Biryani',
        desc: 'Mixed vegetable biryani',
        price: '200',
        prepTime: '25',
        isVeg: true,
        isAvailable: true,
      },
    ],
    Beverages: [
      {
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e',
        title: 'Masala Chai',
        desc: 'Spiced tea',
        price: '50',
        prepTime: '5',
        isVeg: true,
        isAvailable: true,
      },
      {
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307',
        title: 'Lassi',
        desc: 'Yogurt drink',
        price: '80',
        prepTime: '5',
        isVeg: true,
        isAvailable: true,
      },
    ],
  });

  const selectImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 200,
        maxWidth: 200,
        quality: 0.8,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorMessage) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else if (response.assets && response.assets[0]) {
          setFoodImage(response.assets[0].uri || null);
        }
      },
    );
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const handleItemToggle = (
    category: string,
    index: number,
    value: boolean,
  ) => {
    setMenuData(prev => ({
      ...prev,
      [category]: (prev as MenuData)[category].map((item, i) =>
        i === index ? { ...item, isAvailable: value } : item,
      ),
    }));
  };

  const handleCategoryMenu = (
    category: string,
    position: { x: number; y: number; width: number; height: number },
  ) => {
    setKebabOptions([
      {
        label: 'Edit',
        onPress: () => {
          setEditingCategory(category);
          setCategoryName(category);
          setIsModalVisible(true);
        },
      },
      {
        label: 'Delete',
        onPress: () => {
          Alert.alert(
            'Delete Category',
            `Are you sure you want to delete "${category}" and all its items?`,
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                  setCategories(prev => prev.filter(c => c !== category));
                  setMenuData(prev => {
                    const newData = { ...prev };
                    delete newData[category];
                    return newData;
                  });
                  setExpandedCategories(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(category);
                    return newSet;
                  });
                },
              },
            ],
          );
        },
        destructive: true,
      },
    ]);
    setKebabPosition(position);
    setKebabMenuVisible(true);
  };

  const handleItemMenu = (
    category: string,
    index: number,
    position: { x: number; y: number; width: number; height: number },
  ) => {
    const item = menuData[category][index];
    setKebabOptions([
      {
        label: 'Edit',
        onPress: () => {
          setEditingItem({ category, index });
          setItemName(item.title);
          setItemDescription(item.desc);
          setItemPrice(item.price);
          setItemPrepTime(item.prepTime);
          setSelectedCategory(category);
          setFoodType(item.isVeg ? 'veg' : 'non-veg');
          setFoodImage(item.image);
          setIsItemModalVisible(true);
        },
      },
      {
        label: 'Delete',
        onPress: () => {
          setMenuData(prev => ({
            ...prev,
            [category]: prev[category].filter((_, i) => i !== index),
          }));
        },
        destructive: true,
      },
    ]);
    setKebabPosition(position);
    setKebabMenuVisible(true);
  };

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
        translucent={false}
      />

      {/* 🔥 Android StatusBar Spacer */}
      {Platform.OS === 'android' && <View style={styles.statusBarSpacer} />}

      <SafeAreaView
        style={styles.container}
        edges={Platform.OS === 'ios' ? ['top', 'bottom'] : ['bottom']}
      >
        <Header
          leftContent={
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../assets/icons/iconsback.png')}
                style={styles.backIcon}
              />
            </TouchableOpacity>
          }
          centerContent={<Text style={styles.headerTitle}>Menus</Text>}
        />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 🔘 Top Buttons */}
          <View style={styles.actionRow}>
            <View>
              <Text style={styles.Menu}>Menu</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={styles.outlineBtn}
                onPress={() => setIsModalVisible(true)}
              >
                <Text style={styles.outlineBtnText}>＋ Category</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.filledBtn}
                onPress={() => setIsItemModalVisible(true)}
              >
                <Text style={styles.filledBtnText}>＋ Item</Text>
              </TouchableOpacity>
            </View>
          </View>
          {/*  */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                placeholder="Search menu items..."
                placeholderTextColor="#8A8A8A"
                style={styles.searchInput}
              />
            </View>
          </View>

          <View style={styles.innerContainer}>
            {categories.map((category, categoryIndex) => {
              const items = menuData[category] || [];
              const isExpanded = expandedCategories.has(category);
              itemRefs.current[categoryIndex] = [];
              return (
                <View key={category} style={styles.categoryAccordian}>
                  <View style={styles.categoryHeader}>
                    <TouchableOpacity
                      activeOpacity={0.6}
                      style={styles.categoryHeaderTouchable}
                      onPress={() => toggleCategory(category)}
                    >
                      <Text style={styles.cardTitle}>
                        {category}{' '}
                        <Text style={styles.count}>({items.length})</Text>
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      ref={ref => {
                        if (ref) categoryRefs.current[categoryIndex] = ref;
                      }}
                      onPress={() => {
                        const ref = categoryRefs.current[categoryIndex];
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
                              handleCategoryMenu(category, {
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
                  {isExpanded && (
                    <View style={styles.categoryContent}>
                      {items.map((item, index) => (
                        <MenuItemRow
                          key={index}
                          item={item}
                          index={index}
                          category={category}
                          categoryIndex={categoryIndex}
                          handleItemToggle={handleItemToggle}
                          handleItemMenu={handleItemMenu}
                          itemRefs={itemRefs}
                          isLast={index === items.length - 1}
                        />
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>

      <CustomModal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        title={editingCategory ? 'Edit Category' : 'Add New Category'}
        onCancel={() => {
          setIsModalVisible(false);
          setCategoryName('');
          setEditingCategory(null);
        }}
        onSave={() => {
          if (categoryName.trim()) {
            if (editingCategory) {
              // Edit existing category
              setCategories(prev =>
                prev.map(cat =>
                  cat === editingCategory ? categoryName.trim() : cat,
                ),
              );
              setMenuData(prev => {
                const newData = { ...prev };
                if (editingCategory !== categoryName.trim()) {
                  newData[categoryName.trim()] = newData[editingCategory];
                  delete newData[editingCategory];
                }
                return newData;
              });
              setExpandedCategories(prev => {
                const newSet = new Set(prev);
                if (editingCategory !== categoryName.trim()) {
                  newSet.delete(editingCategory);
                  newSet.add(categoryName.trim());
                }
                return newSet;
              });
            } else {
              // Add new category
              setCategories(prev => [...prev, categoryName.trim()]);
            }
          }
          setIsModalVisible(false);
          setCategoryName('');
          setEditingCategory(null);
        }}
        cancelText="Cancel"
        saveText={editingCategory ? 'Save Changes' : 'Add Category'}
      >
        <View>
          <Label text="Category Name" />
          <TextInput
            style={styles.modalInput}
            placeholder="e.g., Desserts"
            placeholderTextColor={'#999'}
            value={categoryName}
            onChangeText={setCategoryName}
          />
        </View>
      </CustomModal>

      <AddItemModal
        visible={isItemModalVisible}
        onRequestClose={() => setIsItemModalVisible(false)}
        itemName={itemName}
        setItemName={setItemName}
        itemDescription={itemDescription}
        setItemDescription={setItemDescription}
        itemPrice={itemPrice}
        setItemPrice={setItemPrice}
        itemPrepTime={itemPrepTime}
        setItemPrepTime={setItemPrepTime}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isCategoryDropdownVisible={isCategoryDropdownVisible}
        setIsCategoryDropdownVisible={setIsCategoryDropdownVisible}
        foodType={foodType}
        setFoodType={setFoodType}
        foodImage={foodImage}
        selectImage={selectImage}
        onCancel={() => {
          setIsItemModalVisible(false);
          setItemName('');
          setItemDescription('');
          setItemPrice('');
          setItemPrepTime('');
          setFoodImage(null);
          setSelectedCategory('');
          setFoodType('veg');
          setEditingItem(null);
        }}
        onSave={() => {
          if (editingItem) {
            // Edit existing item
            setMenuData(prev => ({
              ...prev,
              [editingItem.category]: prev[editingItem.category].map(
                (item, i) =>
                  i === editingItem.index
                    ? {
                        image: foodImage || item.image,
                        title: itemName,
                        desc: itemDescription,
                        price: itemPrice,
                        prepTime: itemPrepTime,
                        isVeg: foodType === 'veg',
                        isAvailable: item.isAvailable,
                      }
                    : item,
              ),
            }));
          } else {
            // Add new item
            if (selectedCategory && itemName.trim()) {
              setMenuData(prev => ({
                ...prev,
                [selectedCategory]: [
                  ...prev[selectedCategory],
                  {
                    image: foodImage || 'https://via.placeholder.com/60',
                    title: itemName,
                    desc: itemDescription,
                    price: itemPrice,
                    prepTime: itemPrepTime,
                    isVeg: foodType === 'veg',
                    isAvailable: true,
                  },
                ],
              }));
            }
          }
          setIsItemModalVisible(false);
          setItemName('');
          setItemDescription('');
          setItemPrice('');
          setItemPrepTime('');
          setFoodImage(null);
          setSelectedCategory('');
          setFoodType('veg');
          setEditingItem(null);
        }}
      />

      <KebabMenu
        visible={kebabMenuVisible}
        options={kebabOptions}
        position={kebabPosition}
        onClose={() => setKebabMenuVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statusBarSpacer: {
    height: StatusBar.currentHeight, // ✅ KEY LINE
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bgOffWhiteSecondary,
  },

  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  scrollContent: {
    paddingBottom: 40,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: 14,
    padding: 16,
    backgroundColor: colors.background,
  },
  Menu: {
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.lg,
  },
  innerContainer: {
    paddingHorizontal: 16,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: colors.brandPrimary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  outlineBtnText: {
    color: colors.brandPrimary,
    fontWeight: '600',
  },
  filledBtn: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginStart: 9,
  },
  filledBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: colors.background,
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 5,
    marginBottom: 16,
    borderWidth: 0.9,
    borderColor: colors.borderLight,
    paddingBottom: 9,
    // marginHorizontal: 16,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },

  cardTitle: {
    fontSize: fonts.size.md,
    fontFamily: fonts.family.medium,
  },
  count: {
    color: '#8A8A8A',
    fontFamily: fonts.family.regular,
  },
  more: {
    fontSize: 18,
    color: '#888',
    marginTop: 6,
  },
  collapsedCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  categoryAccordian: {
    marginBottom: 10,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: colors.borderLight,
    elevation: 1,
  },
  categoryHeader: {
    backgroundColor: '#f9f9f9',
    // borderRadius: 14,
    padding: 16,
    // marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colors.borderLight,
    elevation: 1,
  },
  categoryHeaderTouchable: {
    flex: 1,
  },
  categoryContent: {
    backgroundColor: '#fff',
    // borderRadius: 14,
    padding: 12,
    // marginBottom: 16,
    // borderWidth: 0.5,
    borderColor: colors.borderLight,
    // elevation: 1,
  },

});

export default MenuScreen;
