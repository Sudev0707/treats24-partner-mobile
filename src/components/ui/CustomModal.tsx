import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal as RNModal,
} from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';

interface CustomModalProps {
  visible: boolean;
  onRequestClose: () => void;
  title: string;
  children: React.ReactNode;
  onCancel: () => void;
  onSave: () => void;
  cancelText?: string;
  saveText?: string;
}

const CustomModal: React.FC<CustomModalProps> = ({
  visible,
  onRequestClose,
  title,
  children,
  onCancel,
  onSave,
  cancelText = 'Cancel',
  saveText = 'Save',
}) => {
  return (
    <RNModal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onRequestClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{title}</Text>
          {children}
          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelBtnText}>{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
              <Text style={styles.saveBtnText}>{saveText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </RNModal>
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
});

export default CustomModal;
