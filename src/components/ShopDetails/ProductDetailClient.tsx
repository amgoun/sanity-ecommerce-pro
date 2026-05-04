"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Breadcrumb from "@/components/Common/Breadcrumb"
import { StarFilledIcon, StarIcon, HeartIcon } from "@radix-ui/react-icons"
import { useCartStore } from "@/stores/cartStore"
import { useWishlistStore } from "@/stores/wishlistStore"
import type { ProductReview } from "@/sanity/lib/queries"

type SimilarProduct = {
  _id: string
  title: string
  slug: { current: string }
  price: number
  discountedPrice?: number
  averageRating: number
  totalReviews: number
  isOnSale?: boolean
  imgs: { thumbnails: string[]; previews: string[] }
}

type Product = {
  _id: string
  title: string
  slug: { current: string }
  description?: string
  price: number
  discountedPrice?: number
  stock: number
  category?: string
  categorySlug?: string
  brand?: string
  averageRating: number
  totalReviews: number
  isFeatured?: boolean
  isOnSale?: boolean
  tags?: string[]
  imgs: { thumbnails: string[]; previews: string[] }
  reviews: ProductReview[]
  similar: SimilarProduct[]
}

const StarRating = ({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) => {
  const cls = size === "md" ? "w-4.5 h-4.5" : "w-3.5 h-3.5"
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) =>
        n <= Math.round(rating) ? (
          <StarFilledIcon key={n} className={`${cls} text-yellow-400`} />
        ) : (
          <StarIcon key={n} className={`${cls} text-gray-4`} />
        )
      )}
    </div>
  )
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const [previewIdx, setPreviewIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description")

  const { addItemToCart } = useCartStore()
  const { addItemToWishlist } = useWishlistStore()

  const previews = product.imgs.previews.length > 0 ? product.imgs.previews : ["/images/products/product-1-bg-1.png"]
  const thumbnails = product.imgs.thumbnails.length > 0 ? product.imgs.thumbnails : previews

  const cartItem = {
    id: product._id,
    title: product.title,
    price: product.price,
    discountedPrice: product.discountedPrice ?? product.price,
    quantity: qty,
    imgs: product.imgs,
  }

  const displayPrice = product.discountedPrice ?? product.price
  const hasDiscount = product.discountedPrice != null && product.discountedPrice < product.price
  const discountPct = hasDiscount
    ? Math.round(((product.price - (product.discountedPrice ?? product.price)) / product.price) * 100)
    : 0

  return (
    <>
      <Breadcrumb
        title={product.title}
        pages={["shop", product.category ?? "product", product.title]}
      />

      {/* ── Product hero ── */}
      <section className="overflow-hidden pb-20 pt-5 lg:pt-20 xl:pt-28">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">

            {/* Images */}
            <div className="lg:max-w-[570px] w-full">
              <div className="lg:min-h-[512px] rounded-lg shadow-1 bg-gray-2 p-4 sm:p-7.5 relative flex items-center justify-center">
                <Image
                  src={previews[previewIdx]}
                  alt={product.title}
                  width={400}
                  height={400}
                  className="object-contain max-h-[420px]"
                />
              </div>
              <div className="flex flex-wrap sm:flex-nowrap gap-4.5 mt-6">
                {thumbnails.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setPreviewIdx(i)}
                    className={`flex items-center justify-center w-15 sm:w-25 h-15 sm:h-25 overflow-hidden rounded-lg bg-gray-2 shadow-1 ease-out duration-200 border-2 hover:border-blue ${
                      i === previewIdx ? "border-blue" : "border-transparent"
                    }`}
                  >
                    <Image src={src} alt={`${product.title} thumbnail ${i + 1}`} width={80} height={80} className="object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="max-w-[539px] w-full">
              <div className="flex items-start justify-between mb-3">
                <h1 className="font-semibold text-xl sm:text-2xl xl:text-custom-3 text-dark">
                  {product.title}
                </h1>
                {hasDiscount && (
                  <span className="shrink-0 ml-3 inline-flex font-medium text-custom-sm text-white bg-blue rounded py-0.5 px-2.5">
                    {discountPct}% OFF
                  </span>
                )}
              </div>

              {/* Rating row */}
              <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                <div className="flex items-center gap-2.5">
                  <StarRating rating={product.averageRating} size="md" />
                  <span className="text-custom-sm text-dark">
                    {product.averageRating.toFixed(1)} Rating ({product.totalReviews} reviews)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {product.stock > 0 ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0)">
                          <path d="M10 0.5625C4.78125 0.5625 0.5625 4.78125 0.5625 10C0.5625 15.2188 4.78125 19.4688 10 19.4688C15.2188 19.4688 19.4688 15.2188 19.4688 10C19.4688 4.78125 15.2188 0.5625 10 0.5625ZM10 18.0625C5.5625 18.0625 1.96875 14.4375 1.96875 10C1.96875 5.5625 5.5625 1.96875 10 1.96875C14.4375 1.96875 18.0625 5.59375 18.0625 10.0312C18.0625 14.4375 14.4375 18.0625 10 18.0625Z" fill="#22AD5C"/>
                          <path d="M12.6875 7.09374L8.9688 10.7187L7.2813 9.06249C7.00005 8.78124 6.56255 8.81249 6.2813 9.06249C6.00005 9.34374 6.0313 9.78124 6.2813 10.0625L8.2813 12C8.4688 12.1875 8.7188 12.2812 8.9688 12.2812C9.2188 12.2812 9.4688 12.1875 9.6563 12L13.6875 8.12499C13.9688 7.84374 13.9688 7.40624 13.6875 7.12499C13.4063 6.84374 12.9688 6.84374 12.6875 7.09374Z" fill="#22AD5C"/>
                        </g>
                        <defs><clipPath id="clip0"><rect width="20" height="20" fill="white"/></clipPath></defs>
                      </svg>
                      <span className="text-green">In Stock ({product.stock})</span>
                    </>
                  ) : (
                    <span className="text-red">Out of Stock</span>
                  )}
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="font-semibold text-2xl text-dark">${displayPrice}</span>
                {hasDiscount && (
                  <span className="ml-3 text-dark-4 line-through text-lg">${product.price}</span>
                )}
              </div>

              {/* Description snippet */}
              {product.description && (
                <p className="text-dark-3 text-sm leading-relaxed mb-7.5">{product.description}</p>
              )}

              {/* Meta */}
              <div className="flex flex-col gap-2 text-sm text-dark-3 mb-7.5">
                {product.brand && <span><span className="font-medium text-dark">Brand:</span> {product.brand}</span>}
                {product.category && <span><span className="font-medium text-dark">Category:</span> {product.category}</span>}
                {product.tags && product.tags.length > 0 && (
                  <span><span className="font-medium text-dark">Tags:</span> {product.tags.join(", ")}</span>
                )}
              </div>

              {/* Qty + Cart + Wishlist */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center border border-gray-3 rounded-md overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-xl text-dark hover:bg-gray-1 ease-out duration-200"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-medium text-dark">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-11 flex items-center justify-center text-xl text-dark hover:bg-gray-1 ease-out duration-200"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addItemToCart(cartItem)}
                  disabled={product.stock === 0}
                  className="flex-1 inline-flex items-center justify-center font-medium text-white bg-blue py-3 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    addItemToWishlist({ ...cartItem, status: "available" })
                  }
                  aria-label="Add to wishlist"
                  className="flex items-center justify-center w-11 h-11 rounded-md border border-gray-3 text-dark ease-out duration-200 hover:text-blue hover:border-blue"
                >
                  <HeartIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* ── Tabs: Description / Reviews ── */}
          <div className="mt-15">
            <div className="flex border-b border-gray-3 gap-8 mb-10">
              {(["description", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 font-medium text-sm capitalize ease-out duration-200 border-b-2 -mb-px ${
                    activeTab === tab
                      ? "border-blue text-blue"
                      : "border-transparent text-dark-3 hover:text-dark"
                  }`}
                >
                  {tab === "reviews" ? `Reviews (${product.reviews.length})` : tab}
                </button>
              ))}
            </div>

            {activeTab === "description" && (
              <div className="prose max-w-none text-dark-3 text-sm leading-relaxed">
                {product.description ? (
                  <p>{product.description}</p>
                ) : (
                  <p className="text-dark-4">No description provided.</p>
                )}
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                {product.reviews.length === 0 ? (
                  <p className="text-dark-4 text-sm">No approved reviews yet for this product.</p>
                ) : (
                  <div className="flex flex-col gap-6">
                    {product.reviews.map((r) => (
                      <div key={r._id} className="rounded-xl bg-white shadow-1 p-4 sm:p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-medium text-dark">{r.customerName}</p>
                            {r.isVerified && (
                              <span className="text-xs text-green">Verified Purchase</span>
                            )}
                          </div>
                          <StarRating rating={r.rating} size="sm" />
                        </div>
                        {r.title && (
                          <p className="font-medium text-dark text-sm mb-1">{r.title}</p>
                        )}
                        {r.comment && (
                          <p className="text-dark-3 text-sm leading-relaxed">{r.comment}</p>
                        )}
                        <p className="text-dark-4 text-xs mt-3">
                          {new Date(r.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Similar Products ── */}
          {product.similar.length > 0 && (
            <div className="mt-15">
              <h2 className="font-semibold text-2xl text-dark mb-7.5">Similar Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {product.similar.map((p) => {
                  const simPreview = p.imgs.previews[0] || "/images/products/product-1-bg-1.png"
                  const simPrice = p.discountedPrice ?? p.price
                  const simHasDiscount = p.discountedPrice != null && p.discountedPrice < p.price
                  return (
                    <Link
                      key={p._id}
                      href={`/shop-details/${p.slug.current}`}
                      className="group block"
                    >
                      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-white shadow-1 min-h-[220px] mb-4">
                        <Image
                          src={simPreview}
                          alt={p.title}
                          width={200}
                          height={200}
                          className="object-contain max-h-[180px] ease-out duration-200 group-hover:scale-105"
                        />
                        {p.isOnSale && (
                          <span className="absolute top-3 right-3 text-xs font-medium text-white bg-red rounded px-1.5 py-0.5">
                            Sale
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <StarRating rating={p.averageRating} size="sm" />
                        <span className="text-xs text-dark-4">({p.totalReviews})</span>
                      </div>
                      <h3 className="font-medium text-dark text-sm ease-out duration-200 group-hover:text-blue mb-1 line-clamp-2">
                        {p.title}
                      </h3>
                      <span className="flex items-center gap-2 font-medium">
                        <span className="text-dark">${simPrice}</span>
                        {simHasDiscount && (
                          <span className="text-dark-4 line-through text-sm">${p.price}</span>
                        )}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
