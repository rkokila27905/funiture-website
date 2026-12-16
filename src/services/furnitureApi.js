const API_URL = "https://dummyjson.com/products/category/furniture";

export async function fetchFurnitureProducts() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  return data.products || [];
}