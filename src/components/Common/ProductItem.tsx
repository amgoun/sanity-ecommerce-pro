"use client";
import React from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { useQuickViewStore } from "@/stores/quickViewStore";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useProductDetailsStore } from "@/stores/productDetailsStore";
import Link from "next/link";
import { StarFilledIcon, EyeOpenIcon, HeartIcon } from "@radix-ui/react-icons";

const ProductItem = ({ item }: { item: Product }) => {
  const { openModal } = useModalContext();

  const { updateQuickView } = useQuickViewStore();
  const { addItemToCart } = useCartStore();
  const { addItemToWishlist } = useWishlistStore();
  const { updateProductDetails } = useProductDetailsStore();

  // update the QuickView state
  const handleQuickViewUpdate = () => {
    updateQuickView({ ...item });
  };

  // add to cart
  const handleAddToCart = () => {
    addItemToCart({
      ...item,
      quantity: 1,
    });
  };

  const handleItemToWishList = () => {
    addItemToWishlist({
      ...item,
      status: "available",
      quantity: 1,
    });
  };

  const handleProductDetails = () => {
    updateProductDetails({ ...item });
  };

  return (
    <div className="group">
      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-gray-1 min-h-[270px] mb-4">
        <Image src={item.imgs.previews[0]} alt="item" width={250} height={250} />

        <div className="absolute left-0 bottom-0 translate-y-full w-full flex items-center justify-center gap-2.5 pb-5 ease-linear duration-200 group-hover:translate-y-0">
          <button
            onClick={() => {
              openModal();
              handleQuickViewUpdate();
            }}
            id="newOne"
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

        <p className="text-custom-sm">({item.reviews})</p>
      </div>

      <h3
        className="font-medium text-dark ease-out duration-200 hover:text-blue mb-1.5"
        onClick={() => handleProductDetails()}
      >
        <Link href="/shop-details"> {item.title} </Link>
      </h3>

      <span className="flex items-center gap-2 font-medium text-lg">
        <span className="text-dark">${item.discountedPrice}</span>
        <span className="text-dark-4 line-through">${item.price}</span>
      </span>
    </div>
  );
};

export default ProductItem;
