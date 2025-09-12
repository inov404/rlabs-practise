"use client";

import { FC } from "react";
import { ProductDetails } from "../../shared/ui/product-details";
import { IProductModuleProps } from "./product.interface";

const ProductModule: FC<Readonly<IProductModuleProps>> = (props) => {
  const { product } = props;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ProductDetails product={product} />
    </div>
  );
};

export default ProductModule;
