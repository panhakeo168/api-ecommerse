import React from "react";

const Contact = () => {
  return (
    <div className="max-w-[90%] lg:max-w-3xl m-auto shadow rounded-lg mt-10">
      <form action="" className="w-full p-4">
        <h1 className="font-bold text-2xl text-center">Contact us</h1>
        <div className="p-2">
          <label htmlFor="">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter your Name..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-black"
          />
        </div>
        <div className="p-2">
          <label htmlFor="">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            placeholder="Enter your Phone..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-black"
          />
        </div>
        <div className="p-2 flex flex-col ">
          <label htmlFor="">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            name=""
            id=""
            placeholder="Enter your Message.."
            className="border border-gray-300 p-3 "
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button className="bg-[#333] rounded-lg text-white p-3">
            submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
