import { envClient } from '@/config/env/env.client';
import { IProductsResponse } from '../../models';

export class ProductsApi {
  private static async fetchFromApi<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${envClient.NEXT_PUBLIC_CLIENT_API_URL}${endpoint}`, {
        next: { revalidate: 60 },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async getAllProducts(): Promise<IProductsResponse> {
    return this.fetchFromApi<IProductsResponse>('/products?depth=2');
  }

  static async getProductBySlug(slug: string): Promise<IProductsResponse> {
    return this.fetchFromApi<IProductsResponse>(`/products?where[slug][equals]=${slug}&depth=2`);
  }
}
