const API_BASE = "https://fakestoreapi.com";

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }
  return response.json();
}

export const getProducts = () => request("/products");
export const getProduct = (id) => request(`/products/${id}`);
export const getCategories = () => request("/products/categories");