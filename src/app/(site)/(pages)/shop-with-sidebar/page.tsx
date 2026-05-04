import React from "react";
import ShopWithSidebar from "@/components/ShopWithSidebar";
import ProductsServer from "@/components/Server/ProductsServer";
import CategoriesServer from "@/components/Server/CategoriesServer";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shop Page | NovaShop E-Commerce Platform",
  description: "Browse our collection of products with advanced filtering options",
  // other metadata
};

const ShopWithSidebarPage = () => {
  return (
    <main>
      <CategoriesServer>
        {(categories) => (
          <ProductsServer>
            {(products) => (
              <ShopWithSidebar products={products} categories={categories} />
            )}
          </ProductsServer>
        )}
      </CategoriesServer>
    </main>
  );
};

export default ShopWithSidebarPage;
