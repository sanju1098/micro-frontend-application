import type { Product } from '@store/shared';

// Free mock API: https://dummyjson.com/docs/products
const API_URL = 'https://dummyjson.com';

export const FEATURED_COUNT = 4;

export type FeaturedProduct = Pick<
  Product,
  'id' | 'title' | 'price' | 'category' | 'image' | 'rating'
>;

interface ApiProduct {
  id: number;
  title: string;
  category: string;
  price: number;
  rating?: number;
  thumbnail: string;
}

export async function fetchFeatured(signal?: AbortSignal): Promise<FeaturedProduct[]> {
  const response = await fetch(
    `${API_URL}/products?sortBy=rating&order=desc&limit=${FEATURED_COUNT}`,
    { signal },
  );
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

  const data = (await response.json()) as { products: ApiProduct[] };

  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    price: p.price,
    rating: p.rating,
    image: p.thumbnail,
  }));
}
