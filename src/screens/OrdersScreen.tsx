import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import OrderCategoriesChip from '../components/ui/OrderCategoriesChip';

const OrdersScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
        translucent={false}
      />

      {/* 🔥 Android StatusBar Spacer */}
      {Platform.OS === 'android' && (
        <View style={styles.statusBarSpacer} />
      )}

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
          centerContent={<Text style={styles.headerTitle}>Orders</Text>}
        />

        <OrderCategoriesChip
          categories={['all', 'new', 'accepted', 'preparing', 'ready']}
          onCategorySelect={(category: string) => {
            // Handle category selection logic here
            console.log('Selected category:', category);
          }}
        />

      </SafeAreaView>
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
});

export default OrdersScreen;
