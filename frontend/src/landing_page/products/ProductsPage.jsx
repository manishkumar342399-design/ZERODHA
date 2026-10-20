import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform. with streaming market data,  advanced charts, an elegant UI, and more. Enjoy the Kite expreience seamlessly on your Android and iOS devices"
        tryDemo="/"
        learnMore="/"
        googlePlay="/"
        appStore="/"
      />

      <RightSection
        imageURL="/media/images/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insight into your trades and investments with in-depth reports and visulations."
        learnMore="/"
      />
      <LeftSection
        imageURL="/media/images/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to  your Demart account. Enjoy the investment expreience on your Android and iOS devices"
        tryDemo="/"
        learnMore="/"
        googlePlay="/"
        appStore="/"
      />

      <RightSection
        imageURL="/media/images/kiteconnect.png"
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experience with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore="/"
      />

      <LeftSection
        imageURL="/media/images/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth 
        coverage and illustrations. Content is brooken down into bite-size cards to help you learn on the go."
        tryDemo="/"
        learnMore="/"
        googlePlay="/"
        appStore="/"
      />

      <Universe />
    </>
  );
}

export default ProductsPage;
