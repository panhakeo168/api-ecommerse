import React from "react";
import { Link } from "react-router-dom";

const Card = (props) => {
  const { data } = props;
  console.log(data);
  return (
    <Link
      to={`/products/${data.id}`}
      className="border border-gray-400 px-6 py-3 rounded-lg group"
    >
      <figure className="h-[140px]">
        <img
          src={data.image}
          alt={data.category}
          className="w-full h-full object-cover group-hover:scale-110 transition-all "
        />
      </figure>
      <div className="py-1">
        <h1 className="line-clamp-1 text-lg">{data.title}</h1>
        <p className="text-red-500 text-xl">${data.price}</p>
      </div>
    </Link>
  );
};

export default Card;
