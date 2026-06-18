import { axiosClient } from "./axiosClient";
import { ApiResponse, User, Address } from "../types";

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  shopName: string;
  shopCategory: string;
  address: Address;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export async function registerShop(payload: RegisterPayload) {
  const { data } = await axiosClient.post<ApiResponse<{ user: User }>>("/auth/register", payload);
  return data.data;
}

export async function login(payload: LoginPayload) {
  const { data } = await axiosClient.post<ApiResponse<{ user: User }>>("/auth/login", payload);
  return data.data;
}

export async function logout() {
  await axiosClient.post("/auth/logout");
}

export async function getCurrentUser() {
  const { data } = await axiosClient.get<ApiResponse<{ user: User }>>("/auth/me");
  return data.data.user;
}
