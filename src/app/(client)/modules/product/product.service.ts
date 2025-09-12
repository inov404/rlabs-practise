import { ProductsApi } from "../../entities/api";
import { IProduct } from "../../entities/models";

export const productService = () => {
  const getProductById = async (id: string): Promise<IProduct | null> => {
    try {
      const product = await ProductsApi.getProductById(parseInt(id));
      return product;
    } catch (error) {
      console.error('Failed to fetch product:', error);
      return null;
    }
  };

  return {
    getProductById
  };
};
