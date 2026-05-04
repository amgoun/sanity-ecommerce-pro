"use client";
import React from "react";
import Link from "next/link";
import Breadcrumb from "../Common/Breadcrumb";
import { useWishlistStore } from "@/stores/wishlistStore";
import SingleItem from "./SingleItem";

export const Wishlist = () => {
  const { items: wishlistItems, removeAllItemsFromWishlist } = useWishlistStore();

  return (
    <>
      <Breadcrumb title={"Wishlist"} pages={["Wishlist"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-wrap items-center justify-between gap-5 mb-7.5">
            <h2 className="font-medium text-dark text-2xl">Your Wishlist</h2>
            <button 
              onClick={removeAllItemsFromWishlist}
              className="text-blue hover:text-blue-dark transition-colors duration-200"
            >
              Clear Wishlist Cart
            </button>
          </div>

          {wishlistItems.length > 0 ? (
            <div className="bg-white rounded-[10px] shadow-1">
              <div className="w-full overflow-x-auto">
                <div className="min-w-[1170px]">
                  {/* <!-- table header --> */}
                  <div className="flex items-center py-5.5 px-10">
                    <div className="min-w-[83px]"></div>
                    <div className="min-w-[387px]">
                      <p className="text-dark">Product</p>
                    </div>

                    <div className="min-w-[205px]">
                      <p className="text-dark">Unit Price</p>
                    </div>

                    <div className="min-w-[265px]">
                      <p className="text-dark">Stock Status</p>
                    </div>

                    <div className="min-w-[150px]">
                      <p className="text-dark text-right">Action</p>
                    </div>
                  </div>

                  {/* <!-- wish item --> */}
                  {wishlistItems.map((item, key) => (
                    <SingleItem item={item} key={key} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[10px] shadow-1">
              {/* Folder + Heart Icon */}
              <div className="relative mb-6">
                {/* Folder Icon */}
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-blue"
                >
                  <path
                    d="M10 20C10 15.5817 13.5817 12 18 12H32L40 20H62C66.4183 20 70 23.5817 70 28V60C70 64.4183 66.4183 68 62 68H18C13.5817 68 10 64.4183 10 60V20Z"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
                {/* Heart Icon overlapping */}
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -top-2 -right-2 text-blue"
                >
                  <path
                    d="M16 28C16 28 3 17 3 10.5C3 7.46243 5.46243 5 8.5 5C10.5 5 12.5 6 16 8.5C19.5 6 21.5 5 23.5 5C26.5376 5 29 7.46243 29 10.5C29 17 16 28 16 28Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Empty Message */}
              <h3 className="text-xl font-medium text-dark mb-6">
                Your wishlist is empty!
              </h3>

              {/* Continue Shopping Button */}
              <Link
                href="/shop-with-sidebar"
                className="inline-flex items-center justify-center px-8 py-3 bg-blue text-white font-medium rounded-lg hover:bg-blue-dark transition-colors duration-200"
              >
                Continue Shopping
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
