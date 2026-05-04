import { Category } from "@/types/category";
import React from "react";
import Image from "next/image";

const SingleItem = ({ item }: { item: Category }) => {
  return (
    <a href="#" className="group flex flex-col items-center">
      <div className="relative w-[250px] h-[280px] rounded-xl overflow-hidden bg-gray-2 mb-4">
        <Image
          src={item.img}
          alt="Category"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex justify-center">
        <h3 className="inline-block font-semibold text-center text-dark transition-colors duration-200 group-hover:text-dark-3">
          {item.title}
        </h3>
      </div>
    </a>
  );
};

export default SingleItem;
