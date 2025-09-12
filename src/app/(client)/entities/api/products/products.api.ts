import { envClient } from '@/config/env/env.client';
import { IProduct } from '../../models';

export class ProductsApi {
  private static async fetchFromApi<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${envClient.NEXT_PUBLIC_STORE_API_URL}${endpoint}`, {
        next: { revalidate: 10 },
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

  static async getAllProducts(): Promise<IProduct[]> {
    return this.fetchFromApi<IProduct[]>('/products');
  }

  static async getProductById(id: number): Promise<IProduct> {
    return this.fetchFromApi<IProduct>(`/products/${id}`);
  }
}
