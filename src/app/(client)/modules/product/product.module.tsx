"use client";

import { FC } from "react";
import { ProductDetails } from "../../shared/ui/product-details";
import { IProduct } from "../../entities/models";

interface IProps {
    product: IProduct;
}

const ProductModule: FC<Readonly<IProps>> = (props) => {
  const { product } = props;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ProductDetails product={product} />
    </div>
  );
};

export default ProductModule;
