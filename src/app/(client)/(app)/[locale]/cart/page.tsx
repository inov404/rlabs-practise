import { type FC } from "react";
import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { CartModule } from "../../../modules/cart";

interface IProps {
  params: Promise<{ locale: Locale }>
}

export const revalidate = 0;
export const dynamic = 'force-dynamic';

const Cart: FC<Readonly<IProps>> = async (props) => {
  const { locale } = await props.params;

  setRequestLocale(locale);

  return (
    <CartModule />
  );
}

export default Cart;
