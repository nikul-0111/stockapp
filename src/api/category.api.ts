import { axiosClient } from "./axiosClient";
import { ApiResponse, Category } from "../types";

export async function fetchCategories() {
  const { data } = await axiosClient.get<ApiResponse<{ categories: Category[] }>>("/categories");
  return data.data.categories;
}
