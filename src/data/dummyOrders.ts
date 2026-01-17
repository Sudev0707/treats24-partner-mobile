

import { Order } from '../types/order';

const dummyOrders: Order[] = [
  {
    orderId: 'ORD-2026-001',
    status: 'New Order',
    customerName: 'Rahul Sharma',
    details: '3 items • ONLINE',
    total: '₹540',
    time: '03:30 PM',
  },
  {
    orderId: 'ORD-2026-002',
    status: 'Preparing',
    customerName: 'Ananya Verma',
    details: '2 items • COD',
    total: '₹320',
    time: '03:45 PM',
  },
  {
    orderId: 'ORD-2026-003',
    status: 'Ready',
    customerName: 'Amit Patel',
    details: '5 items • ONLINE',
    total: '₹860',
    time: '04:05 PM',
  },
  {
    orderId: 'ORD-2026-004',
    status: 'Delivered',
    customerName: 'Priya Singh',
    details: '4 items • COD',
    total: '₹650',
    time: '04:20 PM',
  },
  {
    orderId: 'ORD-2026-005',
    status: 'New Order',
    customerName: 'Vikram Kumar',
    details: '1 item • ONLINE',
    total: '₹150',
    time: '04:35 PM',
  },
];

export default dummyOrders;

