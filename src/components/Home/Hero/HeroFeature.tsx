import React from "react";
import { Truck, PackageSearch, ShieldCheck, Headphones } from "lucide-react";

const featureData = [
  {
    icon: Truck,
    title: "Fast & Free Shipping",
    description: "On all orders over $200",
  },
  {
    icon: PackageSearch,
    title: "Real-Time Tracking",
    description: "Track your order anytime",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "100% safe & encrypted",
  },
  {
    icon: Headphones,
    title: "24/7 Live Support",
    description: "We're here to help",
  },
];

const HeroFeature = () => {
  return (
    <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 mt-6">
      <div className="bg-white rounded-2xl shadow-2 px-8 py-5">
        <div className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-6">
          {featureData.map((item, key) => {
            const Icon = item.icon;
            return (
              <div className="flex items-center gap-4" key={key}>
                <div className="flex-shrink-0">
                  <Icon size={40} stroke="#010101" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-custom-sm text-dark">{item.title}</h3>
                  <p className="text-custom-xs text-dark-4">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroFeature;
