"use client";

import { FC } from "react";
import { Link, useRouter } from "../../../../../pkg/libraries/locale/navigation";
import { 
  Card, 
  CardBody, 
  CardHeader, 
  Image, 
  Button, 
  Chip, 
  Divider,
  Badge,
  Progress
} from "@heroui/react";
import { IProduct } from "../../../entities/models";

interface IProductDetailsProps {
  product: IProduct;
}

const ProductDetails: FC<Readonly<IProductDetailsProps>> = (props) => {
  const { product } = props;
  const router = useRouter();

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400 text-xl">★</span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400 text-xl">☆</span>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300 text-xl">★</span>
      );
    }

    return stars;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/">
          <Button 
            color="default" 
            variant="light" 
            size="sm"
            className="mb-4"
          >
            ← Back to Products
          </Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <Card className="overflow-hidden">
          <CardBody className="p-0">
            <Image
              src={product.image}
              alt={product.title}
              width="100%"
              height={500}
              className="object-cover"
              radius="none"
            />
          </CardBody>
        </Card>

        {/* Product Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {product.title}
                </h1>
                <div className="flex items-center gap-2">
                  <Chip 
                    color="secondary" 
                    variant="flat"
                    size="sm"
                  >
                    {product.category}
                  </Chip>
                  <Badge 
                    content="New" 
                    color="success"
                    size="sm"
                  >
                    <Chip color="primary" variant="flat" size="sm">
                      In Stock
                    </Chip>
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <Divider />
            
            <CardBody className="space-y-4">
              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-green-600">
                  ${product.price}
                </span>
                <span className="text-lg text-gray-500 line-through">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
                <Chip color="danger" variant="flat" size="sm">
                  20% OFF
                </Chip>
              </div>

              {/* Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {renderStars(product.rating.rate)}
                  </div>
                  <span className="text-lg font-semibold text-gray-700">
                    {product.rating.rate}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({product.rating.count} reviews)
                  </span>
                </div>
                <Progress 
                  value={product.rating.rate * 20} 
                  color="warning"
                  size="sm"
                  className="max-w-32"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  Key Features
                </h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• High-quality materials</li>
                  <li>• Fast shipping worldwide</li>
                  <li>• 30-day return policy</li>
                  <li>• 24/7 customer support</li>
                </ul>
              </div>
            </CardBody>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardBody className="space-y-4">
              <div className="flex gap-3">
                <Button 
                  color="primary" 
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    // Handle add to cart logic here
                  }}
                >
                  Add to Cart
                </Button>
                <Button 
                  color="secondary" 
                  variant="bordered"
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    // Handle buy now logic here
                  }}
                >
                  Buy Now
                </Button>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  color="default" 
                  variant="light"
                  size="sm"
                  className="flex-1"
                  onClick={() => {}}
                >
                  Add to Wishlist
                </Button>
                <Button 
                  color="default" 
                  variant="light"
                  size="sm"
                  className="flex-1"
                  onClick={() => {}}
                >
                  Share
                </Button>
              </div>
            </CardBody>
          </Card>

          {/* Additional Info */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">
                Product Information
              </h3>
            </CardHeader>
            <Divider />
            <CardBody>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-700">Category:</span>
                  <p className="text-gray-600 capitalize">{product.category}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Product ID:</span>
                  <p className="text-gray-600">#{product.id}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Rating:</span>
                  <p className="text-gray-600">{product.rating.rate}/5 ({product.rating.count} reviews)</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Price:</span>
                  <p className="text-gray-600">${product.price}</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
