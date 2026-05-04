import React from "react";
import Hero from "./Hero";
import CategoriesServerWrapper from "../Server/CategoriesServerWrapper";
import NewArrivalsServer from "../Server/NewArrivalsServer";
import NewArrival from "./NewArrivals";
import PromoBanner from "./PromoBanner";
import BestSellersServer from "../Server/BestSellersServer";
import BestSeller from "./BestSeller";
import CounDown from "./Countdown";
import Testimonials from "./Testimonials";
import Newsletter from "../Common/Newsletter";

const Home = () => {
  return (
    <main>
      <Hero />
      <CategoriesServerWrapper />
      <NewArrivalsServer>
        {(products) => <NewArrival products={products} />}
      </NewArrivalsServer>
      <PromoBanner />
      <BestSellersServer>
        {(products) => <BestSeller products={products} />}
      </BestSellersServer>
      <CounDown />
      <Testimonials />
      <Newsletter />
    </main>
  );
};

export default Home;
