// Mirrors backend/src/types/index.ts so the two stay in sync even though
// they live in separate repos communicating only over REST.

export type UserRole = "owner" | "staff" | "admin";
export type DeliverySlot = "1hr" | "2hr" | "5hr";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
export type PaymentMethod = "COD" | "UPI" | "CARD";
export type PaymentStatus = "unpaid" | "paid" | "refunded";

export interface DeliverySlotConfig {
  label: string;
  etaHours: number;
  flatFee: number;
}

export type DeliverySlotMap = Record<DeliverySlot, DeliverySlotConfig>;

export interface Address {
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Shop {
  id: string;
  name: string;
  category: string;
  phone: string;
  address: Address;
  gstNumber?: string;
  isVerified: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
}

export interface Supplier {
  _id: string;
  name: string;
  rating: number;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  sku: string;
  category: Category;
  supplier: Supplier;
  price: number;
  unit: string;
  stock: number;
  imageUrl: string;
  isActive: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product: string;
  name: string;
  unit: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  items: OrderItem[];
  itemsSubtotal: number;
  deliverySlot: DeliverySlot;
  deliveryCharge: number;
  totalAmount: number;
  deliveryAddress: Address;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  statusHistory: { status: OrderStatus; at: string }[];
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface Paginated<T> {
  products: T[];
  pagination: { page: number; limit: number; total: number; pages: number };
}
