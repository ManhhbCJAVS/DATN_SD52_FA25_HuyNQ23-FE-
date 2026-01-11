// Chứa logic gọi API (fetch, axios).
import { Product } from "../types/attribute.type";

const API_URL = "https://api.example.com/products";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}
