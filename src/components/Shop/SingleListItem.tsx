"use client";
import React from "react";

import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { useQuickViewStore } from "@/stores/quickViewStore";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import Link from "next/link";
import Image from "next/image";
import { EyeOpenIcon, HeartIcon, StarFilledIcon } from "@radix-ui/react-icons";

const SingleListItem = ({ item }: { item: Product }) => {
  const { openModal } = useModalContext();
  const { updateQuickView } = useQuickViewStore();
  const { addItemToCart } = useCartStore();
  const { addItemToWishlist } = useWishlistStore();

  // Transform product data to match expected format
  const transformedItem = {
    ...item,
    id: item._id || item.id || 0,
    reviews: item.totalReviews || item.reviews || 0,
    price: item.price || 0,
    discountedPrice: item.discountedPrice || item.price || 0,
    imgs: item.imgs || {
      thumbnails: ['/images/products/product-1-sm-1.png'],
      previews: ['/images/products/product-1-bg-1.png']
    }
  };

  // update the QuickView state
  const handleQuickViewUpdate = () => {
    updateQuickView({ ...transformedItem });
  };

  // add to cart
  const handleAddToCart = () => {
    addItemToCart({
      ...transformedItem,
      quantity: 1,
    });
  };

  const handleItemToWishList = () => {
    addItemToWishlist({
      ...transformedItem,
      status: "available",
      quantity: 1,
    });
  };

  return (
    <div className="group rounded-lg bg-white shadow-1">
      <div className="flex">
        <div className="shadow-list relative overflow-hidden flex items-center justify-center max-w-[270px] w-full sm:min-h-[270px] p-4 bg-gray-1">
          <Image src={transformedItem.imgs.previews[0]} alt={transformedItem.title} width={250} height={250} />

          <div className="absolute left-0 bottom-0 translate-y-full w-full flex items-center justify-center gap-2.5 pb-5 ease-linear duration-200 group-hover:translate-y-0">
            <button
              onClick={() => {
                openModal();
                handleQuickViewUpdate();
              }}
              aria-label="button for quick view"
              className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-blue"
            >
              <EyeOpenIcon className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleAddToCart()}
              className="inline-flex font-medium text-custom-sm py-[7px] px-5 rounded-[5px] bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
            >
              Add to cart
            </button>

            <button
              onClick={() => handleItemToWishList()}
              aria-label="button for favorite select"
              className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-blue"
            >
              <HeartIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="w-full flex flex-col gap-5 sm:flex-row sm:items-center justify-center sm:justify-between py-5 px-4 sm:px-7.5 lg:pl-11 lg:pr-12">
          <div>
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
        </div>
      </div>
    </div>
  );
};

export default SingleListItem;
