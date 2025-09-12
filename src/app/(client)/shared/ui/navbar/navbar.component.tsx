'use client';

import { 
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  NavbarItem, 
  Link, 
  Button,
  Badge
} from '@heroui/react';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import { useCartStore } from '@/app/(client)/shared/store/cart.store';

interface IProps {
  locale: string;
}

const NavbarComponent: React.FC<IProps> = ({ locale }) => {
  const t = useTranslations('navbar');
  const itemsCount = useCartStore(state => state.itemsCount);

  return (
    <Navbar maxWidth="xl" className="bg-white shadow-sm">
      <NavbarBrand>
        <Link href={`/${locale}`} className="font-bold text-inherit">
          {t('brand')}
        </Link>
      </NavbarBrand>
      
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
          <Link href={`/${locale}`} color="foreground">
            {t('home')}
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href={`/${locale}/products`} color="foreground">
            {t('products')}
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href={`/${locale}/about`} color="foreground">
            {t('about')}
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem>
          <Button
            as={Link}
            href={`/${locale}/cart`}
            variant="light"
            className="relative"
            isIconOnly
          >
              <Badge
                content={itemsCount}
                color="danger"
                size="sm"
              >
                <ShoppingCartIcon className="w-6 h-6" />
              </Badge>
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
};

export default NavbarComponent;
