import { axiosClient } from "./axiosClient";
import { ApiResponse, DeliverySlotMap, Order, DeliverySlot, PaymentMethod, Address } from "../types";

export async function fetchDeliverySlots() {
  const { data } = await axiosClient.get<ApiResponse<{ slots: DeliverySlotMap }>>(
    "/orders/delivery-slots"
  );
  return data.data.slots;
}

export interface CreateOrderPayload {
  items: { productId: string; quantity: number }[];
  deliverySlot: DeliverySlot;
  paymentMethod: PaymentMethod;
  deliveryAddress?: Address;
}

export async function createOrder(payload: CreateOrderPayload) {
  const { data } = await axiosClient.post<ApiResponse<{ order: Order }>>("/orders", payload);
  return data.data.order;
}

export async function fetchMyOrders() {
  const { data } = await axiosClient.get<ApiResponse<{ orders: Order[] }>>("/orders");
  return data.data.orders;
}

export async function fetchOrderById(id: string) {
  const { data } = await axiosClient.get<ApiResponse<{ order: Order }>>(`/orders/${id}`);
  return data.data.order;
}
