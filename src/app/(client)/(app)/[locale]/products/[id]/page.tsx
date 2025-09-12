import { type FC } from 'react'
import { notFound } from 'next/navigation'
import { ProductModule } from '../../../../modules/product'
import { productService } from '../../../../modules/product/product.service'

interface IProps {
  params: Promise<{ id: string }>
}

export const revalidate = 10

const ids = [1, 2, 3, 4, 5]

export async function generateStaticParams() {
  return ids.map((id) => ({
    id: id.toString(),
  }))
}

const Page: FC<Readonly<IProps>> = async (props) => {
  const { id } = await props.params

  const product = await productService().getProductById(id)
  console.log(product)
  if (!product) {
    return notFound()
  }
  
  return (
    <ProductModule product={product}>
    </ProductModule>
  )
}

export default Page