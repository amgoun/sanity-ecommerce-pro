"use client";
import React from "react";
import { Product } from "@/types/product";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import Link from "next/link";
import Image from "next/image";
import { EyeOpenIcon, HeartIcon, StarFilledIcon } from "@radix-ui/react-icons";

const SingleGridItem = ({ item }: { item: Product }) => {
  const { addItemToCart } = useCartStore();
  const { addItemToWishlist } = useWishlistStore();

  const PLACEHOLDER_THUMBNAIL = '/images/products/product-1-sm-1.png';
  const PLACEHOLDER_PREVIEW = '/images/products/product-1-bg-1.png';

  const hasPreviews = item.imgs?.previews && item.imgs.previews.length > 0;
  const hasThumbnails = item.imgs?.thumbnails && item.imgs.thumbnails.length > 0;

  const transformedItem = {
    ...item,
    id: item._id,
    reviews: item.totalReviews || 0,
    price: item.price || 0,
    discountedPrice: item.discountedPrice || item.price || 0,
    imgs: {
      thumbnails: hasThumbnails ? item.imgs!.thumbnails : [PLACEHOLDER_THUMBNAIL],
      previews: hasPreviews ? item.imgs!.previews : [PLACEHOLDER_PREVIEW],
    },
  };

  const handleAddToCart = () => {
    addItemToCart({ ...transformedItem, quantity: 1 });
  };

  const handleItemToWishList = () => {
    addItemToWishlist({ ...transformedItem, status: "available", quantity: 1 });
  };

  const productHref = `/shop-details/${transformedItem.slug?.current || transformedItem.id}`;

  return (
    <div className="group">
      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-gray-1 min-h-[270px] mb-4">
        <Image
          src={transformedItem.imgs.previews[0] || PLACEHOLDER_PREVIEW}
          alt={transformedItem.title}
          width={250}
          height={250}
          className="object-contain"
        />

        <div className="absolute left-0 bottom-0 translate-y-full w-full flex items-center justify-center gap-2.5 pb-5 ease-linear duration-200 group-hover:translate-y-0">
          <Link
            href={productHref}
            aria-label="View product details"
            className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-blue"
          >
            <EyeOpenIcon className="w-4 h-4" />
          </Link>

          <button
            onClick={() => handleAddToCart()}
            className="inline-flex font-medium text-custom-sm py-[7px] px-5 rounded-[5px] bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
          >
            Add to cart
          </button>

          <button
            onClick={() => handleItemToWishList()}
            aria-label="button for favorite select"
            id="favOne"
            className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-blue"
          >
            <HeartIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2.5 mb-2">
        <div className="flex items-center gap-1">
          <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
          <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
          <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
          <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
          <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
        </div>

        <p className="text-custom-sm">({transformedItem.reviews})</p>
      </div>

      <h3 className="font-medium text-dark ease-out duration-200 hover:text-blue mb-1.5">
        <Link href={`/shop-details/${transformedItem.slug?.current || transformedItem.id}`}> 
          {transformedItem.title} 
        </Link>
      </h3>

      <span className="flex items-center gap-2 font-medium text-lg">
        <span className="text-dark">${transformedItem.discountedPrice}</span>
        {transformedItem.discountedPrice !== transformedItem.price && (
          <span className="text-dark-4 line-through">${transformedItem.price}</span>
        )}
      </span>
    </div>
  );
};

export default SingleGridItem;
