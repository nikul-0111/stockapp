import { axiosClient } from "./axiosClient";
import { ApiResponse, Paginated, Product } from "../types";

export interface ProductQuery {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export async function fetchProducts(query: ProductQuery = {}) {
  const { data } = await axiosClient.get<ApiResponse<Paginated<Product>>>("/products", {
    params: query,
  });
  return data.data;
}

export async function fetchProductById(id: string) {
  const { data } = await axiosClient.get<ApiResponse<{ product: Product }>>(`/products/${id}`);
  return data.data.product;
}
