import { type FC } from "react";
import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { HomeModule } from "../../modules/home";
import { ProductsApi } from "../../entities/api";
import { IProduct } from "../../entities/models";

interface IProps {
  params: Promise<{ locale: Locale }>
}

export const revalidate = 10;

//For revalidate demonstration
function shuffleArray(array: IProduct[]) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const Home: FC<Readonly<IProps>> = async (props) => {
  const { locale } = await props.params;

  setRequestLocale(locale);

  let products: IProduct[] = [];
  try {
    const productsResponse = await ProductsApi.getAllProducts();
    products = productsResponse.docs;
    shuffleArray(products);
  } catch (error) {
    console.error('Failed to fetch products:', error);
  }

  return (
    <HomeModule products={products}/>
  );
}

export default Home;
