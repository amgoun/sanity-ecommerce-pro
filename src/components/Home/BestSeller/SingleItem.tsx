"use client";
import React from "react";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { useQuickViewStore } from "@/stores/quickViewStore";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import Image from "next/image";
import Link from "next/link";
import { StarFilledIcon, EyeOpenIcon, HeartIcon, BoxIcon } from "@radix-ui/react-icons";

const SingleItem = ({ item }: { item: Product }) => {
  const { openModal } = useModalContext();
  const { updateQuickView } = useQuickViewStore();
  const { addItemToCart } = useCartStore();
  const { addItemToWishlist } = useWishlistStore();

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

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-lg bg-[#F6F7FB] min-h-[403px]">
        <div className="text-center px-4 py-7.5">
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <div className="flex items-center gap-1">
              <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
              <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
              <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
              <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
              <StarFilledIcon className="w-3.5 h-3.5 text-yellow-400" />
            </div>

            <p className="text-custom-sm">({item.reviews})</p>
          </div>

          <h3 className="font-medium text-dark ease-out duration-200 hover:text-blue mb-1.5">
            <Link href="/shop-details"> {item.title} </Link>
          </h3>

          <span className="flex items-center justify-center gap-2 font-medium text-lg">
            <span className="text-dark">${item.discountedPrice}</span>
            <span className="text-dark-4 line-through">${item.price}</span>
          </span>
        </div>

        <div className="flex justify-center items-center">
          <Image src={item.imgs.previews[0]} alt="" width={280} height={280} />
        </div>

        <div className="absolute right-0 bottom-0 translate-x-full u-w-full flex flex-col gap-2 p-5.5 ease-linear duration-300 group-hover:translate-x-0">
          <button
            onClick={() => {
              handleQuickViewUpdate();
              openModal();
            }}
            aria-label="button for quick view"
            id="bestOne"
            className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-white hover:bg-blue"
          >
            <EyeOpenIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleAddToCart()}
            aria-label="button for add to cart"
            id="addCartOne"
            className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-white hover:bg-blue"
          >
            <BoxIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              handleItemToWishList();
            }}
            aria-label="button for add to fav"
            id="addFavOne"
            className="flex items-center justify-center w-9 h-9 rounded-[5px] shadow-1 ease-out duration-200 text-dark bg-white hover:text-white hover:bg-blue"
          >
            <HeartIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
