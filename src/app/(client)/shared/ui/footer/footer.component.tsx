'use client';

import { 
  Link, 
  Divider
} from '@heroui/react';
import { useTranslations } from 'next-intl';

interface IProps {
  locale: string;
}

const FooterComponent: React.FC<IProps> = ({ locale }) => {
  const t = useTranslations('footer');

  return (
    <footer className="bg-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('brand')}
            </h2>
            <p className="text-gray-600 mb-4">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('quickLinks')}
            </h3>
            <div className="space-y-2">
              <Link href={`/${locale}`} className="block text-gray-600 hover:text-gray-900">
                {t('home')}
              </Link>
              <Link href={`/${locale}/products`} className="block text-gray-600 hover:text-gray-900">
                {t('products')}
              </Link>
              <Link href={`/${locale}/about`} className="block text-gray-600 hover:text-gray-900">
                {t('about')}
              </Link>
              <Link href={`/${locale}/contact`} className="block text-gray-600 hover:text-gray-900">
                {t('contact')}
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('support')}
            </h3>
            <div className="space-y-2">
              <Link href={`/${locale}/help`} className="block text-gray-600 hover:text-gray-900">
                {t('help')}
              </Link>
              <Link href={`/${locale}/shipping`} className="block text-gray-600 hover:text-gray-900">
                {t('shipping')}
              </Link>
              <Link href={`/${locale}/returns`} className="block text-gray-600 hover:text-gray-900">
                {t('returns')}
              </Link>
              <Link href={`/${locale}/privacy`} className="block text-gray-600 hover:text-gray-900">
                {t('privacy')}
              </Link>
            </div>
          </div>
        </div>

        <Divider className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} {t('copyright')}
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href={`/${locale}/terms`} className="text-gray-600 hover:text-gray-900 text-sm">
              {t('terms')}
            </Link>
            <Link href={`/${locale}/privacy`} className="text-gray-600 hover:text-gray-900 text-sm">
              {t('privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;
