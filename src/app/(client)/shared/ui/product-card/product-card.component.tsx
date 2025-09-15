"use client";

import { FC } from "react";
import { Link, useRouter } from "../../../../../pkg/libraries/locale/navigation";
import { Card, CardBody, CardFooter, Image, Button, Chip, Divider } from "@heroui/react";
import { IProduct } from "../../../entities/models";
import { useCartStore } from "../../../shared/store";
import { useTranslations } from "next-intl";

interface IProps {
  product: IProduct;
}

const ProductCard: FC<Readonly<IProps>> = (props) => {
  const { product } = props;
  const { addItem } = useCartStore();
  const t = useTranslations('product-card');

  const handleAddToCart = () => {    
    addItem({
      id: product.id.toString(),
      name: product.title,
      price: product.price,
      image: product.image
    });
  };

  return (
    <Link href={`/products/${product.slug}`} className="block h-full" >
      <Card 
        className="h-full hover:scale-105 transition-transform duration-200"
        shadow="sm"
      >
        <CardBody className="p-0">
          <Image
            src={product.image}
            alt={product.title}
            width="100%"
            height={200}
            className="object-cover"
            radius="none"
          />
          
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {product.title}
            </h3>
            
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl font-bold text-green-600">
                ${product.price}
              </span>
              
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="text-sm text-gray-600 ml-1">
                  {product.rating}
                </span>
              </div>
            </div>
          </div>
        </CardBody>
        
        <Divider />
        
        <CardFooter className="flex flex-col gap-2 p-4">
          <div className="flex justify-between items-center w-full">
            <Chip 
              size="sm" 
              variant="flat" 
              color="secondary"
            >
              {product.category.name}
            </Chip>
            
            <Button 
              color="primary" 
              size="sm"
              onPress={handleAddToCart}
              isDisabled={!product.isAviable}
            >
              {t('button')}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;
