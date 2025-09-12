import { IProduct } from "../../entities/models";

export interface IProductModuleProps {
  product: IProduct;
}

export interface IProductService {
  getProductById(id: string): Promise<IProduct | null>;
}
