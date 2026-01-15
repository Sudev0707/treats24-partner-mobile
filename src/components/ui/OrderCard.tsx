import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/components/OrderCardStyles';
import colors from '../../theme/colors';

/* ---------- Types ---------- */
type OrderStatus =
  | 'Pending'
  | 'New Order'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

interface OrderCardProps {
  orderId: string;
  status: OrderStatus;
  customerName: string;
  details: string;
  total: string;
  time: string;
  onPress: () => void;
}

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

const getStatusStyle = (status: OrderStatus) =>
  STATUS_STYLES[status] 

/* ---------- Component ---------- */
const OrderCard: React.FC<OrderCardProps> = ({
  orderId,
  status,
  customerName,
  details,
  total,
  time,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.leftSection}>
        <View style={styles.orderRow}>
          <Text style={styles.orderId}>{orderId}</Text>
          <Text style={[styles.status, getStatusStyle(status)]}>
            {status}
          </Text>
        </View>

        <Text style={styles.customerName}>{customerName}</Text>
        <Text style={styles.details}>{details}</Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.total}>{total}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default OrderCard;
