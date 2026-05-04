import { notFound } from "next/navigation"
import { Metadata } from "next"
import { getProductBySlugFull } from "@/sanity/lib/queries"
import ProductDetailClient from "@/components/ShopDetails/ProductDetailClient"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getProductBySlugFull(slug)
  if (!data) return { title: "Product not found" }
  return {
    title: `${data.title} | NovaShop`,
    description: data.description || `Buy ${data.title} at NovaShop`,
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const data = await getProductBySlugFull(slug)
  if (!data) notFound()
  return <ProductDetailClient product={data} />
}
