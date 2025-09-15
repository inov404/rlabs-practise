import { type FC } from 'react'
import { notFound } from 'next/navigation'
import { ProductModule } from '../../../../modules/product'
import { productService } from '../../../../modules/product/product.service'

interface IProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

const slugs = ['test-1', 'test-2']

export async function generateStaticParams() {
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

const Page: FC<Readonly<IProps>> = async (props) => {
  const { slug } = await props.params

  const product = await productService().getProductBySlug(slug)
  if (!product) {
    return notFound()
  }
  
  return (
    <ProductModule product={product}>
    </ProductModule>
  )
}

export default Page