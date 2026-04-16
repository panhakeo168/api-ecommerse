import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Card from "../components/Card";
import UsegetOneproduct from "../hooks/UsegetOneproduct";

const ProductDetail = () => {
  const Route = useParams();
  const { data, isloading, realtedid } = UsegetOneproduct(Route.id);
  return (
    <>
      {isloading && (
        <div className="flex items-center justify-center my-8">
          <div className="border-gray-300 animate-spin w-8 h-8 rounded-full border-t-gray-700 border-4"></div>
        </div>
      )}
      {!isloading && (
        <>
          <div className="bg-gray-400 w-full py-1 ">
            <div className="max-w-[90%] lg:max-w-3xl mx-auto flex items-center">
              <Link to="/">Home</Link>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </span>
              <Link to="/products">Product</Link>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </span>
              <h1 className="font-bold text-md">{data.title}</h1>
            </div>
          </div>

          <div className="max-w-[90%] lg:max-w-3xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="p-2 border border-gray-300">
              <img
                src={data.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[#333] uppercase">{data.category}</h2>
              <h1 className="font-semibold text-3xl">{data.title}</h1>
              <p className="text-red-500 font-bold text-xl mt-2">
                ${data.price}
              </p>
              <div className="flex items-center gap-4 mt-6 ">
                <div className="border border-gray-300 flex items-center justify-between w-32 py-2 px-2">
                  <button>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14"
                      />
                    </svg>
                  </button>
                  <p>1</p>
                  <button>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </button>
                </div>
                <button className="bg-gray-700 p-2 text-white rounded-lg">
                  Add to Cart
                </button>
                <button className="bg-yellow-600 p-2 text-white rounded-lg">
                  Pay now
                </button>
              </div>
              <hr className="border-gray-400 mt-6" />
              <p className="text-lg text-[#333] mt-5 text-justify">
                {data.description}
              </p>
            </div>
          </div>

          {/* realted product */}
          <div className="max-w-[90%] lg:max-w-3xl mx-auto mt-6">
            <h1 className="font-bold text-2xl">Realted product</h1>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {realtedid.map((item) => {
                return <Card key={item.id} data={item} />;
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ProductDetail;
