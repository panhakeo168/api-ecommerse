import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#171717] mt-10">
      <div className="max-w-[90%] lg:max-w-3xl m-auto py-8 flex flex-col items-center  lg:flex-row  gap-3 justify-center lg:justify-between text-white">
        <h1>Copyright &#16</h1>
        <div className="flex items-center gap-3">
          <a href="">Home</a>
          <a href="">Product</a>
          <a href="">Contact</a>
          <a href="">Footer</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
