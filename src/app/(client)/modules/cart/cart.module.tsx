import { useTranslations } from 'next-intl';
import { CartFormComponent } from '../../widgets/cart-form';
import { CartProductsComponent } from '../../widgets/cart-products';

export const CartModule = () => {
  const t = useTranslations('cart');
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{t('title')}</h1>
          <p className="mt-2 text-gray-600">
           {t('description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="order-2 lg:order-1">
            <CartProductsComponent />
          </div>

          <div className="order-1 lg:order-2">
            <CartFormComponent />
          </div>
        </div>
      </div>
    </div>
  );
};
