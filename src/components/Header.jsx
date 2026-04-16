import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isactive, setIsActive] = useState(false);
  return (
    <>
      <div className=" flex justify-between items-center py-4  px-4 lg:px-40 shadow-2xl">
        <button className="block lg:hidden" onClick={() => setIsActive(true)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
        <div>
          <NavLink to="/" className="font-bold text-xl">
            Ecommer store
          </NavLink>
        </div>
        <ul className="hidden lg:flex items-center gap-4">
          <li>
            <NavLink
              to="/"
              className="hover:underline decoration-yellow-300 text-[18px] aria-[current=page]:underline aria-[current=page]:text-yellow-300"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              className="hover:underline decoration-yellow-300 text-[18px] aria-[current=page]:underline aria-[current=page]:text-yellow-300"
            >
              Product
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="hover:underline decoration-yellow-300 text-[18px] aria-[current=page]:underline aria-[current=page]:text-yellow-300"
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className="hover:underline decoration-yellow-300 text-[18px] aria-[current=page]:underline aria-[current=page]:text-yellow-300"
            >
              About
            </NavLink>
          </li>
        </ul>
        <div className="flex gap-2 items-center">
          <button className="hover:text-red-500 ">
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
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
              />
            </svg>
          </button>
          <button className="hover:text-blue-400">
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
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </button>
          <button className="hover:text-green-500">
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
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </button>
        </div>
      </div>
      {/* small screen  left-0 -left-full*/}
      <header
        className={`${isactive == true ? "-left-0" : "-left-full"} bg-[#171717] absolute  w-[240px] h-screen top-0 transition-all duration-300`}
      >
        <div className="p-4 flex justify-end">
          <button className="w-8 h-8 border border-dashed flex justify-center items-center rounded-full text-white border-gray-300 text-xl hover:bg-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
              onClick={() => setIsActive(false)}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="flex flex-col px-5 text-white gap-3 text-lg ">
          <NavLink to="/" className="hover:bg-gray-700 p-2 rounded-lg">
            +Home
          </NavLink>
          <NavLink to="/products" className="hover:bg-gray-700 p-2 rounded-lg">
            +Product
          </NavLink>
          <NavLink to="/contact" className="hover:bg-gray-700 p-2 rounded-lg">
            +Contact
          </NavLink>
          <NavLink to="/about" className="hover:bg-gray-700 p-2 rounded-lg">
            +About
          </NavLink>
        </div>
      </header>
    </>
  );
};

export default Header;
