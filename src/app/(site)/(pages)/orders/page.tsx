import React from "react";
import Orders from "@/components/Orders";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders | NovaShop E-Commerce Platform",
  description: "View and manage your order history",
};

const OrdersPage = () => {
  return (
    <main>
      <Breadcrumb title={"My Orders"} pages={["My Orders"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="bg-white shadow-1 rounded-[10px] p-4 sm:p-8.5">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-dark mb-2">Order History</h1>
              <p className="text-gray-600">
                Track and manage all your orders in one place
              </p>
            </div>
            <Orders />
          </div>
        </div>
      </section>
    </main>
  );
};

export default OrdersPage;
