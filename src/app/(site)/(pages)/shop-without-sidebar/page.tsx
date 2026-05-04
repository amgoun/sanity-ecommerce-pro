import React from "react";
import ShopWithoutSidebar from "@/components/ShopWithoutSidebar";
import ProductsServer from "@/components/Server/ProductsServer";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shop Page | NovaShop E-Commerce Platform",
  description: "Browse our collection of products in a clean, grid layout",
  // other metadata
};

const ShopWithoutSidebarPage = () => {
  return (
    <main>
      <ProductsServer>
        {(products) => (
          <ShopWithoutSidebar products={products} />
        )}
      </ProductsServer>
    </main>
  );
};

export default ShopWithoutSidebarPage;
