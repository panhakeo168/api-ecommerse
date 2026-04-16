import React from "react";

const Topbar = () => {
  return (
    <div className="bg-[#171717] text-center text-white text-lg py-1">
      <h1>
        🚗 Free shipping on orders over
        <span className="text-red-500 border-b-gray-200"> $50 ☀️</span>
      </h1>
    </div>
  );
};

export default Topbar;
