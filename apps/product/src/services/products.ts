import type { Product } from '@store/shared';

// Free mock API: https://dummyjson.com/docs/products
const API_URL = 'https://dummyjson.com';

export const PAGE_SIZE = 50;

export class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

interface ApiProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating?: number;
  thumbnail: string;
}

interface ApiProductList {
  products: ApiProduct[];
  total: number;
}

// Map the API shape to the shared Product type here and nowhere else.
const toProduct = (p: ApiProduct): Product => ({
  id: p.id,
  title: p.title,
  description: p.description,
  price: p.price,
  category: p.category,
  image: p.thumbnail,
  rating: p.rating,
});

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) throw new HttpError(response.status);
  return (await response.json()) as T;
}

export async function fetchProducts(
  skip: number,
  limit: number,
  signal?: AbortSignal,
): Promise<{ items: Product[]; total: number }> {
  const data = await get<ApiProductList>(`/products?limit=${limit}&skip=${skip}`, signal);
  return { items: data.products.map(toProduct), total: data.total };
}

export async function fetchProduct(id: number, signal?: AbortSignal): Promise<Product> {
  return toProduct(await get<ApiProduct>(`/products/${id}`, signal));
}
