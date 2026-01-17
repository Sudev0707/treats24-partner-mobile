import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import OrderCategoriesChip, {
  CategoryItem,
} from '../components/ui/OrderCategoriesChip';
import dummyOrders from '../data/dummyOrders';
import fonts from '../theme/fonts';
import { Order } from '../types/order';

const OrdersScreen: React.FC = () => {
  const navigation = useNavigation();

  const [orders, setOrders] = useState<Order[]>(dummyOrders);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  type OrderStatus =
    | 'Pending'
    | 'New Order'
    | 'Preparing'
    | 'Ready'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';

  /* ---------- Status Styles ---------- */
  const STATUS_STYLES: Record<
    OrderStatus,
    { backgroundColor: string; color: string }
  > = {
    Pending: {
      backgroundColor: '#FEF3C7',
      color: '#92400E',
    },
    'New Order': {
      backgroundColor: '#DBEAFE',
      color: '#1E40AF',
    },
    Preparing: {
      backgroundColor: '#fff1cc',
      color: '#d8a50c',
    },
    Ready: {
      backgroundColor: '#D1FAE5',
      color: '#065F46',
    },
    'Out for Delivery': {
      backgroundColor: '#E0E7FF',
      color: '#3730A3',
    },
    Delivered: {
      backgroundColor: '#DCFCE7',
      color: '#166534',
    },
    Cancelled: {
      backgroundColor: '#FEE2E2',
      color: '#991B1B',
    },
  };

  const getStatusStyle = (status: OrderStatus) => STATUS_STYLES[status];

  const categoryItems: CategoryItem[] = [
    { label: 'all', count: orders.length },
    {
      label: 'new',
      count: orders.filter(order => order.status === 'New Order').length,
    },
    {
      label: 'accepted',
      count: orders.filter(order => order.status === 'Preparing').length,
    },
    {
      label: 'preparing',
      count: orders.filter(order => order.status === 'Preparing').length,
    },
    {
      label: 'ready',
      count: orders.filter(order => order.status === 'Ready').length,
    },
  ];

  const filteredOrders =
    selectedCategory === 'all'
      ? orders
      : selectedCategory === 'new'
      ? orders.filter(order => order.status === 'New Order')
      : selectedCategory === 'accepted'
      ? orders.filter(order => order.status === 'Preparing')
      : selectedCategory === 'preparing'
      ? orders.filter(order => order.status === 'Preparing')
      : selectedCategory === 'ready'
      ? orders.filter(order => order.status === 'Ready')
      : orders;

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.orderId === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
        translucent={false}
      />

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
          centerContent={<Text style={styles.headerTitle}>Orders</Text>}
        />

        <OrderCategoriesChip
          categoryItems={categoryItems}
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {filteredOrders.map(item => (
            <View style={styles.orderContainer}>
              <View style={styles.orderCard}>
                <View style={styles.leftSection}>
                  <View style={styles.orderRow}>
                    <Text style={styles.orderId}>{item.orderId}</Text>
                    <Text style={[styles.status, getStatusStyle(item.status)]}>
                      {item.status}
                    </Text>
                  
                  </View>

                  <Text style={styles.customerName}>{item.customerName}</Text>
                  <Text style={styles.details}>{item.details}</Text>
                </View>

                <View style={styles.rightSection}>
                  <Text style={styles.total}>{item.total}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
              </View>
              {item.status === 'New Order' && (
                <View style={styles.actionRow}>
                  <TouchableOpacity activeOpacity={0.7}
                    style={styles.rejectBtn}
                    onPress={() => updateOrderStatus(item.orderId, 'Cancelled')}
                  >
                    <Text style={styles.rejectText}>✕ Reject</Text>
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.7}
                    style={styles.acceptBtn}
                    onPress={() => updateOrderStatus(item.orderId, 'Preparing')}
                  >
                    <Text style={styles.acceptText}>✓ Accept Order</Text>
                  </TouchableOpacity>
                </View>
              )}

              {item.status === 'Preparing' && (
                <TouchableOpacity activeOpacity={0.7}
                  style={styles.markBtn}
                  onPress={() => updateOrderStatus(item.orderId, 'Ready')}
                >
                  <Text style={styles.orangeText}>✓ Mark Ready</Text>
                </TouchableOpacity>
              )}

              {item.status === 'Ready' && (
                <TouchableOpacity activeOpacity={0.7}
                  style={styles.markBtn}
                  onPress={() =>
                    updateOrderStatus(item.orderId, 'Out for Delivery')
                  }
                >
                  <Text style={styles.orangeText}>✓ Waiting for Pickup</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </ScrollView>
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
    height: StatusBar.currentHeight,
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

  //
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 80,
  },
  orderContainer: {
    borderRadius: 15,
    padding: 9,
    backgroundColor: colors.background,
    elevation: 1,
    marginBottom: 10,
  },
  orderCard: {
    // borderRadius: 15,
    // padding: 9,
    // backgroundColor: colors.background,
    // elevation: 1,
    // marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSection: {
    // flex: 1,
    // borderWidth: 0.5,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  orderId: {
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
  },
  status: {
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.sm,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginStart: 10,
  },
  customerName: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  details: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
  total: {
    fontFamily: fonts.family.bold,
    fontSize: fonts.size.md,
    color: colors.textPrimary,
  },
  time: {
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
  //
  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
  },

  rejectBtn: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    width: '48%',
    alignItems: 'center',
  },

  rejectText: {
    color: '#FF4D4F',
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.sm,
  },

  acceptBtn: {
    backgroundColor: '#1ca14d',
    borderRadius: 10,
    paddingVertical: 10,
    width: '48%',
    alignItems: 'center',
  },

  acceptText: {
    color: '#fff',
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.sm,
  },

  markBtn: {
    marginTop: 16,
    backgroundColor: colors.brandPrimary,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },

  orangeText: {
    color: '#fff',
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.sm,
  },
});

export default OrdersScreen;
