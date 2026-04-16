import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import UseallProduct from "../hooks/UseallProduct";

const Product = () => {
  const { data, isloading } = UseallProduct();

  return (
    <div className="max-w-[90%] lg:max-w-3xl m-auto ">
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">All Product</h1>
      </div>
      {isloading == true && (
        <div className="flex items-center justify-center my-8">
          <div className="border-gray-300 animate-spin w-8 h-8 rounded-full border-t-gray-700 border-4"></div>
        </div>
      )}
      {isloading == false && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 ">
          {data.map((item) => {
            return <Card key={item.id} data={item} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Product;
