import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import Label from '../common/Label';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

interface AddItemModalProps {
  visible: boolean;
  onRequestClose: () => void;
  itemName: string;
  setItemName: (value: string) => void;
  itemDescription: string;
  setItemDescription: (value: string) => void;
  itemPrice: string;
  setItemPrice: (value: string) => void;
  itemPrepTime: string;
  setItemPrepTime: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  isCategoryDropdownVisible: boolean;
  setIsCategoryDropdownVisible: (value: boolean) => void;
  foodType: string;
  setFoodType: (value: string) => void;
  foodImage: string | null;
  selectImage: () => void;
  onCancel: () => void;
  onSave: () => void;
}

const AddItemModal: React.FC<AddItemModalProps> = ({
  visible,
  onRequestClose,
  itemName,
  setItemName,
  itemDescription,
  setItemDescription,
  itemPrice,
  setItemPrice,
  itemPrepTime,
  setItemPrepTime,
  categories,
  selectedCategory,
  setSelectedCategory,
  isCategoryDropdownVisible,
  setIsCategoryDropdownVisible,
  foodType,
  setFoodType,
  foodImage,
  selectImage,
  onCancel,
  onSave,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onRequestClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Add New Item</Text>

          <View style={{ position: 'relative' }}>
            <Label text="Category" />
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setIsCategoryDropdownVisible(!isCategoryDropdownVisible)
              }
            >
              <Text style={styles.dropdownText}>
                {selectedCategory || 'Select a category'}
              </Text>
              <Text style={styles.dropdownArrow}>
                {isCategoryDropdownVisible ? '▲' : '▼'}
              </Text>
            </TouchableOpacity>
            {isCategoryDropdownVisible && (
              <ScrollView
                style={styles.dropdownList}
                showsVerticalScrollIndicator={false}
              >
                {categories.map((category, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedCategory(category);
                      setIsCategoryDropdownVisible(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{category}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>

          <View>
            <Label text="Item Name" />
            <TextInput
              style={styles.modalInput}
              placeholder="e.g., Paneer Tikka"
              placeholderTextColor={'#999'}
              value={itemName}
              onChangeText={setItemName}
            />
          </View>

          <View>
            <Label text="Description" />
            <TextInput
              style={styles.modalInput}
              placeholder="e.g., Cottage cheese marinated..."
              placeholderTextColor={'#999'}
              value={itemDescription}
              onChangeText={setItemDescription}
              multiline
            />
          </View>

          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ flex: 1, marginRight: 10 }}>
              <Label text="Price" />
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., 280"
                placeholderTextColor={'#999'}
                value={itemPrice}
                onChangeText={setItemPrice}
                keyboardType="numeric"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Label text="Prep Time (min)" />
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., 15"
                placeholderTextColor={'#999'}
                value={itemPrepTime}
                onChangeText={setItemPrepTime}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View>
            <Label text="FoodType" />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 15,
              }}
            >
              <View style={{ flex: 1, marginRight: 10 }}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.radioOption,
                    foodType === 'veg' && styles.vegSelectedBackground,
                  ]}
                  onPress={() => setFoodType('veg')}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      foodType === 'veg' && styles.vegSelected,
                    ]}
                  >
                    {foodType === 'veg' && (
                      <View style={styles.innerCircleVeg} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Veg</Text>
                </TouchableOpacity>
              </View>
              <View style={{ flex: 1 }}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.radioOption,
                    foodType === 'non-veg' && styles.nonVegSelectedBackground,
                  ]}
                  onPress={() => setFoodType('non-veg')}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      foodType === 'non-veg' && styles.nonVegSelected,
                    ]}
                  >
                    {foodType === 'non-veg' && (
                      <View style={styles.innerCircleNonVeg} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Non-Veg</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          {/* food image */}
          <View>
            <Label text="Food Image" />
            <TouchableOpacity
              style={styles.imagePicker}
              onPress={selectImage}
            >
              {foodImage ? (
                <Image source={{ uri: foodImage }} style={styles.selectedImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>Tap to select image</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onCancel}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={onSave}
            >
              <Text style={styles.saveBtnText}>Add Item</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    width: '90%',
  },
  modalTitle: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.medium,
    marginBottom: 20,
    textAlign: 'center',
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
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelBtn: {
    backgroundColor: colors.background,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
    borderWidth: 0.9,
    borderColor: colors.brandPrimary,
  },
  cancelBtnText: {
    color: colors.brandPrimary,
    fontFamily: fonts.family.regular,
  },
  saveBtn: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontFamily: fonts.family.regular,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownArrow: {
    fontSize: 16,
    color: '#888',
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: 5,
    backgroundColor: '#fff',
    maxHeight: 160,
    overflow: 'hidden',
    zIndex: 1000,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderLight,
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    padding: 9,
    borderWidth: 0.9,
    borderRadius: 10,
    borderColor: colors.borderLight,
    width: '100%',
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.borderLight,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vegSelected: {
    borderColor: 'green',
    backgroundColor: 'green',
  },
  nonVegSelected: {
    borderColor: 'red',
    backgroundColor: 'red',
  },
  vegSelectedBackground: {
    backgroundColor: 'rgba(0, 255, 0, 0.1)',
    borderWidth: 0.9,
    borderColor: 'rgba(4, 148, 4, 0.61)',
  },
  nonVegSelectedBackground: {
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderWidth: 0.9,
    borderColor: 'rgba(167, 6, 6, 0.63)',
  },
  radioText: {
    fontSize: 16,
    color: '#333',
  },
  innerCircleVeg: {
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(4, 148, 4, 0.61)',
    borderWidth: 2,
    borderColor: colors.background,
  },
  innerCircleNonVeg: {
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(167, 6, 6, 0.63)',
    borderWidth: 2,
    borderColor: colors.background,
  },
  imagePicker: {
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    backgroundColor: '#fff',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  imagePlaceholderText: {
    color: '#8A8A8A',
    fontSize: 16,
  },
});

export default AddItemModal;
