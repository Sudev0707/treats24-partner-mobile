export type OrderStatus =
  | 'Pending'
  | 'New Order'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  orderId: string;
  status: OrderStatus;
  customerName: string;
  details: string;
  total: string;
  time: string;
}
