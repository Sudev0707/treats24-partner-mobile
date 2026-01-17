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
import OrderCategoriesChip from '../components/ui/OrderCategoriesChip';
import dummyOrders from '../data/dummyOrders';
import fonts from '../theme/fonts';

const OrdersScreen: React.FC = () => {
  const navigation = useNavigation();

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
          centerContent={<Text style={styles.headerTitle}>Orders</Text>}
        />

        <OrderCategoriesChip
          categories={['all', 'new', 'accepted', 'preparing', 'ready']}
          onCategorySelect={(category: string) => {
            // Handle category selection logic here
            console.log('Selected category:', category);
          }}
        />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {dummyOrders.map(item => (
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
                  <TouchableOpacity style={styles.rejectBtn} onPress={() => ''}>
                    <Text style={styles.rejectText}>✕ Reject</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.acceptBtn} onPress={() => ''}>
                    <Text style={styles.acceptText}>✓ Accept Order</Text>
                  </TouchableOpacity>
                </View>
              )}

              {item.status === 'Preparing' && (
                <TouchableOpacity style={styles.orangeBtn} onPress={() => ''}>
                  <Text style={styles.orangeText}>✓ Mark Ready</Text>
                </TouchableOpacity>
              )}

              {item.status === 'Ready' && (
                <TouchableOpacity style={styles.orangeBtn} onPress={() => ''}>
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
    borderColor: '#FF4D4F',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '48%',
    alignItems: 'center',
  },

  rejectText: {
    color: '#FF4D4F',
    fontWeight: '600',
  },

  acceptBtn: {
    backgroundColor: '#22C55E',
    borderRadius: 10,
    paddingVertical: 12,
    width: '48%',
    alignItems: 'center',
  },

  acceptText: {
    color: '#fff',
    fontWeight: '600',
  },

  orangeBtn: {
    marginTop: 16,
    backgroundColor: '#FF7A18',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },

  orangeText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export default OrdersScreen;
