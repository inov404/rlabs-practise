import { ProductsApi } from "../../entities/api";
import { IProduct } from "../../entities/models";

export const productService = () => {
  return {
    async getProductBySlug(slug: string): Promise<IProduct | null> {
      try {
        const productResponse = await ProductsApi.getProductBySlug(slug);
        return productResponse.docs[0];
      } catch (error) {
        console.error('Failed to fetch product:', error);
        return null;
      }
    }
  }
}
