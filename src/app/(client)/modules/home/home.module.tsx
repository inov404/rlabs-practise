"use client";

import { FC, ReactNode } from "react";
import { Card, CardBody } from "@heroui/react";
import { IProduct } from "../../entities/models";
import { ProductCard } from "../../shared/ui/product-card";
import { useTranslations } from "next-intl";

interface IProps {
  children?: ReactNode;
  products: IProduct[];
}

const HomeModule: FC<Readonly<IProps>> = (props) => {
  const { children, products } = props;
  
  const t = useTranslations('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardBody className="text-center py-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {t('title')}
            </h1>
            <p className="text-gray-600 text-lg">
            {t('welcome')}
            </p>
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
        
        {products.length === 0 && (
          <Card className="mt-8">
            <CardBody className="text-center py-12">
              <p className="text-gray-500 text-lg">No products available at the moment.</p>
            </CardBody>
          </Card>
        )}
      </div>
      
      {children}
    </div>
  );
};

export default HomeModule;