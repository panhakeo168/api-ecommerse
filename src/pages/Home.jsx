import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import Use8product from "../hooks/Use8product";

const Home = () => {
  const { data } = Use8product();
  return (
    <>
      {/* hero-sect */}
      <div className="font-sans ">
        <div className="bg-[url('./slide_02.jpg')] bg-[#F6E6CF]  bg-no-repeat bg-cover lg:bg-contain bg-center flex items-center h-screen px-4 lg:px-40">
          <div>
            <h2 className="font-bold ">New Collection</h2>
            <h1 className="font-semibold  text-4xl lg:text-5xl">
              Luxury Without <br /> Labels
            </h1>
            <p className="text-[#333] text-lg mt-2">
              Explore new-in product and best sellers
            </p>
            <button className="bg-[#171717] p-2 rounded-lg text-white text-md mt-3">
              view Collection
            </button>
          </div>
        </div>
      </div>
      {/* done hero-sec */}

      {/* best seller */}
      <div className="max-w-[90%] lg:max-w-3xl m-auto">
        <div className="text-center mt-10">
          <h1 className="font-bold text-2xl">Best Seller</h1>
          <p>Explore our best seller products</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 ">
          {data.map((item) => {
            return <Card key={item.id} data={item} />;
          })}
        </div>
        <div className="flex justify-center mt-10">
          <button className="border border-gray-700 px-10 py-2 text-lg hover:bg-gray-700 hover:text-white">
            Explore More
          </button>
        </div>
      </div>
      {/* end of best seller */}
    </>
  );
};

export default Home;
